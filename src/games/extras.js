/* The Rewards page: a seven-day gift calendar, expeditions that friends go on while you are away, and achievements. */
import { CONF } from './conf.js';
import { dayKey } from './realm.js';
import { face, img } from './art.js';
import { album } from './fx.js';

/* [id, name, what to do, how far (from the numbers below), target, Stardust] */
export const FEATS = [
  ['first', 'First Spark', 'Defeat 25 enemies', 'kills', 25, 60], ['storm', 'Storm on the Green', 'Defeat 250 enemies', 'kills', 250, 200], ['legion', 'One Against Many', 'Defeat 1000 enemies', 'kills', 1000, 600],
  ['boss1', 'Bigger They Are', 'Beat 3 bosses', 'bosses', 3, 100], ['boss2', 'Giant Collector', 'Beat 25 bosses', 'bosses', 25, 500], ['combo1', 'Warming Up', 'Reach a 30-hit combo', 'combo', 30, 80], ['combo2', 'Never Stop', 'Reach a 100-hit combo', 'combo', 100, 300],
  ['zen1', 'Not a Scratch', 'Make 5 perfect dodges', 'perfect', 5, 80], ['zen2', 'Dancer in the Rain', 'Make 50 perfect dodges', 'perfect', 50, 300], ['drop', 'From Above', 'Land 10 plunge attacks', 'plunge', 10, 80],
  ['duel', 'Friendly Rivals', 'Win 5 spars', 'spars', 5, 120], ['team', 'Good Company', 'Meet 8 friends', 'friends', 8, 150], ['team2', 'The Whole Village', 'Meet 16 friends', 'friends', 16, 500], ['arms', 'Well Armed', 'Own 6 kinds of weapon', 'weapons', 6, 150],
  ['abyss1', 'Looking Down', 'Clear Abyss floor 3', 'abyss', 3, 120], ['abyss2', 'Nothing Below', 'Clear Abyss floor 12', 'abyss', 12, 1000], ['arena', 'Crowd Favourite', 'Reach arena round 10', 'arena', 10, 300], ['domain', 'Regular Customer', 'Clear 10 domains', 'domains', 10, 200],
  ['kiss1', 'A First Kiss', 'Share a kiss', 'kisses', 1, 60], ['kiss2', 'Hopeless Romantic', 'Share 20 kisses', 'kisses', 20, 300], ['album', 'Twelve Good Memories', 'Fill the album', 'album', 12, 200], ['story1', 'The Lighthouse Wakes', 'Finish act one', 'story', 9, 300], ['story2', 'The Hollow Tide', 'Finish act two', 'story', 19, 500], ['story3', 'The Winter Star', 'Finish act three', 'story', 24, 800], ['story4', 'Everyone Answers', 'Finish act four', 'story', 29, 1000], ['story5', 'High Tide', 'Finish act five', 'story', 34, 1200],
  ['mote1', 'Something Blue', 'Find 10 sky motes', 'motes', 10, 100], ['mote2', 'The Whole Sky', 'Find all 90 sky motes', 'motes', 90, 1500], ['glide1', 'Off the Ground', 'Finish a glide trial', 'trials', 1, 80], ['fish1', 'First Catch', 'Catch a fish', 'fish', 1, 60], ['fish2', 'Patient', 'Catch 12 kinds of fish', 'kinds', 12, 500], ['cook1', 'Smells Good', 'Cook 5 dishes', 'dishes', 5, 100], ['camp1', 'Unwelcome Guest', 'Clear 10 enemy camps', 'camps', 10, 250], ['totem1', 'They Were Listening', 'Wake all 9 totem circles', 'totems', 9, 600], ['event1', 'Right Place, Right Time', 'Finish 10 world events', 'worldevents', 10, 300], ['react1', 'Chemistry', 'Cause 100 reactions', 'reactions', 100, 250]
];
const GIFTS = [['✦ 100', { dust: 100 }], ['📘 12', { books: 12 }], ['✦ 160', { dust: 160 }], ['🔖 8', { sigils: 8 }], ['💠 200', { essence: 200 }], ['🏵️ 1', { trophies: 1 }], ['✦ 480', { dust: 480 }]];
const TRIPS = [['sand', 'Sandhaven market', 1, { books: 10, dust: 40 }], ['grove', 'Whisperwood paths', 4, { essence: 160, sigils: 6 }], ['cove', 'Pirate Cove salvage', 8, { dust: 160, books: 16 }], ['skyreach', 'Skyreach archive', 12, { sigils: 16, trophies: 1 }]];

