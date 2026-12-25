/* Aiko's Quest numbers. Admin > Aiko's Quest saves overrides in the game's row (config.quest); anything not set
   there keeps the value below. */
export const DEFAULTS = {
  pity5: 60, soft: 45, rate5: .8, pity4: 10, rate4: 6, cost: 160, featured: '',
  startDust: 1600, dailyDust: 160, chapterDust: 320,
  resinMax: 160, resinMinutes: 8, resinCost: 40, dropRate5: 25,
  resetHour: 4, bossDust: 400, bossHp: 1, enemyHp: 1, rushReward: 1600, maxLevel: 90,
  datesOn: 1, datesPerDay: 2, offersOn: 1, offerScale: 1, offerCap: 3, offerEach: 5, aiChat: 1, romanceNeed: .6, romanceGain: 1.5, romanceInvites: 1, clubStrangers: 1, stayOver: 1, offerDance: 60, offerHug: 50, offerDate: 120, offerKiss: 90, offerCuddle: 110, offerLanternWalk: 100, offerSlowDance: 140, offerPrivateDinner: 180, offerSerenade: 160, offerStargazing: 200, offerBackhug: 220, offerShoulderlean: 170,
  abyssName: '', abyssStar: 50, abyssPar2: 200, abyssPar3: 120, abyssHp: 1, arenaTime: 90, arenaBoss: 5, sparDust: 60, rushNeed: 3, menuShade: 42,
  gfx: 0, weather: 0, winter: 1, kissFx: 100, cutin: 1, comboOn: 1, perfectOn: 1, worldScale: 1, trophyDrop: 1, tier2: 1.6, tier3: 2.4, tier4: 3.5, featScale: 1, tripSlots: 3, tripSpeed: 1,
  /* weapon wishes, daily limits on repeatable pay, essence, the bag, the shop */
  wpity5: 50, wrate5: 1, wrate4: 10, raidCap: 15, raidAfter: 20, bossFull: 12, bossAfter: 30, essClaim: 100, essForge: 480, refund: 80, bagMax: 150, shopOn: 1, shopScale: 1, codesOn: 1,
  /* exploring: src/games/plus */
  wildOn: 1, wildGap: 240, wildPay: 1, traderCap: 700, logPay: 1, wildHp: 1,
  bosses: {}, off: [], chars: [], romanceOff: [], menu: {}, art: {}, banner: {}, events: []
};
export const CONF = Object.assign({}, DEFAULTS);
/* set by the age question: romance is off for players under 18 */
export const AGE = { minor: false };
const num = (v, lo, hi, d) => (Number.isFinite(Number(v)) && v !== '' && v !== null ? Math.min(hi, Math.max(lo, Number(v))) : d);
const LIMITS = { pity5: [1, 200], soft: [1, 200], rate5: [0, 100], pity4: [1, 50], rate4: [0, 100], cost: [0, 100000], startDust: [0, 1e7], dailyDust: [0, 1e6], chapterDust: [0, 1e6], resinMax: [10, 2000], resinMinutes: [.1, 120], resinCost: [0, 500], dropRate5: [0, 100], resetHour: [0, 23], bossDust: [0, 1e6], bossHp: [.1, 20], enemyHp: [.1, 20], rushReward: [0, 1e7], maxLevel: [20, 90], datesOn: [0, 1], datesPerDay: [0, 10], offersOn: [0, 1], offerScale: [.1, 10], offerCap: [0, 20], offerEach: [1, 12], aiChat: [0, 1], romanceNeed: [.2, 2], romanceGain: [.5, 5], romanceInvites: [0, 1], clubStrangers: [0, 1], stayOver: [0, 1], offerDance: [0, 100000], offerHug: [0, 100000], offerDate: [0, 100000], offerKiss: [0, 100000], offerCuddle: [0, 100000], offerLanternWalk: [0, 100000], offerSlowDance: [0, 100000], offerPrivateDinner: [0, 100000], offerSerenade: [0, 100000], offerStargazing: [0, 100000], offerBackhug: [0, 100000], offerShoulderlean: [0, 100000], abyssStar: [0, 100000], abyssPar2: [20, 3600], abyssPar3: [10, 3600], abyssHp: [.1, 20], arenaTime: [20, 600], arenaBoss: [2, 20], sparDust: [0, 100000], rushNeed: [0, 24], menuShade: [0, 90], gfx: [0, 4], weather: [0, 5], winter: [0, 1], kissFx: [0, 150], cutin: [0, 1], comboOn: [0, 1], perfectOn: [0, 1], worldScale: [0, 5], trophyDrop: [0, 50], tier2: [1, 20], tier3: [1, 20], tier4: [1, 20], featScale: [0, 20], tripSlots: [1, 4], tripSpeed: [.02, 4], wpity5: [1, 200], wrate5: [0, 100], wrate4: [0, 100], raidCap: [0, 500], raidAfter: [0, 100], bossFull: [0, 500], bossAfter: [0, 1000], essClaim: [0, 10000], essForge: [0, 20000], refund: [0, 100], bagMax: [40, 300], shopOn: [0, 1], shopScale: [.1, 10], codesOn: [0, 1], wildOn: [0, 1], wildGap: [30, 3600], wildPay: [0, 10], traderCap: [0, 100000], logPay: [0, 10], wildHp: [.1, 10] };
const plain = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {}), words = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
export function setConfig(raw) {
  const c = raw && typeof raw === 'object' ? raw : {};
  Object.assign(CONF, DEFAULTS);
  for (const [k, [lo, hi]] of Object.entries(LIMITS)) CONF[k] = num(c[k], lo, hi, DEFAULTS[k]);
  CONF.featured = typeof c.featured === 'string' ? c.featured : '';
  CONF.romanceOff = Array.isArray(c.romanceOff) ? c.romanceOff.map(String) : [];
  CONF.off = Array.isArray(c.off) ? c.off.map(String) : [];
  CONF.bosses = c.bosses && typeof c.bosses === 'object' ? c.bosses : {};
  CONF.chars = Array.isArray(c.chars) ? c.chars.slice(0, 40) : [];
  /* the menu's look: tab names, backgrounds, order; character pictures; the wish banner */
  const m = plain(c.menu), tabs = {}; for (const [id, t] of Object.entries(plain(m.tabs)).slice(0, 30)) tabs[id] = { name: words(plain(t).name, 18), bg: words(plain(t).bg, 420), off: !!plain(t).off };
  CONF.menu = { tabs, order: Array.isArray(m.order) ? m.order.map(String).slice(0, 30) : [] }; CONF.art = plain(c.art);
  const b = plain(c.banner); CONF.banner = { title: words(b.title, 40), text: words(b.text, 160), art: words(b.art, 30) }; CONF.abyssName = words(c.abyssName, 24); CONF.arenaBoss = Math.round(CONF.arenaBoss); CONF.bagMax = Math.round(CONF.bagMax);
  /* timed events: extra Stardust, extra domain rewards, cheaper resin */
  CONF.events = (Array.isArray(c.events) ? c.events : []).slice(0, 20).map(plain).map((e) => ({ on: e.on !== false, name: words(e.name, 40) || 'Event', text: words(e.text, 160), repeat: e.repeat === 'weekend' ? 'weekend' : '', from: Date.parse(e.from) || 0, to: Date.parse(e.to) || 0, dust: num(e.dust, 1, 5, 1), drops: num(e.drops, 1, 5, 1), resin: num(e.resin, .1, 1, 1) }));
  return CONF;
}
