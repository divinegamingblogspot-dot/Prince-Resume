/* The Stardust shop: materials with daily and weekly limits, star shards for friends you own, and outfits for Aiko. */
import { CONF } from './conf.js';
import { dayKey } from './realm.js';

/* id: [name, level that unlocks it for free (99 = shop only), price] */
export const OUTFITS = { boss: ['Velvet suit', 1, 0], casual: ['Casual', 1, 0], active: ['Active', 1, 0], biker: ['Leather jacket', 2, 400], tracksuit: ['Tracksuit', 2, 400], office: ['Office', 3, 600], surf: ['Surf', 3, 600], saree: ['Saree', 4, 800], jumpsuit: ['Satin jumpsuit', 4, 800], trench: ['Trench coat', 5, 1000], sleepwear: ['Starry pyjamas', 5, 1000], midnight: ['Midnight lounge suit', 6, 1200], gown: ['Evening gown', 6, 1200], succubus: ['Night queen', 6, 1200], kimono: ['Kimono', 7, 1400], silkrobe: ['Silk robe', 8, 1600], winter: ['Winter coat', 7, 1400], lehenga: ['Lehenga', 8, 1600], cocktail: ['Cocktail dress', 9, 1800], armour: ['Knight armour', 12, 2600], hoodie: ['Cosy hoodie', 3, 600], shinobi: ['Shinobi', 9, 1800], cyber: ['Neon runner', 10, 2000], mage: ['Star mage', 13, 2800], captain: ['Sky captain', 15, 3000], rani: ['Warrior queen', 20, 3600], bridal: ['Bridal lehenga', 99, 3200], anarkali: ['Anarkali', 99, 2800], snow: ['Snow princess', 99, 3200], cricket: ['Cricket day', 99, 2400], republic: ['Tricolour kurta', 99, 2400], newyear: ['New Year gown', 99, 2800], holi: ['Holi kurti', 99, 2400], diwali: ['Diwali saree', 99, 2800], kurti: ['Kurti', 99, 2400], dress: ['Summer dress', 99, 2400], party: ['Party dress', 99, 2800], executive: ['Executive', 99, 2800] };
/* id, icon, name, what you get, price, how many, per day or week */
const GOODS = [
  ['essence', '💠', 'Essence ×200', { essence: 200 }, 120, 5, 'day'], ['books', '📘', 'Books ×12', { books: 12 }, 120, 5, 'day'], ['sigils', '🔖', 'Sigils ×8', { sigils: 8 }, 140, 5, 'day'],
  ['resin', '🌙', 'Resin ×40', { resin: 40 }, 250, 3, 'day'], ['trophy', '🏵️', 'World trophy', { trophies: 1 }, 900, 3, 'week']
];
const week = () => 'w' + Math.floor((Date.now() - 4 * 864e5) / 6048e5);
export function createShop(c) {
  const { d, save, el, btn, person, ROSTER, G, AGE } = c;
  const box = (cls, ...kids) => { const e = el('div', cls); e.append(...kids.filter((k) => k)); return e; }, head = (t, s) => box('q-head', el('h4', '', t), s && el('p', '', s));
  const price = (n) => Math.round(n * CONF.shopScale / 5) * 5, stamp = (per) => (per === 'day' ? dayKey() : week());
  const used = (id, per) => { const s = (d.shop = d.shop || {}), r = s[id]; return r && r[0] === stamp(per) ? r[1] : 0; }, use = (id, per) => { const n = used(id, per) + 1; d.shop[id] = [stamp(per), n]; };
  let who = null;
  const buy = (cost, give) => { if (d.dust < cost) return; d.dust -= cost; give(); c.refresh(); c.keep(); c.show('shop'); };
  return function shop(body) {
    body.append(head('Materials', 'Paid with Stardust you earn by playing. Nothing here costs real money.'), box('q-shop', ...GOODS.map(([id, icon, name, get, cost, max, per]) => {
      const left = max - used(id, per), p = price(cost), full = id === 'resin' && G.resin(d) >= CONF.resinMax, b = btn('pull', '✦ ' + p, () => buy(p, () => { use(id, per); for (const k in get) { if (k === 'resin') { G.resin(d); d.resin += get[k]; } else d[k] = (d[k] || 0) + get[k]; } c.say('Bought ' + name, 2); }));
      b.disabled = left <= 0 || d.dust < p || full; return box('q-good', el('i', '', icon), el('strong', '', name), el('span', '', full ? 'Resin is full' : left > 0 ? left + ' left ' + (per === 'day' ? 'today' : 'this week') : per === 'day' ? 'Back tomorrow' : 'Back next week'), b); })));
    const able = Object.keys(d.roster).filter((id) => ROSTER[id] && c.starsOf(id) < 6).sort((a, b) => ROSTER[b].rare - ROSTER[a].rare); if (!able.includes(who)) who = able[0] || null;
    body.append(head('Star shard', 'Lights the next star of one friend you already have. One of each kind a week.'));
    if (who) {
      const r = ROSTER[who].rare, id = 'star' + r, p = price(r === 5 ? 8000 : 2400), left = 1 - used(id, 'week'), b = btn('pull', left > 0 ? 'Light a star · ✦ ' + p : 'Back next week', () => buy(p, () => { use(id, 'week'); d.roster[who]++; c.say(person(who).name + ' · ' + G.STARS[c.starsOf(who) - 1][0], 3); })); b.disabled = left <= 0 || d.dust < p;
      body.append(box('q-strip', ...able.map((i) => { const e = btn('q-chip r' + ROSTER[i].rare + (i === who ? ' on' : ''), '', () => { who = i; c.show('shop'); }); e.append(c.face ? c.face(i) : el('i', ''), el('span', '', c.starsOf(i) + '/6 ★')); e.setAttribute('aria-label', ROSTER[i].name); return e; })), box('q-row', box('', el('strong', '', person(who).name + ' · next: ' + G.STARS[c.starsOf(who)][0]), el('span', '', G.STARS[c.starsOf(who)][1])), b));
    } else body.append(el('p', 'fine', 'Every friend you have already shines with six stars.'));
    const mine = save.outfits || (save.outfits = {}), lv = save.level || 1;
    body.append(head('Outfits for Aiko', 'Open one before you reach its level, or pick up the ones that are only sold here. Change clothes in the Wardrobe.'), box('q-shop q-wear', ...Object.entries(OUTFITS).filter(([id, o]) => o[2] && !(AGE.minor && id === 'succubus')).map(([id, [name, need, cost]]) => {
      const has = mine[id] || lv >= need, p = price(cost), b = btn(has ? '' : 'pull', has ? '✔ Yours' : '✦ ' + p, () => buy(p, () => { mine[id] = 1; c.say(name + ' is yours. It is in the Wardrobe.', 3); if (c.outfit) c.outfit(); })); b.disabled = has || d.dust < p;
      return box('q-good', c.img ? c.img(c.art('wear-' + id), 'q-wearpic', name) : null, el('strong', '', name), el('span', '', has ? '' : need > 90 ? 'Only in the shop' : 'Free at level ' + need), b); })));
  };
}
