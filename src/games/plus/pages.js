/* Menus of the newer systems: the kitchen, the shrine, the travelling trader, the Field notes and the Voyage log,
   the week's board, friend codes and the story theatre. */
import { el, btn, box, pick, seeded } from './kit.js';
import { ITEMS, FISH, DISHES, PLACES, LOG, LEVELS, buffWords, words } from './data.js';
import { SHRINE } from './world.js';
import { ABOUT } from './foes.js';
import { COATS } from './steed.js';
import { FESTIVALS, inSeason } from './festivals.js';
import { ZONES, dayKey } from '../realm.js';
import { AGE, CONF } from '../conf.js';
import { rpc } from '../net.js';

const DAY = 864e5;
/* weeks start on Monday, at the hour the game day turns over */
export const weekKey = (now = Date.now()) => { const d = new Date(now - CONF.resetHour * 36e5); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const monday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; };
const left = () => { const e = monday(); e.setDate(e.getDate() + 7); e.setHours(CONF.resetHour); const h = Math.floor((e - Date.now()) / 36e5); return h > 47 ? Math.floor(h / 24) + ' days' : Math.max(1, h) + ' hours'; };

/* the version of games/story.json, written by scripts/build_game_manifest.py */
const BOOK = /*STORY*/'7febf6c9'/*STORYEND*/;

