/* Companion offers: a companion asks for a dance, a walk, a hug, a kiss or a whole evening, and offers Stardust.
   Always optional: accept, ask for more (once), decline, or just talk. Stardust is paid only after the scene ends.
   Every companion is an adult, scenes stop at a kiss, and none of this exists for players under 18. */
import { CONF, AGE } from './conf.js';
import { FOLK_OFFERS } from './people.js';
import { ROSTER, person } from './party.js';
import { EVENINGS, eveningLines } from './evenings.js';

/* need: affection before they ask by themselves · ask: affection before Aiko can ask · base: Stardust · name: fits into "{kind}" */
const KINDS = {
  dance: { need: 10, ask: 0, base: 60, icon: '💃', name: 'a dance', pose: 'dance' },
  hug: { need: 20, ask: 5, base: 50, icon: '🤗', name: 'a long hug', pose: 'hug' },
  date: { need: 35, ask: 10, base: 120, icon: '🚶', name: 'an evening walk together', pose: 'hands' },
  kiss: { need: 50, ask: 15, base: 90, icon: '💋', name: 'a kiss', pose: 'kiss' },
  cuddle: { need: 55, ask: 15, base: 110, icon: '🫂', name: 'a cuddle on the bench', pose: 'cuddle' },
  /* evenings with a set of their own, from evenings.js */
  lanternWalk: { need: 25, ask: 10, base: 100, icon: '🏮', name: 'a walk by lantern light' },
  slowDance: { need: 35, ask: 20, base: 140, icon: '🎶', name: 'a slow dance under the lanterns' },
  privateDinner: { need: 40, ask: 25, base: 180, icon: '🍲', name: 'a dinner for two' },
  shoulderlean: { need: 45, ask: 25, base: 170, icon: '🌹', name: 'a quiet hour on the garden bench' },
  serenade: { need: 45, ask: 30, base: 160, icon: '🎵', name: 'a song by lantern light' },
  stargazing: { need: 55, ask: 35, base: 200, icon: '🌌', name: 'an hour under the stars' },
  backhug: { need: 60, ask: 40, base: 220, icon: '🧣', name: 'a back-hug under the lanterns' }
};
/* id: [how generous, their offer, {kind}= what they ask for] */
const WHO = {
  kael: [1, 'Trail pay came in. I would spend it all on {kind} with you.'], rin: [.9, 'I saved my clinic tips. Is that silly? I was hoping for {kind}.'],
  vex: [1.3, 'This is not a request. Fine, it is. {kind}. Name nothing to anyone.'], taro: [.8, 'The lantern money was good this week. Might I ask for {kind}?'],
  nila: [.8, 'I played three weddings! Spend the takings with me: {kind}?'], bram: [.9, 'I, uh. Built a fence. Got paid. Would you do me {kind}?'],
  sora: [1.2, 'The frost can wait. I would trade this for {kind}.'], ashen: [1.4, 'Won a bet. Winner buys. I want {kind}.'],
  lumi: [1.1, 'A patron paid for a poem. I would rather pay for a memory: {kind}.'], orin: [1.2, 'The harbour guard pays fairly. May I request {kind}?'],
  marisol: [1.8, 'A captain pays in full. My price for the evening air: {kind}.'], kazan: [1.3, 'I have more stones than uses for them. Grant me {kind}?'],
  rhea: [1.1, 'Catch! It is yours if you can spare {kind}.'], dorian: [1.7, 'Money I have. Courage, less. Would you consider {kind}?'],
  mei: [1, 'The tea house did well. Join me for {kind}, and take this.'], suri: [.9, 'I found pearls. Sold two. Could I have {kind}?'],
  zia: [1.5, 'Invention sold! Allocating funds to: {kind}.'],
  ...FOLK_OFFERS
};
const DANCE = [['Narrator', 'Someone starts to play. You sway together under the lanterns.'], ['Aiko', 'You are better at this than you said.']];
const LINES = {
  dance: (n) => DANCE.concat([[n, 'Only because you are leading.']]),
  hug: (n) => [[n, 'Just like this. A little longer.'], ['Aiko', 'Take your time.']],
  cuddle: (n) => [['Narrator', 'You settle on the bench, shoulder to shoulder.'], [n, 'This. Exactly this.']],
  date: (n) => [['Narrator', 'You walk the shore until the lamps come on, trading small stories.'], [n, 'I had a list of things to say. I only needed you here.'], ['Aiko', 'Then say them next time too.']],
  kiss: (n) => [[n, 'Are you sure?'], ['Aiko', 'I am.'], ['Narrator', 'The village noise fades for a moment.'], [n, 'Worth every bit.']]
};
const title = (k) => (EVENINGS[k] ? EVENINGS[k].title : { dance: 'Dance', hug: 'Long hug', date: 'Evening walk', kiss: 'Kiss', cuddle: 'Cuddle' }[k] || k);

