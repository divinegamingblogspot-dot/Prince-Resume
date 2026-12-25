/* Relationships: trust, familiarity and romantic interest beside affection; milestones and history;
   a wheel of interactions; and invitations companions make on their own. Every character here is an adult,
   either side may say no without penalty, either side may stop, and nothing goes further than a kiss. */
import { ROSTER, person } from './party.js';
import { CONF, AGE } from './conf.js';
import { LOVERS } from './romance.js';
import { FOLK_TEMPER } from './people.js';
import { full, img } from './art.js';

/* temperament decides how quickly someone is comfortable and how they speak */
const TEMPER = { kael: 'reserved', rin: 'warm', vex: 'reserved', taro: 'warm', nila: 'playful', bram: 'shy', sora: 'reserved', ashen: 'bold', lumi: 'shy', orin: 'reserved', marisol: 'bold', kazan: 'warm', rhea: 'playful', dorian: 'bold', mei: 'warm', suri: 'shy', zia: 'playful', ...FOLK_TEMPER };
const EXTRA = { shy: 8, reserved: 8, warm: 0, playful: 0, bold: -5 };
const SAY = {
  shy: { yes: ['Oh. Yes. I mean, yes please.', 'If you go slowly.'], no: ['Not yet. It is not you. I need a little longer.'], ask: 'I practised this. Would you... {what} with me?' },
  reserved: { yes: ['Very well. I would like that.', 'I do not say this often: yes.'], no: ['Not today. Thank you for asking first.'], ask: 'If you have time. {what}?' },
  warm: { yes: ['Of course. Come here.', 'I was hoping you would ask.'], no: ['Another time, love. My head is elsewhere.'], ask: 'You look like you need this as much as I do. {what}?' },
  playful: { yes: ['Ha! I thought you would never ask.', 'Race you to it.'], no: ['Nope. Ask me when I have run out of energy.'], ask: 'Dare you: {what}.' },
  bold: { yes: ['Yes. Obviously.', 'Good. I was about to ask.'], no: ['Not now. I like it when you wait.'], ask: 'I am not going to be subtle. {what}?' }
};
/* id: [label, icon, affection needed, trust needed, scene kind, gains [affection, trust, familiarity, interest], narration, page of the wheel] */
export const ACTS = {
  whisper: ['Whisper', '🤫', 10, 0, 'whisper', [2, 2, 2, 1], 'A few quiet words that belong only to the two of you.', 'close'],
  hands: ['Hold hands', '🤝', 15, 5, 'hands', [3, 2, 2, 2], 'Your fingers find each other and stay.', 'close'],
  sit: ['Sit together', '🪑', 15, 0, 'sit', [2, 3, 3, 0], 'You sit side by side and let the quiet do the talking.', 'close'],
  hug: ['Embrace', '🤗', 20, 5, 'hug', [4, 3, 1, 2], 'For a while neither of you lets go.', 'close'],
  sidehug: ['Side hug', '🫶', 25, 10, 'sidehug', [3, 3, 2, 1], 'An arm around the shoulder, a squeeze, and the day gets lighter.', 'close'],
  dance: ['Slow dance', '💃', 25, 10, 'waltz', [4, 2, 2, 3], 'You turn slowly together, counting badly and not minding.', 'close'],
  shoulderlean: ['Lean in', '🌙', 30, 15, 'shoulderlean', [3, 3, 2, 1], 'Aiko leans her head on a shoulder that seems to have been waiting for it.', 'close'],
  squeezehug: ['Spin hug', '💫', 35, 15, 'longhug', [5, 4, 1, 2], 'One long hug, one full turn, and her feet do not touch the ground until the end of it.', 'close'],
  backhug: ['Back hug', '🧣', 45, 25, 'backhug', [5, 4, 1, 3], 'Two arms come around her from behind, and the cold gives up.', 'close'],
  closedance: ['Close dance', '🎶', 45, 20, 'waist', [5, 2, 2, 4], 'Hands at the waist, arms around the neck, and a rhythm that needs no music.', 'close'],
  cuddle: ['Cuddle', '🫂', 55, 30, 'cuddle', [5, 4, 2, 3], 'Shoulder to shoulder under one blanket of evening air.', 'close'],
  blanket: ['Under a blanket', '🧶', 40, 20, 'blanket', [5, 4, 3, 3], 'One blanket, two people, and it is suddenly the warmest bench on the island.', 'close'],
  lapsit: ['Lap sit', '🥰', 50, 25, 'onLap', [5, 4, 3, 3], 'She sits across their knees with one arm around their shoulders, and neither of them is in a hurry to get up.', 'close'],
  noseboop: ['Nose touch', '😊', 25, 10, 'nose', [3, 2, 1, 2], 'Noses brush, once each way. Somebody laughs first. It is hard to say who.', 'kiss'],
  cheek: ['Cheek kiss', '😚', 35, 15, 'cheek', [4, 2, 1, 3], 'A quick kiss on the cheek, and two warm faces.', 'kiss'],
  handkiss: ['Hand kiss', '🌹', 35, 15, 'hand', [3, 3, 1, 3], 'A bow, and a kiss on the hand, only half joking.', 'kiss'],
  templekiss: ['Temple kiss', '🌷', 35, 15, 'temple', [4, 3, 1, 2], 'A kiss just beside the eyes, light as a thought.', 'kiss'],
  forehead: ['Forehead kiss', '✨', 45, 25, 'forehead', [4, 4, 1, 2], 'A soft kiss to the forehead. You both close your eyes.', 'kiss'],
  softkiss: ['Quick kiss', '💗', 50, 20, 'peck', [5, 2, 1, 3], 'It is over almost before it begins. You are both still smiling about it.', 'kiss'],
  kiss: ['Kiss', '💋', 50, 20, 'kiss', [6, 2, 1, 5], 'For a moment the whole island stands still.', 'kiss'],
  neckkiss: ['Neck kiss', '🌺', 55, 30, 'neck', [5, 3, 1, 5], 'A light kiss just below the ear. She shivers, laughs, and does not move away.', 'kiss'],
  longkiss: ['Lingering kiss', '💞', 60, 30, 'longkiss', [7, 3, 1, 4], 'Nobody is counting. Nobody would know what to count.', 'kiss'],
  deepkiss: ['Passionate kiss', '❤️‍🔥', 70, 35, 'deepkiss', [8, 3, 1, 6], 'Hands in hair, breath caught, and the whole world somewhere far behind them.', 'kiss']
};
const KISS = ['kiss', 'softkiss', 'longkiss', 'deepkiss'], HUG = ['hug', 'sidehug', 'squeezehug', 'backhug'];
export const stage = (love, trust) => (love >= 90 && trust >= 50 ? 'Partner' : love >= 70 && trust >= 30 ? 'Sweetheart' : love >= 45 ? 'Growing closer' : love >= 20 ? 'Friend' : 'Acquaintance');
const STAGES = ['Acquaintance', 'Friend', 'Growing closer', 'Sweetheart', 'Partner'];
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