export function createPages(x) {
  const { d, root, party, say, keep, sfx, reward, save, places, story } = x;
  /* ---------- a card over the game ---------- */
  const card = el('div', 'px-panel'), head = el('b', 'px-title'), body = el('div', 'px-body'); let paint = null; card.append(box('px-top', head, btn('px-x', '✕', () => close())), body); card.hidden = true; root.append(card); card.querySelector('.px-x').setAttribute('aria-label', 'Close');
  function open(title, render) { head.textContent = title; paint = () => { const y = body.scrollTop; body.replaceChildren(); render(body); body.scrollTop = y; }; card.hidden = false; paint(); body.scrollTop = 0; sfx('ui'); } const close = () => { card.hidden = true; paint = null; };
  const have = (k) => d.items[k] || 0, title = (a, b) => box('q-head px-head', el('h4', '', a), b && el('p', '', b)), bar = (v, n) => { const m = box('q-meter', el('i')); m.firstChild.style.width = Math.min(100, v / n * 100) + '%'; return m; };

  /* ---------- kitchen ---------- */
  function kitchen(b) {
    const now = d.buff && d.buff.until > Date.now() ? d.buff : null; if (now) b.append(el('p', 'px-note', DISHES[now.id][1] + ' ' + DISHES[now.id][0] + ' is working: ' + buffWords(DISHES[now.id][3]) + ' for ' + Math.ceil((now.until - Date.now()) / 6e4) + ' more min.'));
    for (const [id, [name, icon, need, buff, min]] of Object.entries(DISHES)) { const can = Object.entries(need).every(([k, n]) => have(k) >= n), n = d.dishes[id] || 0, tags = box('px-need', ...Object.entries(need).map(([k, q]) => el('span', have(k) >= q ? 'ok' : '', (k === 'fish' ? '🐟 Any fish' : ITEMS[k][1] + ' ' + ITEMS[k][0]) + ' ' + have(k) + '/' + q)));
      const cook = btn(can ? 'pull' : '', 'Cook', () => { for (const [k, q] of Object.entries(need)) d.items[k] -= q; const lucky = Math.random() < .2; d.dishes[id] = n + (lucky ? 2 : 1); d.cooked[id] = (d.cooked[id] || 0) + 1; x.tally('dishes'); sfx('burst'); say(lucky ? 'Perfect! Two plates of ' + name + '.' : name + ' is ready.', 2.4); keep(); paint(); }), eat = btn(n ? 'pull' : '', 'Eat (' + n + ')', () => { d.dishes[id]--; d.buff = { id, until: Date.now() + min * 6e4 }; sfx('love'); say(name + ': ' + buffWords(buff) + ' for ' + min + ' minutes.', 3.4); keep(); paint(); }); cook.disabled = !can; eat.disabled = !n; b.append(box('px-line', el('i', 'px-ico', icon), box('px-text', el('strong', '', name), el('span', '', buffWords(buff) + ' · ' + min + ' min'), tags), box('px-acts', cook, eat))); }
  }
  /* ---------- shrine ---------- */
  function shrine(b) {
    const lv = d.shrine || 0, need = SHRINE[lv], got = d.bag || 0; b.append(box('px-shrine', el('strong', '', 'Level ' + lv + ' of ' + SHRINE.length), el('span', '', '+' + lv * 3 + '% attack · −' + (lv * 1.5).toFixed(1) + '% damage taken' + (lv >= 2 ? ' · faster on foot' : '') + (lv >= 4 ? ' · longer fishing window' : ''))));
    if (need) { const go = btn(got > 0 ? 'pull' : '', got ? 'Offer ' + Math.min(got, need - (d.given || 0)) + ' motes' : 'No motes to offer', () => { const n = Math.min(got, need - (d.given || 0)); d.bag -= n; d.given = (d.given || 0) + n; if (d.given >= need) { d.given = 0; d.shrine = lv + 1; reward({ dust: 100 + lv * 30, essence: 40 + lv * 20 }, 'Shrine level ' + (lv + 1)); story.banner('Skylight shrine', 'Level ' + (lv + 1)); sfx('burst'); x.shine(); } else sfx('chime'); keep(); paint(); }); go.disabled = !got; b.append(box('px-line', el('i', 'px-ico', '💠'), box('px-text', el('strong', '', (d.given || 0) + ' of ' + need + ' motes'), el('span', '', 'You carry ' + got + '. Look for blue lights in every region.'), bar(d.given || 0, need)), box('px-acts', go))); } else b.append(el('p', 'px-note', 'The shrine is full. Every mote in the sky has come home.'));
    b.append(title('Where they are'), box('px-chips', ...PLACES.map((id) => el('span', places.count(id) >= 10 ? 'ok' : '', ZONES[id].name + ' ' + places.count(id) + '/10'))));
  }
  /* ---------- the trader ---------- */
  const DEALS = [['books', 12, 90], ['sigils', 8, 110], ['essence', 150, 100], ['trophies', 1, 220]];
  function trader(b) {
    const t = d.trade && d.trade.day === dayKey() ? d.trade : (d.trade = { day: dayKey(), sold: 0, got: {} }), r = seeded(dayKey()), deals = DEALS.slice().sort(() => r() - .5).slice(0, 2), room = Math.max(0, CONF.traderCap - t.sold);
    b.append(el('p', 'px-note', 'Tobin buys what you gather and sells two things a day. He has ✦ ' + room + ' left in his purse today.'));
    for (const [k, n, price] of deals) { const c = btn(!t.got[k] && party().data.dust >= price ? 'pull' : '', t.got[k] ? 'Sold' : '✦ ' + price, () => { party().data.dust -= price; t.got[k] = 1; reward({ [k]: n }, 'Tobin'); keep(); paint(); }); c.disabled = !!t.got[k] || party().data.dust < price; b.append(box('px-line', el('i', 'px-ico', { books: '📘', sigils: '🔖', essence: '💠', trophies: '🏵️' }[k]), box('px-text', el('strong', '', n + ' × ' + { books: 'Training books', sigils: 'Sigils', essence: 'Essence', trophies: 'Boss trophy' }[k]), el('span', '', 'Today only')), box('px-acts', c))); }
    b.append(title('Sell', 'Keep a few back for the pot.')); const list = Object.keys(d.items).filter((k) => have(k) > 0); if (!list.length) b.append(el('p', 'px-note', 'Your bag is empty. Plants and fish grow back every day.'));
    for (const k of list) { const price = k === 'fish' ? 14 : k === 'starsalt' ? 10 : 6, n = Math.min(have(k), k === 'fish' ? 1 : 5, Math.floor(room / price)), c = btn(n > 0 ? 'pull' : '', n > 0 ? 'Sell ' + n + ' for ✦ ' + n * price : 'No money left', () => { d.items[k] -= n; t.sold += n * price; party().data.dust += n * price; sfx('coin'); keep(); paint(); }); c.disabled = n < 1; b.append(box('px-line', el('i', 'px-ico', k === 'fish' ? '🐟' : ITEMS[k][1]), box('px-text', el('strong', '', k === 'fish' ? 'Fish' : ITEMS[k][0]), el('span', '', 'You have ' + have(k))), box('px-acts', c))); }
  }

  /* ---------- field notes ---------- */
  const share = () => { const a = [[PLACES.length * 10, places.total()], [PLACES.length, PLACES.filter((id) => d.solved[id]).length], [PLACES.length, PLACES.filter((id) => d.trials[id]).length], [Object.keys(FISH).length, Object.keys(d.fish).length], [Object.keys(DISHES).length, Object.keys(d.cooked).length], [Object.keys(ABOUT).length, Object.keys(ABOUT).filter((k) => d.seen[k]).length], [Object.keys(ITEMS).length, Object.keys(d.items).filter((k) => ITEMS[k]).length]]; return Math.floor(a.reduce((s, [n, v]) => s + Math.min(1, v / n), 0) / a.length * 100); };
  const STEPS = [[10, { dust: 100 }], [25, { dust: 200, books: 10 }], [50, { dust: 300, trophies: 1 }], [75, { dust: 400, sigils: 20 }], [100, { dust: 1000, trophies: 3 }]];
  function notes(b, _e, _b, shut, again) {
    const p = share(); b.append(title('Field notes', p + '% of the island is written down.'), box('px-steps', ...STEPS.map(([at, r]) => { const got = d.notes[at], c = btn(p >= at && !got ? 'pull' : '', got ? '✔' : at + '%', () => { d.notes[at] = 1; reward(r, 'Field notes ' + at + '%'); keep(); again(); }); c.title = words(r); c.disabled = p < at || !!got; return box('px-step', c, el('small', '', words(r))); })));
    b.append(title('Regions'), box('px-grid', ...PLACES.map((id) => box('px-tile', el('strong', '', ZONES[id].name), el('span', '', '💠 ' + places.count(id) + '/10 · 🗿 ' + (d.solved[id] ? 'awake' : 'asleep')), el('span', '', '🪂 ' + (d.trials[id] ? d.trials[id].toFixed(1) + 's' : 'not flown'))))));
    b.append(title('Fish', Object.keys(d.fish).length + ' of ' + Object.keys(FISH).length + '. Some only bite after dark.'), box('px-grid', ...Object.entries(FISH).map(([id, f]) => { const g = d.fish[id]; return box('px-tile' + (g ? '' : ' dim'), el('strong', '', g ? f[0] : '???'), el('span', '', '★'.repeat(f[2]) + (g ? ' · best ' + g[1] + ' cm' : '')), el('span', '', f[1].map((z) => ZONES[z].name.split(' ')[0]).join(', ') + (f[5] === 'any' ? '' : f[5] === 'night' ? ' · night' : ' · day'))); })));
    b.append(title('Creatures', 'What you have beaten, and how.'), box('px-grid', ...Object.entries(ABOUT).map(([k, [n, t]]) => { const v = d.seen[k] || 0; return box('px-tile' + (v ? '' : ' dim'), el('strong', '', v ? n : '???'), el('span', '', v ? t : 'Not met yet.'), v ? el('small', '', 'Beaten ' + v) : null); })));
    b.append(title('Bag', 'Plants grow back every day.'), box('px-chips', ...Object.entries(ITEMS).filter(([k]) => d.items[k] != null).map(([k, i]) => el('span', '', i[1] + ' ' + i[0] + ' ' + have(k))), el('span', '', '🐟 Fish ' + have('fish')))); b.append(btn('q-more', 'Open the kitchen', () => { shut(); open('Kitchen', kitchen); }));
    const coats = box('px-chips'); for (const [k, c] of Object.entries(COATS)) { const ok = x.coat(k), e = btn((d.coat || 'moss') === k ? 'pull' : '', (ok ? '' : '🔒 ') + c[0], () => { d.coat = k; x.recoat(); keep(); again(); }); e.disabled = !ok; e.title = c[4]; coats.append(e); } b.append(title('The Moss Stag', x.canRide() ? 'Press 🦌 to ride. ' + Object.entries(COATS).filter(([k]) => !x.coat(k)).map(([, c]) => c[0] + ': ' + c[4]).join('. ') : 'The stag comes to you after chapter 3 of the story, or at shrine level 1.'), coats);
  }

  /* ---------- voyage log ---------- */
  function week() { const k = weekKey(); if (!d.log || d.log.week !== k) d.log = { week: k, n: {}, paid: {}, claimed: 0, bonus: 0 }; return d.log; }
  const pool = () => { const r = seeded('week' + weekKey()), l = LOG.slice(); return l.sort(() => r() - .5).slice(0, 8); };
  const points = () => { const w = week(); return pool().reduce((s, [k, , n, p]) => s + (w.n[k] >= n ? p : 0), 0) + w.bonus; };
  const scaled = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Math.round(v * CONF.logPay)])); const PER = 14, level = () => Math.min(LEVELS.length, Math.floor(points() / PER)), waiting = () => Math.max(0, level() - week().claimed);
  function voyage(b, _e, _b, shut, again) {
    const w = week(), p = points(), lv = level(); b.append(title('Voyage log', 'Free for everyone. A new list every Monday; this one ends in ' + left() + '.'), box('px-steps', ...LEVELS.map((r, i) => { const got = w.claimed > i, c = btn(lv > i && !got ? 'pull' : '', got ? '✔' : String(i + 1), () => { while (w.claimed <= i) { reward(scaled(LEVELS[w.claimed]), 'Voyage level ' + (w.claimed + 1)); w.claimed++; } keep(); again(); }); c.disabled = lv <= i || got; return box('px-step', c, el('small', '', words(scaled(r)))); })), bar(p, PER * LEVELS.length));
    for (const [k, t, n, pts] of pool()) { const v = Math.min(n, w.n[k] || 0); b.append(box('px-line' + (v >= n ? ' done' : ''), el('i', 'px-ico', v >= n ? '✔' : '○'), box('px-text', el('strong', '', t), bar(v, n)), box('px-acts', el('b', '', v + '/' + n), el('small', '', pts + ' points')))); }
    const f = box('px-grid'); for (const [id, s] of Object.entries(FESTIVALS)) { const c = btn('pull', x.fest.on() ? 'A story is running' : x.fest.done(id) ? 'Play again' : 'Begin', () => { shut(); x.fest.start(id); }); c.disabled = x.fest.on(); f.append(box('px-tile', el('strong', '', s.icon + ' ' + s.name), el('span', '', s.of + (inSeason(id) ? ' · it is that time of year!' : '')), el('span', '', s.text), c)); } b.append(title('Festival stories', 'Play them on any day. Wear the matching clothes for a present.'), f);
    const list = el('ol', 'px-board'), note = el('p', 'px-note', 'Loading…'); b.append(title('This week\'s best', 'Your score counts when you choose “Finish & save score” from the ⋯ button.'), note, list); board().then((r) => { note.textContent = r.length ? '' : 'Nobody has saved a score this week. The top spot is free.'; r.forEach((o) => list.append(box('px-rank', el('span', '', o.name), el('b', '', o.score.toLocaleString('en-IN'))))); }).catch(() => { note.textContent = 'The board cannot be reached right now.'; });
    invite(b, again);
  }
  let cache = null, at = 0; function board() { const c = window.MARKETERR_SUPABASE; if (!c) return Promise.reject(new Error('off')); if (cache && Date.now() - at < 6e4) return Promise.resolve(cache); return fetch(c.url + '/rest/v1/game_scores?select=name,score&game=eq.aikos-quest&created_at=gte.' + monday().toISOString() + '&order=score.desc,created_at.asc&limit=10', { headers: { apikey: c.anonKey } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((r) => { at = Date.now(); return (cache = r); }); }

  /* ---------- friend codes ---------- */
  const WHY = { signin: 'Make a free account first, so the present knows where to go.', none: 'That code does not exist.', self: 'That is your own code.', used: 'You have already used a friend code.', old: 'Friend codes are for new players: an account younger than 14 days.', play: 'Play a little first: the present comes after chapter 1. Then try again.', full: 'That friend has invited as many people as the game can thank.', slow: 'Too many tries. Wait a few minutes.' };
  /* the section appears only once supabase/friend-codes.sql has been run */
  let ready = false, asked = null;
  function invite(b, again) {
    if (!ready) { asked = asked || rpc('my_invite', {}).then(() => { ready = true; }, (e) => { ready = !/404|PGRST202/.test(String(e && e.message) + (e && e.code)); }); asked.then(() => { if (ready && b.isConnected) invite(b, again); }); return; }
    const area = box('px-invite', el('p', 'px-note', 'Loading…')); b.append(title('Play with friends', 'Send your code. When a new player uses it and finishes chapter 1, both of you get ✦ 300.'), area);
    const field = () => { const i = el('input', 'q-code'), m = el('p', 'px-note', ''); i.maxLength = 8; i.placeholder = 'Friend code'; i.setAttribute('aria-label', 'Friend code'); try { i.value = localStorage.getItem('mk:friend') || ''; } catch (e) { /* private mode */ } i.onkeydown = i.onkeyup = (e) => e.stopPropagation(); m.setAttribute('role', 'status'); return box('px-code', i, btn('pull', 'Use code', () => { m.textContent = 'Checking…'; useCode(i.value).then((r) => { m.textContent = r.ok ? 'Done! ✦ 300 is waiting in Rewards, Mailbox. Your friend gets the same.' : WHY[r.why] || 'That did not work.'; }); }), m); };
    if (!x.signedIn()) { area.replaceChildren(el('p', 'px-note', 'You need a free account for this. It also keeps your progress safe.'), btn('pull', 'Make an account', () => x.account())); return; }
    rpc('my_invite', {}).then((r) => { const link = location.origin + '/aiko?friend=' + r.code, text = 'Come and play Aiko\'s Quest with me. My friend code is ' + r.code + ': ' + link; area.replaceChildren(box('px-codebox', el('b', '', r.code), el('span', '', r.count + ' friend' + (r.count === 1 ? '' : 's') + ' joined')), box('px-row', btn('pull', 'Share', () => { if (navigator.share) navigator.share({ title: 'Aiko\'s Quest', text }).catch(() => {}); else window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener'); }), btn('', 'Copy link', (e) => { navigator.clipboard.writeText(link).then(() => { e.target.textContent = 'Copied'; }).catch(() => say(link, 8)); })), r.used ? el('p', 'px-note', 'You joined with a friend\'s code. Thank you!') : field()); }).catch(() => { area.replaceChildren(el('p', 'px-note', 'Friend codes cannot be reached right now.')); });
  }
  const useCode = (v) => { const c = String(v || '').trim().toUpperCase(); if (!/^[A-Z0-9]{6,8}$/.test(c)) return Promise.resolve({ ok: false, why: 'none' }); return rpc('use_invite', { p_code: c }).then((r) => { if (r && r.ok) { try { localStorage.removeItem('mk:friend'); } catch (e) { /* private mode */ } if (party().mail) party().mail.load(true); } return r || { ok: false }; }).catch(() => ({ ok: false, why: 'net' })); };

  /* ---------- theatre: every chapter already played can be watched again ---------- */
  let book = null; const loadBook = () => (book ? Promise.resolve(book) : fetch('/games/story.json?v=' + BOOK).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((r) => (book = r)));
  function theatre(b, shut) {
    const list = box('px-chips px-scenes'), note = el('p', 'px-note', 'Loading…'); b.append(title('Watch again', 'Every chapter you have finished, told once more.'), note, list);
    loadBook().then((r) => { note.textContent = save.quest ? '' : 'Finish the first chapter and it will appear here.'; r.chapters.forEach((c, i) => { if (i >= save.quest || !c.lines.length) return; list.append(btn('', (i + 1) + ' · ' + c.title, () => { if (story.busy()) return; shut(); const lines = c.lines.filter((l) => l[2] !== (AGE.minor ? 1 : 2)).map((l) => [l[0], l[1]]); setTimeout(() => { story.banner('Chapter ' + (i + 1), c.title); story.play(lines, { scene: true, done: () => {} }); }, 200); })); }); }).catch(() => { note.textContent = 'The scenes could not be loaded. Check your connection.'; });
  }
  return { card: open, again: () => { if (paint) paint(); }, open: (n) => open(...{ kitchen: ['Cooking pot', kitchen], shrine: ['Skylight shrine', shrine], trader: ['Tobin the trader', trader] }[n]), close, isOpen: () => !card.hidden, notes, voyage, theatre, useCode, week, waiting, share, notesWaiting: () => STEPS.filter(([at]) => share() >= at && !d.notes[at]).length };
}