export function createOffers(x) {
  const { save, story, say, saga, party, keep, add, note } = x;
  const o = save.offers || (save.offers = { day: '', done: [], total: 0, log: [] });
  /* saves from before the journal existed still have their last evenings in the log */
  if (!Array.isArray(o.history)) o.history = (o.log || []).map((e) => ({ ...e, status: 'paid' })); if (!Array.isArray(o.log)) o.log = [];
  const outside = () => !(x.zone && x.zone() === 'house'), fits = (k) => outside() || !(EVENINGS[k] || {}).out;
  const today = () => { const d = new Date(Date.now() - CONF.resetHour * 36e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  /* evenings agreed for another day: they count like any other evening, and are paid once, afterwards */
  if (!Array.isArray(o.plans)) o.plans = []; const days = () => (x.day ? x.day() : 1), planned = (id) => o.plans.find((p) => p.id === id && KINDS[p.kind]), due = (id) => { const p = can(id) && planned(id); return p && p.day <= days() && fits(p.kind) ? p : null; };
  let pending = null, wait = 6;
  const roll = () => { if (o.day !== today()) { o.day = today(); o.done = []; o.paid = {}; } if (!o.paid) o.paid = {}; };
  const open = () => CONF.offersOn && o.done.length < CONF.offerCap;
  const base = (kind) => CONF['offer' + kind[0].toUpperCase() + kind.slice(1)];

  function make(id) {
    const v = save.lovers[id] || 0, all = Object.keys(KINDS).filter((k) => v >= KINDS[k].need * CONF.romanceNeed && fits(k));
    if (!all.length) return null;
    const kind = all[(new Date().getDate() + id.length + o.total) % all.length];
    return { id, kind, price: Math.round(base(kind) * WHO[id][0] * (1 + v / 200) * CONF.offerScale / 5) * 5 };
  }
  /* now and then a companion standing nearby has something to ask */
  function tick(dt, near) {
    wait -= dt; if (wait > 0 || story.busy()) return; wait = 4;
    roll(); if (!open() || (pending && near(pending.id))) return;
    pending = null;
    for (const id in WHO) {
      if (AGE.minor || (CONF.romanceOff || []).includes(id) || o.done.includes(id) || !near(id)) continue;
      const offer = make(id); if (!offer) continue;
      pending = offer; say(person(id).name + ' has something to ask you. Press E / Use beside them.', 3.5); return;
    }
  }
  function record(offer, status) { const entry = { at: Date.now(), day: x.day ? x.day() : 0, id: offer.id, kind: offer.kind, dust: status === 'paid' ? offer.price : 0, status }; o.history.unshift(entry); o.history.length = Math.min(o.history.length, 50); return entry; }
  function pay(offer) {
    if (offer.settled) return; offer.settled = true;
    party.data.dust += offer.price; if (offer.asked) o.paid[offer.id + ':' + offer.kind] = 1; else o.done.push(offer.id); o.total++;
    o.log.unshift(record(offer, 'paid')); o.log.length = Math.min(o.log.length, 30);
    add(offer.id, 4); if (note) note(offer.id, EVENINGS[offer.kind] ? offer.kind : 'offer');
    if (o.total === 3) { party.data.dust += 300; say('Special invitation complete: ✦300 bonus.', 3); } else say('+✦' + offer.price + ' Stardust', 2.5);
    keep(); if (offer.done) offer.done();
  }
  function accept(offer, n) {
    const name = person(offer.id).name, done = () => pay(offer), stopped = () => say('Stopped. No Stardust changes hands, and no hard feelings.', 3);
    if (EVENINGS[offer.kind]) offer.done = () => x.closing && x.closing(offer.id, n); if (EVENINGS[offer.kind]) return saga.evening(offer.kind, n, eveningLines(offer.kind, name, x.temper ? x.temper(offer.id) : 'warm', (save.quest || 0) >= 9, !outside()), done, stopped);
    saga.romance(KINDS[offer.kind].pose, n, LINES[offer.kind](name), done, stopped);
  }
  /* an evening lived through once can be watched again, with no coin and no score */
  function replay(e, n) { if (!KINDS[e.kind] || AGE.minor) return false; const name = person(e.id).name, nop = () => {}; if (EVENINGS[e.kind]) saga.evening(e.kind, n, eveningLines(e.kind, name, x.temper ? x.temper(e.id) : 'warm', (save.quest || 0) >= 9, !outside()), nop, nop); else saga.romance(KINDS[e.kind].pose, n, LINES[e.kind](name), nop, nop); return true; }
  function show(offer, n, talk, haggled) {
    const name = person(offer.id).name, K = KINDS[offer.kind];
    const opts = [['Accept ✦' + offer.price, () => accept(offer, n)]];
    if (!haggled) opts.push(['Ask for ✦' + Math.round(offer.price * 1.3), () => {
      const yes = (save.lovers[offer.id] || 0) >= (offer.asked ? K.ask : K.need) + 15 || Math.random() < .4;
      if (yes) offer.price = Math.round(offer.price * 1.3);
      story.play([[name, yes ? 'Deal. You are worth it.' : 'That is more than I have. The first offer stands, if you like.']], { done: () => show(offer, n, talk, true) });
    }]);
    if (offer.asked && EVENINGS[offer.kind] && !planned(offer.id)) opts.push(['Plan it for tomorrow', () => {
      if (o.plans.length >= 3) return story.play([['Aiko', 'My evenings are full for now. Ask me again once I have kept one of my promises.']], { done: () => show(offer, n, talk, haggled) });
      o.plans.push({ id: offer.id, kind: offer.kind, price: offer.price, day: days() + 1 }); keep(); story.play([['Aiko', 'Tomorrow? I would like to have something to look forward to.'], [name, 'Then so do I. I will not be early. I will be a little early.']]); }]);
    opts.push(['Decline', () => { if (offer.settled) return; offer.settled = true; if (!offer.asked) o.done.push(offer.id); record(offer, 'declined'); if (note) note(offer.id, 'refused'); keep(); story.play([[name, 'No harm in asking. Another day, maybe.']]); }], ['Just talk', talk]);
    story.choose(name + ': "' + WHO[offer.id][1].replace('{kind}', K.name).replace(/([.?!] )([a-z])/g, (m, p, c) => p + c.toUpperCase()) + '"  (✦' + offer.price + ' for ' + K.name + (x.stage ? ' · you are: ' + x.stage(offer.id) : '') + ')', opts.map((p) => p[0]), (i) => opts[i][1]());
  }
  function take(id, n, talk) {
    if (!pending || pending.id !== id) return false;
    const offer = pending; pending = null; show(offer, n, talk, false); return true;
  }
  /* the day has come */
  function keepPlan(id, n) {
    const p = due(id); if (!p) return; const name = person(id).name, drop = () => { o.plans.splice(o.plans.indexOf(p), 1); keep(); };
    roll(); if (Object.keys(o.paid).filter((k) => k.startsWith(id + ':')).length >= CONF.offerEach) return story.play([[name, 'You have had all my coin for today. Our plan can wait until tomorrow.']]);
    story.choose(name + ': "Today is the day. ' + title(p.kind) + '. Are you still happy to?"  (✦' + p.price + ')', ['Yes, let us go', 'Another day', 'Call it off'], (i) => {
      if (i === 1) { p.day = days() + 1; keep(); return story.play([[name, 'Tomorrow, then. It will keep.']]); } if (i === 2) { drop(); return story.play([['Aiko', 'I have changed my mind about this one. I am sorry.'], [name, 'Do not be. I would much rather you said so.']]); }
      drop(); accept({ id, kind: p.kind, price: p.price, asked: true }, n);
    });
  }
  /* everything this person would like to pay for today */
  const can = (id) => CONF.offersOn && !AGE.minor && !!WHO[id] && !(CONF.romanceOff || []).includes(id);
  function browse(id, n, talk) {
    roll(); const name = person(id).name, back = () => browse(id, n, talk), had = Object.keys(o.paid).filter((k) => k.startsWith(id + ':')).length, all = Object.keys(KINDS).filter((k) => !o.paid[id + ':' + k] && fits(k)), past = list(id).length;
    if (!all.length || had >= CONF.offerEach) return story.choose(name + ': "You have had all my coin for today. Tomorrow, maybe?"', past ? ['Our evenings', 'See you tomorrow'] : ['See you tomorrow'], (i) => { if (past && i === 0) x.journal(); });
    const small = all.filter((k) => !EVENINGS[k]), long = all.filter((k) => EVENINGS[k]), opts = [];
    if (small.length) opts.push(['💃 A small moment', () => choices(id, n, talk, small, back)]);
    if (long.length) opts.push(['🏮 A whole evening', () => choices(id, n, talk, long, back)]);
    if (past) opts.push(['📖 Our evenings', () => x.journal()]);
    opts.push(['Not now', () => {}]); story.choose('What do you have in mind with ' + name + '?', opts.map((p) => p[0]), (i) => opts[i][1]());
  }
  function choices(id, n, talk, kinds, back) {
    const v = save.lovers[id] || 0, name = person(id).name, price = (k) => Math.round(base(k) * WHO[id][0] * (1 + v / 200) * CONF.offerScale / 5) * 5;
    story.choose(name + ' would pay you for...', [...kinds.map((k) => (v >= Math.round(KINDS[k].ask * CONF.romanceNeed) ? KINDS[k].icon + ' ' + title(k) + ' ✦' + price(k) : '🔒 ' + title(k) + ' at ♥' + Math.round(KINDS[k].ask * CONF.romanceNeed))), 'Back'], (i) => {
      const k = kinds[i]; if (!k) return back(); if (v < Math.round(KINDS[k].ask * CONF.romanceNeed)) { say(name + ' would like to know you better first. Talk or flirt a little.', 3); return back(); }
      show({ id, kind: k, price: price(k), asked: true }, n, talk, false);
    });
  }
  /* the evenings Aiko said yes to, newest first; refusals are remembered but never listed */
  const list = (id) => (AGE.minor ? [] : o.history.filter((e) => e && e.status === 'paid' && KINDS[e.kind] && (!id || e.id === id)).slice(0, 24).map((e) => ({ id: e.id, kind: e.kind, name: person(e.id).name, title: title(e.kind), icon: KINDS[e.kind].icon, day: e.day, dust: Number(e.dust) || 0 })));
  const plans = () => (AGE.minor ? [] : o.plans.filter((p) => KINDS[p.kind]).map((p) => ({ ...p, name: person(p.id).name, title: title(p.kind), icon: KINDS[p.kind].icon, today: p.day <= days(), cancel: () => { o.plans.splice(o.plans.findIndex((q) => q.id === p.id && q.kind === p.kind), 1); keep(); } })));
  return { replay, tick, take, browse, can, list, due, keepPlan, plans, title };
}
