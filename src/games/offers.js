/* Companion offers: a companion asks for a dance, a walk, a hug or a kiss and offers Stardust.
   Always optional: accept, ask for more (once), decline, or just talk. Stardust is paid only after the scene ends.
   Every companion is an adult, and scenes stop at a kiss. */
import { CONF, AGE } from './conf.js';
import { FOLK_OFFERS } from './people.js';
import { ROSTER, person } from './party.js';

const KINDS = {
  dance: { need: 10, base: 60, name: 'a slow dance', pose: 'dance' },
  hug: { need: 20, base: 50, name: 'a long hug', pose: 'hug' },
  date: { need: 35, base: 120, name: 'an evening walk together', pose: 'hands' },
  kiss: { need: 50, base: 90, name: 'a kiss', pose: 'kiss' },
  cuddle: { need: 55, base: 110, name: 'a cuddle on the bench', pose: 'cuddle' },
  lanternWalk: { need: 25, base: 100, name: 'a lantern-lit walk', pose: 'hands' },
  slowDance: { need: 35, base: 140, name: 'a private slow dance', pose: 'dance' },
  privateDinner: { need: 40, base: 180, name: 'a quiet dinner together', pose: 'sit' },
  serenade: { need: 45, base: 160, name: 'a whispered serenade', pose: 'whisper' },
  stargazing: { need: 55, base: 200, name: 'a stargazing cuddle', pose: 'cuddle' },
  backhug: { need: 60, base: 220, name: 'a quiet back-hug beneath the lanterns', pose: 'backhug' },
  shoulderlean: { need: 45, base: 170, name: 'a shoulder-lean on the garden bench', pose: 'shoulderlean' }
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
/* affection needed when you ask through the menu: a word or two is enough */
const ASK = { dance: 0, hug: 5, date: 10, cuddle: 15, kiss: 15, lanternWalk: 10, slowDance: 20, privateDinner: 25, serenade: 30, stargazing: 35, backhug: 40, shoulderlean: 25 },
  ICON = { dance: '💃', hug: '🤗', date: '🚶', cuddle: '🫂', kiss: '💋', lanternWalk: '🏮', slowDance: '🎶', privateDinner: '🍽️', serenade: '🎵', stargazing: '🌌', backhug: '🫂', shoulderlean: '🌙' };
const DANCE = [['Narrator', 'Someone starts to play. You sway together under the lanterns.'], ['Aiko', 'You are better at this than you said.']];
const LINES = {
  dance: (n) => DANCE.concat([[n, 'Only because you are leading.']]),
  hug: (n) => [[n, 'Just like this. A little longer.'], ['Aiko', 'Take your time.']],
  cuddle: (n) => [['Narrator', 'You settle on the bench, shoulder to shoulder.'], [n, 'This. Exactly this.']],
  date: (n) => [['Narrator', 'You walk the shore until the lamps come on, trading small stories.'], [n, 'I had a list of things to say. I only needed you here.'], ['Aiko', 'Then say them next time too.']],
  kiss: (n) => [[n, 'Are you sure?'], ['Aiko', 'I am.'], ['Narrator', 'The village noise fades for a moment.'], [n, 'Worth every bit.']],
  lanternWalk: (n) => [['Narrator', 'Lanterns glow along the path as you walk side by side.'], [n, 'I wanted an evening where neither of us had to hurry.'], ['Aiko', 'Then let us take the long way.']],
  slowDance: (n) => [['Narrator', 'The music softens. You find the rhythm together beneath the lanterns.'], [n, 'I was hoping you would say yes to this.'], ['Aiko', 'I would not miss it.']],
  privateDinner: (n) => [['Narrator', 'A small table is set for two, away from the noise of the village.'], [n, 'I saved the quietest corner for us.'], ['Aiko', 'And I am glad you did.']],
  serenade: (n) => [[n, 'I wrote something, but I only want to say it close enough for you to hear.'], ['Narrator', 'They lean close and speak softly. The rest of the world can wait.'], ['Aiko', 'I will remember every word.']],
  stargazing: (n) => [['Narrator', 'You settle together beneath a sky full of stars.'], [n, 'I could stay here until morning.'], ['Aiko', 'Then let us not rush tonight.']],
  backhug: (n) => [['Narrator', 'They step close behind Aiko and gently wrap their arms around her.'], [n, 'I wanted one quiet moment with you.'], ['Aiko', 'Then stay a little longer.']],
  shoulderlean: (n) => [['Narrator', 'Aiko rests her head against their shoulder as the garden grows quiet.'], [n, 'You do not have to say anything.'], ['Aiko', 'I know. That is why I like this.']]
};

export function createOffers(x) {
  const { save, story, say, saga, party, keep, add, note } = x;
  const o = save.offers || (save.offers = { day: '', done: [], total: 0, log: [] });
  const today = () => { const d = new Date(Date.now() - CONF.resetHour * 36e5); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  let pending = null, wait = 6;
  const roll = () => { if (o.day !== today()) { o.day = today(); o.done = []; o.paid = {}; } if (!o.paid) o.paid = {}; };
  const open = () => CONF.offersOn && o.done.length < CONF.offerCap;
  const base = (kind) => CONF['offer' + kind[0].toUpperCase() + kind.slice(1)];

  function make(id) {
    const v = save.lovers[id] || 0, fits = Object.keys(KINDS).filter((k) => v >= KINDS[k].need);
    if (!fits.length) return null;
    const kind = fits[(new Date().getDate() + id.length + o.total) % fits.length];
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
  function record(entry) { o.history = o.history || []; o.history.unshift(entry); o.history.length = Math.min(o.history.length, 50); }
  function pay(offer) {
    if (offer.settled) return; offer.settled = true;
    party.data.dust += offer.price; if (offer.asked) o.paid[offer.id + ':' + offer.kind] = 1; else o.done.push(offer.id); o.total++;
    const entry = { at: Date.now(), id: offer.id, kind: offer.kind, dust: offer.price, status: 'paid' };
    o.log.unshift(entry); o.log.length = Math.min(o.log.length, 30); record(entry);
    add(offer.id, 4); if (note) note(offer.id, 'offer');
    if (o.total === 3) { party.data.dust += 300; say('Special invitation complete: ✦300 bonus.', 3); } else say('+✦' + offer.price + ' Stardust', 2.5);
    keep();
  }
  function accept(offer, n) { saga.romance(KINDS[offer.kind].pose, n, LINES[offer.kind](person(offer.id).name), () => pay(offer), () => say('Stopped. No Stardust changes hands, and no hard feelings.', 3)); }
  function show(offer, n, talk, haggled) {
    const name = person(offer.id).name, K = KINDS[offer.kind];
    const opts = [['Accept ✦' + offer.price, () => accept(offer, n)]];
    if (!haggled) opts.push(['Ask for ✦' + Math.round(offer.price * 1.3), () => {
      const yes = (save.lovers[offer.id] || 0) >= (offer.asked ? ASK[offer.kind] : K.need) + 15 || Math.random() < .4;
      if (yes) offer.price = Math.round(offer.price * 1.3);
      story.play([[name, yes ? 'Deal. You are worth it.' : 'That is more than I have. The first offer stands, if you like.']], { done: () => show(offer, n, talk, true) });
    }]);
    opts.push(['Decline', () => { if (offer.settled) return; offer.settled = true; if (!offer.asked) o.done.push(offer.id); const entry = { at: Date.now(), id: offer.id, kind: offer.kind, dust: 0, status: 'declined' }; record(entry); if (note) note(offer.id, 'refused'); keep(); story.play([[name, 'No harm in asking. Another day, maybe.']]); }], ['Just talk', talk]);
    story.choose(name + ': "' + WHO[offer.id][1].replace('{kind}', K.name) + '"  (✦' + offer.price + ' for ' + K.name + ' · nearby · optional' + (x.stage ? ' · you are: ' + x.stage(offer.id) : '') + ')', opts.map((p) => p[0]), (i) => opts[i][1]());
  }
  function take(id, n, talk) {
    if (!pending || pending.id !== id) return false;
    const offer = pending; pending = null; show(offer, n, talk, false); return true;
  }
  /* everything this person would like to pay for today */
  const can = (id) => CONF.offersOn && !AGE.minor && !!WHO[id] && !(CONF.romanceOff || []).includes(id);
  function browse(id, n, talk) {
    roll(); const v = save.lovers[id] || 0, name = person(id).name, kinds = Object.keys(KINDS).filter((k) => !o.paid[id + ':' + k]);
    if (!kinds.length) return story.play([[name, 'You have had all my coin for today. Tomorrow, maybe?']]);
    const price = (k) => Math.round(base(k) * WHO[id][0] * (1 + v / 200) * CONF.offerScale / 5) * 5, label = (k) => KINDS[k].name.replace(/^an? /, '').replace(/^./, (c) => c.toUpperCase()).replace(' together', '').replace(' on the bench', '');
    story.choose(name + ' would pay you for...', [...kinds.map((k) => (v >= ASK[k] ? ICON[k] + ' ' + label(k) + ' ✦' + price(k) : '🔒 ' + label(k) + ' at ♥' + ASK[k])), 'Not now'], (i) => {
      const k = kinds[i]; if (!k) return; if (v < ASK[k]) return say(name + ' would like to know you better first. Talk or flirt a little.', 3);
      show({ id, kind: k, price: price(k), asked: true }, n, talk, false);
    });
  }
  /* Client-style reservations for non-sexual companionship: the player selects a service,
     confirms a slot, then the booking is fulfilled as a scene. Payment is only settled on completion. */
  function fulfilBooking(entry, n, name) {
    if (!entry || !['reserved', 'in-progress'].includes(entry.status)) return;
    const kind = KINDS[entry.kind]; if (!kind || !LINES[entry.kind]) return;
    entry.status = 'in-progress'; entry.startedAt = Date.now(); keep();
    saga.romance(kind.pose, n, LINES[entry.kind](name), () => {
      if (entry.status !== 'in-progress') return;
      party.data.dust += entry.price; entry.paid = entry.price; entry.status = 'completed'; entry.completedAt = Date.now();
      add(entry.id, 4); if (note) note(entry.id, 'booking'); keep();
      say('Appointment completed · +✦' + entry.price + ' Stardust', 3);
    }, () => {
      entry.status = 'cancelled'; entry.cancelledAt = Date.now(); keep();
      say('Appointment stopped and cancelled. No payment was made.', 3);
    });
  }
  function bookings(id, n, talk) {
    roll();
    const name = person(id).name, v = save.lovers[id] || 0;
    const services = ['lanternWalk', 'privateDinner', 'slowDance', 'serenade', 'stargazing', 'shoulderlean'];
    const rows = services.map((kind) => ({
      kind,
      price: Math.round(base(kind) * (WHO[id] ? WHO[id][0] : 1) * (1 + v / 200) * CONF.offerScale / 5) * 5
    }));
    const history = save.companionBookings || (save.companionBookings = []);
    const active = () => history.filter((b) => b.id === id && ['reserved', 'in-progress'].includes(b.status));
    const slots = ['Next available', 'Today · Afternoon', 'Tonight', 'Tomorrow · Morning'];
    const opts = rows.map((b) => KINDS[b.kind].name + ' · book (earn ✦' + b.price + ')');
    opts.push('Manage upcoming bookings', 'View booking history', 'Back');
    story.choose('Companion booking desk · ' + name + (active().length ? ' · ' + active().length + ' upcoming' : ''), opts, (i) => {
      if (i === rows.length) {
        const upcoming = active();
        if (!upcoming.length) return story.play([[name, 'You have no upcoming bookings.']]);
        return story.choose('Upcoming appointments', [...upcoming.map((b) => b.service + ' · ' + b.slot), 'Back'], (j) => {
          const entry = upcoming[j]; if (!entry) return bookings(id, n, talk);
          return story.choose(entry.service + ' · ' + entry.slot, ['Start appointment', 'Cancel appointment', 'Back'], (action) => {
            if (action === 0) return fulfilBooking(entry, n, name);
            if (action === 1) {
              entry.status = 'cancelled'; entry.cancelledAt = Date.now(); keep();
              return story.play([[name, 'Appointment cancelled. We can arrange another time whenever you like.']]);
            }
            return bookings(id, n, talk);
          });
        });
      }
      if (i === rows.length + 1) {
        const recent = history.filter((b) => b.id === id).slice(0, 8);
        return story.play(recent.length ? recent.map((b) => [name, b.service + ' · ' + (b.slot || 'unscheduled') + ' · ' + b.status + (b.status === 'completed' ? ' · ✦' + b.paid : '')]) : [[name, 'No bookings yet.']]);
      }
      if (i >= rows.length + 2) return talk();
      if (active().length >= 3) return say('You already have three upcoming appointments with ' + name + '. Complete or cancel one first.', 3);
      const b = rows[i], kind = KINDS[b.kind], occupied = active().map((a) => a.slot), available = slots.filter((slot) => !occupied.includes(slot));
      if (!available.length) return say('There are no appointment slots left. Complete or cancel an existing booking first.', 3);
      story.choose('Choose a time for ' + kind.name + '.', available, (slotIndex) => {
        const slot = available[slotIndex]; if (!slot) return;
        story.choose('Confirm ' + kind.name + ' · ' + slot + '? This is a non-sexual companionship appointment. ✦' + b.price + ' is paid to you only after you start and complete the appointment.', ['Confirm booking', 'Cancel'], (yes) => {
          if (!yes) return story.play([[name, 'No problem. We can book another time.']]);
          const entry = { at: Date.now(), id, service: kind.name, kind: b.kind, slot, price: b.price, paid: 0, status: 'reserved' };
          history.unshift(entry); history.length = Math.min(history.length, 40); keep();
          story.play([[name, 'Your appointment is reserved for ' + slot + '. Come back to the booking desk when you are ready to start it.']]);
        });
      });
    });
  }
  function hasHistory(id) { return !!((o.history || []).some((entry) => !id || entry.id === id)); }
  function history(id) {
    const rows = (o.history || []).filter((entry) => !id || entry.id === id).slice(0, 8);
    if (!rows.length) return story.play([[id ? person(id).name : 'Aiko', 'There are no paid-date offers in the journal yet.']]);
    return story.play(rows.map((entry) => [person(entry.id).name, (KINDS[entry.kind] || { name: entry.kind }).name + ' · ' + (entry.status === 'paid' ? '+✦' + entry.dust + ' received' : 'declined') + ' · ' + new Date(entry.at).toLocaleString()]));
  }
  return { tick, take, browse, bookings, can, hasHistory, history };
}