export function createExtras(c) {
  const { d, save, el, btn, person, ROSTER, art, AGE } = c;
  d.stat = d.stat || {}; d.feats = d.feats || {}; d.trips = d.trips || []; d.gift = d.gift || { n: 0, day: '' };
  const VAL = { friends: () => Object.keys(d.roster).length, weapons: () => Object.keys(d.weapons).length, abyss: () => (d.abyss || {}).best || 0, arena: () => d.arena || 0, story: () => save.quest || 0, album: () => album().length };
  /* the newer systems keep their own counts */
  const P2 = () => save.plus || {}; for (const k of ['trials', 'fish', 'dishes', 'camps', 'totems', 'worldevents', 'reactions', 'motes']) VAL[k] = () => ((P2().count || {})[k] || 0); VAL.kinds = () => Object.keys(P2().fish || {}).length;
  const val = (k) => (VAL[k] ? VAL[k]() : d.stat[k] || 0), scale = () => CONF.featScale, list = () => FEATS.filter((f) => !(AGE.minor && /^(kiss|album)/.test(f[0])));
  const give = (o) => { for (const k in o) d[k] = (d[k] || 0) + o[k]; }, box = (cls, ...kids) => { const e = el('div', cls); e.append(...kids.filter((k) => k)); return e; };
  const waiting = () => (d.gift.day !== dayKey() ? 1 : 0) + d.trips.filter((t) => Date.now() >= t.end).length + list().filter((f) => !d.feats[f[0]] && val(f[3]) >= f[4]).length;
  const icons = { dust: '✦', books: '📘', sigils: '🔖', essence: '💠', trophies: '🏵️' }, words = (o) => Object.entries(o).map(([k, v]) => icons[k] + ' ' + v).join('  ');
  let who = null;
  function page(body) {
    const again = () => { c.keep(); c.show('feats'); }, head = (t, s) => body.append(box('q-head', el('h4', '', t), el('p', '', s)));
    const open = d.gift.day !== dayKey(), at = d.gift.n % 7; head('Daily gifts', open ? 'Today\'s gift is ready.' : 'Come back tomorrow for the next one.');
    body.append(box('q-gifts', ...GIFTS.map(([name, o], i) => { const done = i < at || (!open && at === 0 && d.gift.n > 0), now = open && i === at, b = btn('q-gift' + (done ? ' done' : '') + (now ? ' now' : ''), '', () => { give(o); d.gift = { n: d.gift.n + 1, day: dayKey() }; c.say('Daily gift: ' + name, 2.5); again(); }); b.disabled = !now; b.append(el('span', '', 'Day ' + (i + 1)), el('strong', '', name), el('small', '', done ? '✔' : now ? 'Take it' : '')); return b; })));
    const free = Object.keys(d.roster).filter((id) => ROSTER[id] && !d.trips.some((t) => t.who === id)); if (!free.includes(who)) who = free[0] || null;
    head('Expeditions', 'Choose a friend, then a place. They bring things back, even while you are away. ' + d.trips.length + ' of ' + CONF.tripSlots + ' out.');
    body.append(box('q-strip', ...free.map((id) => { const b = btn('q-chip' + (id === who ? ' on' : ''), '', () => { who = id; c.show('feats'); }); b.append(face(id), el('span', '', person(id).name.split(' ').pop())); return b; })));
    body.append(box('q-places', ...TRIPS.map(([zone, name, hours, o]) => { const h = hours * CONF.tripSpeed, t = d.trips.find((t) => t.zone === zone), left = t ? t.end - Date.now() : 0, b = btn(t && left > 0 ? '' : 'pull', t ? (left > 0 ? 'Back in ' + (left > 36e5 ? Math.floor(left / 36e5) + 'h ' : '') + Math.ceil(left % 36e5 / 6e4) + 'm' : 'Collect') : 'Send ' + (who ? person(who).name.split(' ').pop() : 'a friend'), () => { if (t) { give(o); d.trips = d.trips.filter((v) => v !== t); c.stat('trips'); c.say(person(t.who).name + ' is back: ' + words(o), 3); } else d.trips.push({ who, zone, end: Date.now() + h * 36e5 }); again(); }); b.disabled = t ? left > 0 : !who || d.trips.length >= CONF.tripSlots; return box('q-place', img(art('thumb-' + zone), 'q-pic'), t ? face(t.who, 'q-face q-out') : null, box('q-plate', el('strong', '', name), el('span', '', (h >= 1 ? +h.toFixed(1) + ' h' : Math.round(h * 60) + ' min') + ' · ' + words(o)), b)); })));
    const all = list().slice().sort((a, b) => { const r = (f) => (d.feats[f[0]] ? 2 : val(f[3]) >= f[4] ? 0 : 1); return r(a) - r(b); }); head('Achievements', all.filter((f) => d.feats[f[0]]).length + ' of ' + all.length + ' claimed');
    body.append(box('q-feats', ...all.map(([id, name, text, k, n, dust]) => { const v = Math.min(n, val(k)), got = d.feats[id], pay = Math.round(dust * scale()), bar = el('i'), b = btn(v >= n && !got ? 'pull' : '', got ? '✔ Claimed' : '✦ ' + pay, () => { d.feats[id] = 1; d.dust += pay; c.say(name + ' · +' + pay + ' Stardust', 2.5); again(); }); bar.style.width = v / n * 100 + '%'; b.disabled = v < n || !!got; return box('q-feat' + (got ? ' done' : ''), box('', el('strong', '', name), el('span', '', text), box('q-meter', bar), el('small', '', v + '/' + n)), b); })));
  }
  return { page, waiting };
}