export function createBonds(x) {
  const { box, save, story, say, keep, saga, party, life, audio, hero } = x;
  const all = save.bonds || (save.bonds = {});
  const love = () => save.lovers || (save.lovers = {});
  const allowed = (id) => !AGE.minor && !!TEMPER[id] && !(CONF.romanceOff || []).includes(id);
  const of = (id) => all[id] || (all[id] = { trust: Math.round((love()[id] || 0) / 3), familiar: 5, spark: Math.round((love()[id] || 0) / 4), best: 0, history: [] });
  const cap = (n) => Math.max(0, Math.min(100, n));
  const need = (id, act) => { const a = ACTS[act], extra = a[2] >= 35 ? EXTRA[TEMPER[id]] : 0; return [Math.round(cap((a[2] + extra) * CONF.romanceNeed)), Math.round(cap((a[3] + extra) * CONF.romanceNeed))]; };
  const open = (id, act) => { const [l, t] = need(id, act); return (love()[id] || 0) >= l && of(id).trust >= t; };
  function record(id, act, result) {
    const b = of(id); b.history.unshift({ day: (save.life || {}).day || 1, act, result }); b.history.length = Math.min(b.history.length, 20);
  }
  function milestone(id) {
    const b = of(id), now = STAGES.indexOf(stage(love()[id] || 0, b.trust));
    if (now > b.best) { b.best = now; say('Milestone: you and ' + person(id).name + ' are now "' + STAGES[now] + '"', 4); record(id, 'milestone', STAGES[now]); }
    keep();
  }
  function gain(id, act) {
    const [dl, dt, df, ds] = ACTS[act][5], b = of(id);
    /* the same thing again and again means less each time that day */
    const today = b.history.filter((h) => h.act === act && h.day === ((save.life || {}).day || 1)).length, share = today > 3 ? 0 : today ? .6 : 1;
    b.trust = cap(b.trust + Math.round(dt * share)); b.familiar = cap(b.familiar + Math.round(df * share)); b.spark = cap(b.spark + Math.round(ds * share));
    if (share) x.add(id, Math.round(dl * share));
  }

  /* one interaction, start to finish: ask, answer, scene (which either of you can stop), then the result */
  function perform(id, act, figure, done) {
    const a = ACTS[act], name = person(id).name, voice = SAY[TEMPER[id]];
    if (!allowed(id) || story.busy()) return;
    if (!open(id, act)) { const [l, t] = need(id, act); return say(name + ' is not ready for that: needs affection ' + l + (t ? ' and trust ' + t : ''), 3); }
    if (x.hurt && x.hurt(id) && ACTS[act][7] !== 'friend') return story.play([[name, 'Not like this. Not until we have talked.']]);
    const mine = of(id).history.filter((h) => h.act === act && h.day === ((save.life || {}).day || 1) && h.result === 'done').length;
    if (mine >= 5) { record(id, act, 'declined'); keep(); return story.play([[name, pick(voice.no)]]); }
    const n = figure(id); if (!n) return;
    const own = KISS.includes(act) && LOVERS[id];   // each companion's own kiss lines
    const lines = own ? [[name, own[3]], ['Narrator', a[6]], ...(act === 'longkiss' ? [['Aiko', 'Stay close. I am not in a hurry.']] : act === 'deepkiss' ? [['Aiko', 'Do not stop there.'], ['Narrator', 'They break apart just long enough to breathe, and to smile, and then neither of them can say who leaned in first.']] : []), [name, own[4]]] : [[name, pick(voice.yes)], ['Narrator', a[6]]];
    saga.romance(a[4], n, lines, () => {
      gain(id, act); record(id, act, 'done'); life.remember(id, act); if (KISS.includes(act)) life.witnessed(id, 'kiss', figure); else if (HUG.includes(act)) life.witnessed(id, 'hug', figure); else if (act === 'hands' || act === 'closedance' || act === 'cuddle' || act === 'blanket' || act === 'lapsit') life.witnessed(id, act, figure);
      milestone(id); audio.sfx('love'); if (done) done();
    }, () => { record(id, act, 'stopped'); keep(); say('You stopped. ' + name + ': "That is completely fine."', 3); });
  }

  /* ---------- the wheel ---------- */
  const wheel = el('div', 'w3-wheel'); wheel.hidden = true; box.appendChild(wheel);
  const closeWheel = () => { wheel.hidden = true; };
  /* pages: what friends do (for everyone), then being close and kisses (for adults, with people who are open to it) */
  const PAGES = { friend: 'Friendly', close: 'Close', kiss: 'Kisses' }; let page = 'friend';
  function showWheel(id, figure, want) {
    const love_ = allowed(id); page = want || (love_ ? page : 'friend'); if (!love_) page = 'friend';
    if (page === 'friend') return friendly(id, figure, love_);
    const keys = Object.keys(ACTS).filter((k) => ACTS[k][7] === page), ring = el('div', 'w3-ring'), b = of(id), mid = el('button', 'w3-hub'); mid.type = 'button'; mid.onclick = closeWheel;
    mid.append(el('strong', '', person(id).name), el('small', '', stage(love()[id] || 0, b.trust)), el('small', '', '♥' + (love()[id] || 0) + ' · trust ' + b.trust), el('em', '', 'close'));
    keys.forEach((k, i) => {
      const a = ACTS[k], can = open(id, k), s = el('button', 'w3-slice' + (can ? '' : ' locked')); s.type = 'button';
      const t = i / keys.length * Math.PI * 2 - Math.PI / 2; s.style.left = (50 + Math.cos(t) * 40) + '%'; s.style.top = (50 + Math.sin(t) * 40) + '%';
      s.append(el('i', '', can ? a[1] : '🔒'), el('span', '', a[0])); s.onclick = () => { if (!can) { const [l, tr] = need(id, k); return say(a[0] + ' needs affection ' + l + (tr ? ' and trust ' + tr : ''), 2.5); } closeWheel(); perform(id, k, figure); };
      ring.appendChild(s);
    });
    ring.appendChild(mid); wheel.replaceChildren(ring, tabs(id, figure, love_)); wheel.hidden = false;
  }
  function tabs(id, figure, love_) { const bar = el('div', 'w3-wheeltabs'); for (const k in PAGES) { if (k !== 'friend' && !love_) continue; const b = el('button', k === page ? 'on' : '', PAGES[k]); b.type = 'button'; b.onclick = () => showWheel(id, figure, k); bar.append(b); } return bar; }
  function friendly(id, figure, love_) {
    const list = x.social().list(id), ring = el('div', 'w3-ring'), mid = el('button', 'w3-hub'); mid.type = 'button'; mid.onclick = closeWheel; mid.append(el('strong', '', person(id).name), el('small', '', love_ ? stage(love()[id] || 0, of(id).trust) : 'Friend'), el('small', '', 'trust ' + of(id).trust), el('em', '', 'close'));
    list.forEach((a, i) => { const s = el('button', 'w3-slice' + (a.own ? ' own' : '')), t = i / list.length * Math.PI * 2 - Math.PI / 2; s.type = 'button'; s.style.left = (50 + Math.cos(t) * 40) + '%'; s.style.top = (50 + Math.sin(t) * 40) + '%'; s.append(el('i', '', a.icon), el('span', '', a.label)); s.onclick = () => { closeWheel(); x.social().run(id, a.key, figure); }; ring.append(s); });
    ring.append(mid); wheel.replaceChildren(ring, tabs(id, figure, love_)); wheel.hidden = false;
  }

  /* ---------- invitations companions make on their own (never paid, always optional) ---------- */
  let wait = 40;
  function tick(dt, ids, figure) {
    if (!CONF.romanceInvites || !wheel.hidden || story.busy()) return; wait -= dt; if (wait > 0) return; wait = 75;
    const night = life.period() >= 2;
    const near = ids.filter((id) => { const n = allowed(id) && figure(id); return n && n.g.position.distanceTo(hero.position) < 6; }); if (!near.length) return;
    const id = pick(near), liked = { shy: ['sit', 'whisper', 'hands', 'shoulderlean', 'templekiss'], reserved: ['sit', 'hands', 'backhug', 'forehead'], warm: ['hug', 'cuddle', 'blanket', 'forehead', 'longkiss'], playful: ['dance', 'noseboop', 'squeezehug', 'softkiss', 'longkiss'], bold: ['closedance', 'kiss', 'deepkiss', 'neckkiss', 'squeezehug'] }[TEMPER[id]];
    const options = liked.filter((k) => open(id, k) && !(x.slow && x.slow(id) && ACTS[k][7] === 'kiss') && !(x.hurt && x.hurt(id))); if (!options.length) return;
    const act = night && options.includes('dance') ? 'dance' : pick(options), name = person(id).name, voice = SAY[TEMPER[id]];
    const ask = voice.ask.replace('{what}', ACTS[act][0].toLowerCase()).replace(/([.?!] )(\w)/g, (m, p, c) => p + c.toUpperCase()).replace(/^\w/, (c) => c.toUpperCase());
    story.choose(name + ': "' + ask + '"', ['Yes', 'Not now'], (i) => {
      if (i === 0) return perform(id, act, figure);
      record(id, act, 'you declined'); keep(); story.play([[name, 'No trouble at all. I am glad you are honest with me.']]);
    });
  }
  /* talking and gifts build trust slowly */
  function small(id, trust, familiar, spark) { const b = of(id); b.trust = cap(b.trust + trust); b.familiar = cap(b.familiar + familiar); b.spark = cap(b.spark + spark); milestone(id); }
  /* the Friends page: a picture, five hearts and four small meters for everyone you have grown close to */
  function panel(body, ids, btn) {
    const grid = el('div', 'q-friends'), list = ids.filter(allowed), here = x.folk ? x.folk() : null, near = here ? here.list().map((f) => f.id) : [];
    if (!list.length) return body.append(el('p', '', 'Talk to someone in the village first.'));
    for (const id of list) {
      const b = of(id), v = love()[id] || 0, e = el('div', 'q-friend'), info = el('div', 'q-finfo'), hearts = Math.round(v / 20), pic = el('div', 'q-fpic'); pic.append(img(full(id), 'q-full', person(id).name));
      info.append(el('strong', '', person(id).name), el('small', '', stage(v, b.trust) + ' · ' + TEMPER[id]), el('b', 'q-hearts', '♥'.repeat(hearts) + '♡'.repeat(5 - hearts)));
      for (const [n, k] of [['Affection', v], ['Trust', b.trust], ['Familiarity', b.familiar], ['Interest', b.spark]]) { const r = el('div', 'q-mini-line'), m = el('div', 'q-meter'), f = el('i'); f.style.width = k + '%'; m.append(f); r.append(el('span', '', n), m, el('b', '', String(k))); info.append(r); }
      info.append(el('span', 'fine', b.history.slice(0, 3).map((h) => 'Day ' + h.day + ': ' + (h.act === 'milestone' ? 'became ' + h.result : (ACTS[h.act] ? ACTS[h.act][0] : h.act) + (h.result === 'done' ? '' : ' (' + h.result + ')'))).join(' · ') || 'No history yet.'));
      const deal = x.deal && x.deal(id), mem = life.journal([id])[0].memories; if (deal) info.append(el('span', 'fine', 'Between you: ' + deal)); if (mem.length) info.append(el('span', 'fine', 'Remembers: ' + mem.slice(0, 3).join(' · ')));
      if (near.includes(id)) info.append(btn('pull', 'Visit', () => { x.closeMenu(); here.go(id); })); e.append(pic, info); grid.append(e);
    }
    body.append(grid);
  }
  return { temper: (id) => TEMPER[id] || 'warm', ready: (id, act) => allowed(id) && !!ACTS[act] && open(id, act), keep: milestone, small, tick, wheel: showWheel, perform, panel, stage: (id) => stage(love()[id] || 0, of(id).trust), allowed, need, of, closeWheel };
}
