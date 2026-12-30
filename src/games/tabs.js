/* The menu pages: party, characters, wishes, weapons, map, challenges and bag. Each builder fills the page body; the rules of the
   game (costs, odds, saves) stay in party.js and grow.js and are reached through c. */
import { art, full, face, img, icon } from './art.js';
import { FLOORS } from './abyss.js';
import { event, left as timeLeft, words as eventWords } from './events.js';
import { boardPanel, clockText, DAILY, ARENA } from './plus/board.js';

/* weeks start on Monday, like the board */
const weekNo = () => Math.floor((Date.now() + 198e5 - 4 * 864e5) / 6048e5);
export function createTabs(c) {
  const { d, save, el, btn, person, ROSTER, AIKO, EL, BURSTS, PASSIVE, WEAPONS, G, CONF, P } = c;
  const ROLE = { hit: 'Damage', heal: 'Healer', shield: 'Shield', buff: 'Support', freeze: 'Control', turret: 'Summoner' }, KIND = { sword: 'Sword', claymore: 'Greatsword', spear: 'Spear', bow: 'Bow', catalyst: 'Tome' };
  const sheet = (id) => (id === 'aiko' ? AIKO : ROSTER[id]), owned = () => ['aiko', ...Object.keys(d.roster).filter((i) => ROSTER[i])], stars = (n) => '★'.repeat(n), pct = (v) => '+' + Math.round(v * 100) + '%';
  const box = (cls, ...kids) => { const e = el('div', cls); e.append(...kids.filter((k) => k != null && k !== false)); return e; };
  const tint = (e, id) => { e.style.setProperty('--el', EL[sheet(id).elem].c); return e; };
  const head = (t, sub) => box('q-head', el('h4', '', t), sub && el('p', '', sub));
  const chip = (id, on, fn, extra) => { const s = sheet(id), b = btn('q-chip r' + s.rare + (on ? ' on' : ''), '', fn); b.title = s.name; b.setAttribute('aria-label', s.name); b.append(face(id), el('i', 'q-el', EL[s.elem].i), el('span', '', extra || 'Lv ' + G.level(d, id))); return tint(b, id); };
  const armTile = (id, on, fn) => { const w = WEAPONS[id], b = btn('q-tile r' + w.rare + (on ? ' on' : ''), '', fn); b.setAttribute('aria-label', w.name); b.append(img(art('arm-' + id), 'q-arm'), el('span', '', stars(w.rare))); const o = c.holder(id); if (o) b.append(face(o, 'q-face q-mini')); return b; };
  let slot = null, pick = 'aiko', page = 'stats', arm = null, banner = 'people', gear = null, filter = '', order = 'best', piece = null, sure = 0;
  const eventCard = () => { const e = event(); return e.end ? box('q-event', el('strong', '', '🎉 ' + e.name), el('span', '', eventWords(e) + ' · ends in ' + timeLeft(e.end - Date.now()))) : null; };

  /* ---------- party ---------- */
  function team(body) {
    const s = c.synergies(), row = box('q-party');
    [0, 1, 2, 3].forEach((i) => { const id = i === 0 ? 'aiko' : d.team[i - 1], who = id && sheet(id), e = el('div', 'q-slot' + (who ? ' r' + who.rare : ' empty') + (slot === i ? ' on' : ''));
      if (!who) { e.append(el('b', 'q-plus', '+'), el('span', '', 'Choose a friend below')); return row.append(e); }
      tint(e, id); e.append(img(full(id), 'q-full', who.name), el('i', 'q-key', String(i + 1)), box('q-plate', el('strong', '', EL[who.elem].i + ' ' + who.name), el('small', '', stars(who.rare)), el('span', '', 'Lv ' + G.level(d, id) + ' · ' + (ROLE[who.role] || 'Damage')), box('q-acts', btn('', 'Details', () => { pick = id; page = 'stats'; c.show('grow'); }), i > 0 && btn('', 'Remove', () => { d.team = d.team.filter((o) => o !== id); c.refresh(); c.show('team'); }))));
      row.append(e); });
    body.append(row, box('q-syn', ...(s.length ? s.map((k) => { const t = el('span', 'q-tag'); t.append(el('b', '', k.name), document.createTextNode(' ' + k.text)); return t; }) : [el('span', 'q-tag', 'Match two elements, or pair a healer with a shield, for team bonuses')])));
    const strip = box('q-strip'); for (const id of owned().slice(1)) { const on = d.team.includes(id); strip.append(chip(id, on, () => { if (on) d.team = d.team.filter((o) => o !== id); else { if (d.team.length >= 3) d.team.shift(); d.team.push(id); } c.refresh(); c.show('team'); })); }
    body.append(head('Your friends', 'Tap to add or remove. In a fight, switch with keys 1 to 4.'), strip, btn('q-more', 'Meet more friends in Wishes', () => c.show('wish')));
    /* three saved teams */
    const sets = d.teams || (d.teams = [null, null, null]), same = (t) => t && t.join() === d.team.join();
    body.append(head('Saved teams', 'Keep three line-ups and switch with one tap.'), box('q-teams', ...[0, 1, 2].map((i) => { const t = (sets[i] || []).filter((id) => ROSTER[id] && d.roster[id]), e = box('q-card q-team' + (same(sets[i]) ? ' on' : ''), box('q-teamfaces', ...(t.length ? t.map((id) => face(id)) : [el('span', 'fine', 'Empty')])));
      const use = btn(same(sets[i]) ? '' : 'pull', same(sets[i]) ? 'In use' : 'Use', () => { d.team = t.slice(0, 3); c.refresh(); c.keep(); c.show('team'); }), put = btn('', 'Save here', () => { sets[i] = d.team.slice(); c.keep(); c.say('Team ' + (i + 1) + ' saved.', 1.5); c.show('team'); }); use.disabled = !t.length || same(sets[i]); put.disabled = !d.team.length; e.append(box('q-acts', use, put)); return e; })));
  }

  /* ---------- characters ---------- */
  function grow(body) {
    const ids = owned(); if (!ids.includes(pick)) pick = 'aiko';
    const s = sheet(pick), st = c.bonus(pick), again = () => { c.refresh(); c.keep(); c.show('grow'); }, wrap = tint(box('q-grow'), pick), list = box('q-list'), info = box('q-info');
    for (const id of ids) list.append(chip(id, id === pick, () => { pick = id; gear = null; c.show('grow'); }));
    const stage = box('q-stage', el('i', 'q-emblem', EL[s.elem].i), img(full(pick), 'q-full', s.name));
    const tabs = box('q-sub'); for (const [k, n] of [['stats', 'Attributes'], ['arm', 'Weapon'], ['talent', 'Talents'], ['stars', 'Stars'], ['gear', 'Artifacts']]) tabs.append(btn(page === k ? 'on' : '', n, () => { page = k; gear = null; c.show('grow'); }));
    info.append(box('q-name', el('h3', '', s.name), el('small', '', stars(s.rare)), el('span', 'q-tag', EL[s.elem].i + ' ' + EL[s.elem].n), el('span', 'q-tag', ROLE[s.role] || 'Damage')), tabs);
    const line = (k, v) => box('q-line', el('span', '', k), el('b', '', v));
    if (page === 'stats') {
      const cost = G.levelCost(d, pick), up = btn('pull', 'Level up · ' + cost + ' 📘', () => { G.levelUp(d, pick); again(); }); up.disabled = d.books < cost || G.level(d, pick) >= CONF.maxLevel;
      info.append(line('Level', G.level(d, pick) + ' / ' + CONF.maxLevel), line('Attack', pct(st.atk)), line('Max HP', pct(st.hp)), line('Crit chance', Math.round(st.crit * 100) + '%'), line('Crit damage', pct(st.critd)), line('Skill damage', pct(st.skill)), line('Burst damage', pct(st.burst)), st.sets.length ? line('Set bonus', st.sets.join(', ')) : '', el('p', 'fine', s.skill), pick !== 'aiko' ? el('p', 'fine', 'Passive · ' + PASSIVE[s.role][0] + ': ' + PASSIVE[s.role][1]) : '',
        box('w3-row', up, btn('', 'Level ×10', () => { for (let i = 0; i < 10 && G.levelUp(d, pick); i++); again(); })), el('p', 'fine', 'You have ' + d.books + ' books.'));
      const at = (d.asc || {})[pick] || 0, price = G.ASCEND[at], rise = btn('pull', at >= 5 ? 'Fully ascended' : 'Ascend · 🏵️ ' + price, () => { if (at >= 5 || d.trophies < price) return; d.trophies -= price; d.asc[pick] = at + 1; c.say(s.name + ' ascended! +10% attack, +8% HP', 3); again(); }); rise.disabled = at >= 5 || d.trophies < price; info.append(box('q-row', box('', el('strong', '', 'Ascension'), el('small', '', '◆'.repeat(at) + '◇'.repeat(5 - at)), el('span', '', 'World bosses drop trophies. Each step: +10% attack, +8% HP.')), rise));
    }
    if (page === 'arm') { const id = c.weaponId(pick), w = WEAPONS[id]; info.append(box('q-armcard r' + w.rare, img(art('arm-' + id), 'q-arm', w.name), box('', el('strong', '', w.name), el('small', '', stars(w.rare)), el('span', '', KIND[w.kind] + ' · ' + pct(w.atk) + ' attack'))), el('p', '', w.text), btn('pull', 'Change weapon', () => { arm = id; c.show('arms'); })); }
    if (page === 'talent') for (const [k, n] of [['attack', 'Normal attack'], ['skill', s.skill.split(':')[0]], ['burst', pick === 'aiko' ? 'Burst' : BURSTS[s.elem]]]) { const t = G.talent(d, pick, k), cost = G.talentCost(d, pick, k), b = btn('', t >= 10 ? 'Max' : 'Train · ' + cost + ' 🔖', () => { G.talentUp(d, pick, k); again(); }); b.disabled = t >= 10 || d.sigils < cost; info.append(box('q-row', box('', el('strong', '', n), el('small', '', 'Level ' + t + '/10'), box('q-meter', (() => { const i = el('i'); i.style.width = t * 10 + '%'; return i; })())), b)); }
    if (page === 'talent') info.append(el('p', 'fine', 'Each level adds 9%. You have ' + d.sigils + ' sigils.'));
    if (page === 'stars') { const lit = c.starsOf(pick), sky = box('q-sky'); G.STARS.forEach(([n, t], i) => sky.append(box('q-star' + (i < lit ? ' lit' : ''), el('b', '', i < lit ? '★' : '☆'), box('', el('strong', '', n), el('span', '', t))))); info.append(sky, el('p', 'fine', pick === 'aiko' ? 'Aiko lights a star every four chapters.' : 'Meet ' + s.name + ' again in a wish to light the next star.')); }
    if (page === 'gear') gearPage(info, again);
    if (page === 'gear' && gear != null) wrap.classList.add('picking');
    wrap.append(list, stage, info); body.append(wrap);
  }

  /* ---------- artifacts ---------- */
  const subs = (a) => Object.entries(a.subs).map(([k, v]) => G.STATS[k][0] + ' ' + pct(v)).join(', '), byId = (id) => d.arts.find((v) => v.id === id);
  const lockBtn = (a, again) => { const b = btn(a.lock ? 'on q-lock' : 'q-lock', a.lock ? '🔒' : '🔓', () => { if (a.lock) delete a.lock; else a.lock = 1; again(); }); b.setAttribute('aria-label', a.lock ? 'Unlock this piece' : 'Lock this piece so it is never recycled'); b.setAttribute('aria-pressed', String(!!a.lock)); b.title = a.lock ? 'Locked: never recycled' : 'Not locked'; return b; };
  const wear = (a, id) => { for (const o in d.equip) if (d.equip[o][a.slot] === a.id) delete d.equip[o][a.slot]; (d.equip[id] = d.equip[id] || {})[a.slot] = a.id; };
  const levelBtns = (a, again) => { const max = G.topLevel(a), one = btn('', '+1 · ' + G.upgradeCost(a) + ' 💠', () => { G.upgradeArtifact(d, a); again(); }), next = Math.min(max, (Math.floor(a.lv / 4) + 1) * 4), more = btn('', 'To +' + next, () => { G.upgradeTo(d, a, next); again(); }); one.disabled = more.disabled = a.lv >= max || d.essence < G.upgradeCost(a); return a.lv >= max ? [el('span', 'q-tag', 'Max level')] : [one, more]; };
  function gearPage(info, again) {
    const eq = d.equip[pick] || {}, base = c.bare(pick), role = c.roleOf(pick), worn = Object.values(eq).map(byId).filter(Boolean), now = G.rateGear(base, worn, role);
    if (gear == null) {
      info.append(box('w3-row', btn('pull', 'Equip best', () => { G.autoEquip(d, pick, role, base); c.say('Best pieces for a ' + (ROLE[role] || 'damage').toLowerCase() + ' role, sets included.', 2.5); again(); }), worn.length ? btn('', 'Take all off', () => { d.equip[pick] = {}; again(); }) : null, el('span', 'q-tag', '💠 ' + d.essence + ' essence')));
      G.SLOTS.forEach((n, i) => { const a = byId(eq[i]), open = () => { gear = i; filter = ''; c.show('grow'); }; if (!a) return info.append(box('q-row empty', box('q-gem', el('span', '', c.SLOT_ICON[i])), box('', el('strong', '', n), el('span', '', d.arts.some((v) => v.slot === i) ? 'Nothing worn here yet' : 'Empty. Domains drop artifacts.')), d.arts.some((v) => v.slot === i) ? btn('pull', 'Choose', open) : null));
        info.append(box('q-row', box('q-gem r' + a.rare, el('span', '', c.SLOT_ICON[i])), box('', el('strong', '', G.SETS[a.set].name + ' ' + n + ' +' + a.lv), el('small', '', stars(a.rare)), el('span', '', G.STATS[a.main][0] + ' ' + pct(G.mainValue(a))), el('span', 'fine', subs(a))), box('q-acts', ...levelBtns(a, again), btn('', 'Change', open), lockBtn(a, again)))); });
      return;
    }
    /* every piece for one place, best first, with how much stronger or weaker it would make this character */
    const n = G.SLOTS[gear], others = worn.filter((a) => a.slot !== gear), all = d.arts.filter((a) => a.slot === gear), change = (a) => G.rateGear(base, others.concat(a), role) / now - 1, list = all.filter((a) => !filter || a.set === filter || a.main === filter).map((a) => [a, change(a)]);
    list.sort((x, y) => (order === 'best' ? y[1] - x[1] : order === 'level' ? y[0].lv - x[0].lv : y[0].rare - x[0].rare) || y[1] - x[1]);
    const kinds = Array.from(new Set(all.map((a) => a.set))).map((k) => [k, G.SETS[k].name.split(' ')[0]]).concat(Array.from(new Set(all.map((a) => a.main))).map((k) => [k, G.STATS[k][0]])), sort = el('select', 'q-sort');
    for (const [v, t] of [['best', 'Best for ' + sheet(pick).name], ['level', 'Highest level'], ['rare', 'Most stars']]) { const o = el('option', '', t); o.value = v; sort.append(o); } sort.value = order; sort.setAttribute('aria-label', 'Sort'); sort.onchange = () => { order = sort.value; c.show('grow'); };
    info.append(box('w3-row', btn('', '← Back', () => { gear = null; c.show('grow'); }), el('strong', '', c.SLOT_ICON[gear] + ' ' + n + ' · ' + all.length), sort), box('q-filter', ...[['', 'All']].concat(kinds).map(([k, t]) => btn(filter === k ? 'on' : '', t, () => { filter = k; c.show('grow'); }))));
    for (const [a, diff] of list.slice(0, 60)) { const o = G.wornBy(d, a), mine = o === pick, p = Math.round(diff * 1000) / 10, use = btn(mine ? '' : 'pull', mine ? 'Take off' : 'Wear', () => { if (mine) delete d.equip[pick][gear]; else wear(a, pick); again(); });
      info.append(box('q-row', box('q-gem r' + a.rare, el('span', '', c.SLOT_ICON[gear]), o ? face(o, 'q-face q-mini') : null), box('', el('strong', '', G.SETS[a.set].name + ' +' + a.lv), el('span', '', G.STATS[a.main][0] + ' ' + pct(G.mainValue(a)) + (o && !mine ? ' · worn by ' + sheet(o).name : '')), el('span', 'fine', subs(a)), mine ? el('em', 'q-same', 'Worn now') : el('em', p > 0 ? 'q-up' : p < 0 ? 'q-down' : 'q-same', (p > 0 ? '▲ ' : p < 0 ? '▼ ' : '') + Math.abs(p) + '%')), box('q-acts', use, lockBtn(a, again)))); }
    if (!list.length) info.append(el('p', '', 'No pieces match.'));
  }

  /* ---------- wishes ---------- */
  function wish(body, results) {
    if (results) { const grid = box('q-got'); results.forEach((w, i) => { const id = w.id || w.arm, e = el('div', 'q-prize r' + w.rare); e.style.animationDelay = i * .08 + 's'; if (w.id) tint(e, w.id).append(img(full(w.id), 'q-full'), box('q-plate', el('strong', '', ROSTER[w.id].name), el('small', '', stars(w.rare)), w.fresh && el('em', '', 'NEW'))); else if (w.arm) e.append(img(art('arm-' + id), 'q-arm'), box('q-plate', el('strong', '', WEAPONS[id].name), el('small', '', stars(w.rare)))); else e.append(el('b', 'q-plus', '✦'), box('q-plate', el('strong', '', 'Shard'), el('small', '', '★★★'), el('span', '', '+20 Stardust'))); grid.append(e); }); body.append(grid, box('w3-row q-center', btn('pull', 'Back to wishes', () => c.show('wish')))); return; }
    const f = c.featured(), s = ROSTER[f], B = CONF.banner || {}, people = banner === 'people', card = el('div', 'q-banner');
    const side = box('q-side', ...[['people', face(f), 'Characters'], ['arms', img(art('arm-dawn'), 'q-arm'), 'Weapons']].map(([k, pic, n]) => { const b = btn(banner === k ? 'on' : '', '', () => { banner = k; c.show('wish'); }); b.append(pic, el('span', '', n)); return b; }));
    const text = box('q-btext');
    if (people) {
      tint(card, f); card.append(el('i', 'q-emblem', EL[s.elem].i), img(full(B.art && ROSTER[B.art] ? B.art : f), 'q-full', s.name));
      text.append(el('span', 'q-tag', 'Character wish · changes every week'), el('h3', '', B.title || 'Song of ' + s.name.replace('Captain ', '')), box('q-name', el('strong', '', s.name), el('small', '', stars(5)), el('span', 'q-tag', EL[s.elem].i + ' ' + EL[s.elem].n)), el('p', '', B.text || s.skill), box('q-faces', ...c.four().map((id) => { const x = face(id); x.title = ROSTER[id].name; return x; })), el('span', 'fine', '★4 friends you can also meet'));
      text.append(box('q-pity', box('', el('b', '', String(Math.max(1, CONF.pity5 - (d.pity5 || 0)))), el('span', '', 'wishes until a sure ★5')), box('', el('b', '', String(Math.max(1, CONF.pity4 - (d.pity4 || 0)))), el('span', '', 'until ★4 or better'))), el('p', 'fine', (d.guar ? 'Your next ★5 is ' + s.name + '. ' : 'A ★5 has a 50% chance to be ' + s.name + '. ') + 'Base odds: ★5 ' + CONF.rate5 + '%, rising from wish ' + CONF.soft + '; ★4 ' + CONF.rate4 + '%.'));
    } else {
      const five = Object.keys(WEAPONS).filter((k) => WEAPONS[k].rare === 5); card.append(box('q-arms', ...five.map((k) => img(art('arm-' + k), 'q-arm', WEAPONS[k].name))));
      text.append(el('span', 'q-tag', 'Weapon wish'), el('h3', '', 'Forged in Starlight'), el('p', '', five.map((k) => WEAPONS[k].name).join(' · ')), box('q-pity', box('', el('b', '', String(Math.max(1, CONF.wpity5 - (d.wpity || 0)))), el('span', '', 'wishes until a sure ★5 weapon'))), el('p', 'fine', 'Base odds: ★5 ' + CONF.wrate5 + '%, ★4 ' + CONF.wrate4 + '%.'));
    }
    const roll = (n) => { const b = btn('pull', '', () => { if (d.dust < n * CONF.cost) return; c.show('wish', people ? c.pullPeople(n) : c.pullArms(n)); }); b.append(el('strong', '', 'Wish ×' + n), el('span', '', '✦ ' + n * CONF.cost)); b.disabled = d.dust < n * CONF.cost; return b; };
    text.append(box('q-rolls', roll(1), roll(10)), el('p', 'fine', 'Stardust comes only from playing. Nothing here costs real money.')); card.append(text); body.append(box('q-wish', side, card));
  }

  /* ---------- weapons ---------- */
  function arms(body) {
    const ids = Object.keys(d.weapons).filter((k) => WEAPONS[k]).sort((a, b) => WEAPONS[b].rare - WEAPONS[a].rare || WEAPONS[b].atk - WEAPONS[a].atk); if (!ids.includes(arm)) arm = ids[0];
    const w = WEAPONS[arm], grid = box('q-tiles', ...ids.map((id) => armTile(id, id === arm, () => { arm = id; c.show('arms'); }))), hold = c.holder(arm), give = (who) => { for (const o in d.wield) if (d.wield[o] === arm) delete d.wield[o]; if (hold !== who) d.wield[who] = arm; else if (who === 'aiko') d.wield.aiko = 'starter'; c.refresh(); c.keep(); c.show('arms'); };
    const info = box('q-info', box('q-armbig r' + w.rare, img(art('arm-' + arm), 'q-arm', w.name)), box('q-name', el('h3', '', w.name), el('small', '', stars(w.rare)), el('span', 'q-tag', KIND[w.kind]), el('span', 'q-tag', 'Rank ' + d.weapons[arm])), el('p', '', w.text), box('q-line', el('span', '', 'Attack'), el('b', '', pct(w.atk + (d.weapons[arm] - 1) * .03))), box('q-line', el('span', '', 'Held by'), el('b', '', hold ? sheet(hold).name : 'Nobody')), head('Who should carry it?'), box('q-strip', ...owned().map((id) => chip(id, id === hold, () => give(id), sheet(id).name.split(' ').pop()))));
    body.append(box('q-armory', box('', head('Weapons', ids.length + ' of ' + Object.keys(WEAPONS).length + ' found'), grid, btn('q-more', 'Wish for weapons', () => { banner = 'arms'; c.show('wish'); })), info));
  }

  /* ---------- world map ---------- */
  function map(body) {
    const R = c.realm(), s = R.status(), folk = c.folk(), here = folk ? folk.list() : [];
    if (here.length) body.append(head('People here', 'Tap a face to go straight to them.'), box('q-strip', ...here.map((f) => { const b = btn('q-chip', '', () => { c.close(); folk.go(f.id); }); b.append(face(f.id), el('span', '', f.name)); return b; })));
    const grid = box('q-places'); for (const [id, z] of Object.entries(c.zones)) { const now = R.zone() === id, e = box('q-place' + (now ? ' on' : ''), img(id === 'house' ? art('bg-home') : art('thumb-' + id), 'q-pic', z.name), box('q-plate', el('strong', '', '📍 ' + z.name), el('span', '', z.text), el('small', '', z.boss ? (s.beat[id] ? '✔ Boss defeated today' : '⚔ ' + z.boss[0] + ' is waiting') : 'Safe haven'), btn(now ? 'on' : 'pull', now ? 'You are here' : 'Travel', () => { if (now || c.busy()) return; c.close(); R.travel(id); }))); grid.append(e); }
    body.append(head('Places'), grid, head('Daily commissions', '+100 ✦ each, +200 for all three. New ones in ' + s.reset + '.'), box('q-card', ...s.tasks.map(([t, n, of, done]) => box('q-line', el('span', '', (done ? '✅ ' : '▫️ ') + t), el('b', '', n + '/' + of)))));
  }

  /* ---------- challenges ---------- */
  function end(body, focus) {
    const a = c.abyss(), total = Object.values(a.stars).reduce((n, v) => n + v, 0), M = c.MODES, q = save.quest || 0;
    const floors = box('w3-floors'); FLOORS.forEach((f, i) => { const n = i + 1, ok = n <= a.best + 1, got = a.stars[n] || 0, last = f.rooms[2][0], b = btn('w3-floor' + (n === a.best + 1 ? ' next' : ''), '', () => c.enter('abyss', { floor: n })); b.disabled = !ok; b.append(el('strong', '', (ok ? '' : '🔒 ') + n + '. ' + f.name), el('small', '', stars(got) + '☆'.repeat(3 - got)), el('span', '', f.text + (last === '!' ? ' · Boss' : last === '@' ? ' · Duel' : ''))); floors.append(b); });
    const ev = eventCard(); if (ev) body.append(ev);
    body.append(head('🌀 ' + M.abyss.name + '  ★ ' + total + '/' + FLOORS.length * 3, M.abyss.text), floors);
    const big = (id, pic, note) => { const m = M[id], ok = q >= m.need, b = btn(ok ? 'pull' : '', ok ? 'Enter' : 'Opens at chapter ' + (m.need + 1), () => c.enter(id)); b.disabled = !ok; return box('q-place', img(pic, 'q-pic', m.name), box('q-plate', el('strong', '', m.name), el('span', '', m.text), el('small', '', note), b)); };
    body.append(head('⚔️ Arena and challenges', 'Your first two party members fight beside you.'), box('q-places', big('arena', art('place-arena'), 'Best round ' + (d.arena || 0)), big('rush', art('boss-king'), 'Weekly reward ✦' + CONF.rushReward), big('raid', art('place-raid'), 'Best floor ' + (d.floor || 0) + ' · ' + (c.raidLeft() ? c.raidLeft() + ' floors left with full pay today' : 'full pay is back tomorrow, now ' + CONF.raidAfter + '%'))), boardPanel(d.arenaWeek && d.arenaWeek.week === weekNo() ? d.arenaWeek : {}, c.keep, ARENA));
    const day = c.daily(), dg = d.daily && d.daily.day === day.day ? d.daily : {}; body.append(head('📅 Daily Challenge', 'The same fight for everybody, new every midnight (Indian time). Today: ' + day.rule.name + '. ' + day.rule.text), box('q-places', big('daily', art('place-arena'), (dg.best ? 'Your best today ' + clockText(dg.best) : 'Last beast today: ' + day.beast) + (dg.run > 1 ? ' · ' + dg.run + ' days in a row' : '')), boardPanel(dg, c.keep, DAILY)));
    const g = d.gauntlet || {}; body.append(head('🏆 Boss Gauntlet', 'All ' + c.beasts() + ' great beasts in a row, against the clock.'), box('q-places', big('gauntlet', art('boss-queen'), g.best ? 'Your best time ' + clockText(g.best) : 'Not finished yet'), boardPanel(g, c.keep)));
    const R = c.realm(), beat = R.status().beat, bosses = box('q-places'); for (const [id, z] of Object.entries(c.zones)) if (z.boss) { const b = btn(beat[id] ? '' : 'pull', beat[id] ? 'Back tomorrow' : 'Fight', () => { c.close(); R.fight(id); }); b.disabled = !!beat[id]; bosses.append(box('q-place', img(art('boss-' + id), 'q-pic', z.boss[0]), box('q-plate', el('strong', '', z.boss[0]), el('span', '', z.name + ' · ' + z.boss[2] + ' HP'), el('small', '', beat[id] ? 'Defeated today' : 'Reward ✦' + CONF.bossDust), b))); }
    body.append(head('👹 World bosses', 'One in each region. They return every day.'), bosses, head('📖 Domains', 'Clear it, then claim the reward with resin (' + G.resin(d) + '/' + CONF.resinMax + '). Harder tiers add a guardian and pay more.'), box('q-tiers', ...[1, 2, 3, 4].map((t) => { const ok = (save.level || 1) >= c.TIER[t][1], b = btn(d.tier === t ? 'on' : '', ok ? 'Tier ' + 'I II III IV'.split(' ')[t - 1] + (t > 1 ? ' · ×' + CONF['tier' + t] : '') : '🔒 Level ' + c.TIER[t][1], () => { d.tier = t; c.keep(); c.show('end'); }); b.disabled = !ok; return b; })), box('q-places', ...Object.keys(M).filter(c.domain).map((id, i) => big(id, art('thumb-' + ['skyreach', 'cove', 'ember', 'grove', 'sand', 'neon'][i % 6]), 'Costs ' + c.resinCost() + ' resin'))));
    const jump = { arena: 1, daily: 2, gauntlet: 3, boss: 4 }[focus]; if (jump) setTimeout(() => { const h = body.querySelectorAll('.q-head')[jump]; if (h) body.scrollTop = h.offsetTop - body.offsetTop - 6; }, 0);
  }

  /* ---------- bag ---------- */
  function bag(body) {
    const tile = (i, n, v, note) => box('q-item', el('i', '', i), el('b', '', String(v)), el('strong', '', n), el('span', '', note));
    body.append(head('Items'), box('q-items', tile('✦', 'Stardust', d.dust, 'For wishes and gifts'), tile('📘', 'Books', d.books, 'Raise character levels'), tile('🔖', 'Sigils', d.sigils, 'Train talents'), tile('💠', 'Essence', d.essence, 'Upgrade artifacts'), tile('🌙', 'Resin', G.resin(d) + '/' + CONF.resinMax, 'Claim domain rewards'), tile('🏵️', 'Trophies', d.trophies, 'Ascend characters')),
      head('Relics', 'Found in loot chests. Ten of each at most.'), box('q-items', tile('🗡️', 'Blade relics', d.relic.atk + '/10', '+' + d.relic.atk * 5 + '% attack'), tile('❤️', 'Heart relics', d.relic.hp + '/10', '+' + d.relic.hp * 5 + '% max HP'), tile('🛡️', 'Ward relics', d.relic.guard + '/10', d.relic.guard * 3 + '% less damage')));
    /* artifacts: tap one to lock, level or recycle it; or clear out the weak ones in one go */
    const arts = d.arts.slice().sort((a, b) => b.rare - a.rare || b.lv - a.lv), again = () => { c.refresh(); c.keep(); c.show('bag'); }, weak = arts.filter((a) => a.rare === 4 && a.lv === 0 && !a.lock && !G.wornBy(d, a)), sel = piece && byId(piece);
    body.append(head('Artifacts', arts.length + ' of ' + CONF.bagMax + '. When the bag is full, the weakest piece that nobody wears and you have not locked becomes essence.'));
    if (weak.length) { const gain = weak.reduce((t, a) => t + G.scrap(a), 0), b = btn(sure > Date.now() ? 'pull' : '', sure > Date.now() ? 'Tap again to recycle ' + weak.length : 'Recycle ' + weak.length + ' unused ★4 at +0 · 💠 ' + gain, () => { if (sure > Date.now()) { sure = 0; for (const a of weak) G.recycle(d, a); c.say('+' + gain + ' essence', 2); again(); } else { sure = Date.now() + 4000; c.show('bag'); } }); body.append(box('w3-row', b)); }
    if (sel) { const o = G.wornBy(d, sel), bin = btn('', 'Recycle · 💠 ' + G.scrap(sel), () => { const n = G.recycle(d, sel); piece = null; if (n) c.say('+' + n + ' essence', 2); again(); }); bin.disabled = !!sel.lock || !!o;
      body.append(box('q-card', box('q-row', box('q-gem r' + sel.rare, el('span', '', c.SLOT_ICON[sel.slot])), box('', el('strong', '', G.SETS[sel.set].name + ' ' + G.SLOTS[sel.slot] + ' +' + sel.lv), el('small', '', stars(sel.rare)), el('span', '', G.STATS[sel.main][0] + ' ' + pct(G.mainValue(sel)) + (o ? ' · worn by ' + sheet(o).name : '')), el('span', 'fine', subs(sel))), box('q-acts', ...levelBtns(sel, again), lockBtn(sel, again), bin, btn('', 'Close', () => { piece = null; c.show('bag'); }))))); }
    body.append(arts.length ? box('q-items', ...arts.map((a) => { const e = tile(c.SLOT_ICON[a.slot], G.SETS[a.set].name, '+' + a.lv + (a.lock ? ' 🔒' : ''), G.SLOTS[a.slot] + ' · ' + G.STATS[a.main][0] + ' ' + pct(G.mainValue(a))); e.classList.add('r' + a.rare); if (a.id === piece) e.classList.add('on'); e.tabIndex = 0; e.setAttribute('role', 'button'); e.onclick = () => { piece = a.id === piece ? null : a.id; c.show('bag'); }; e.onkeydown = (v) => { if (v.key === 'Enter') e.onclick(); }; return e; })) : el('p', '', 'None yet. Domains drop them.'),
      head('Weapons'), box('q-tiles', ...Object.keys(d.weapons).filter((k) => WEAPONS[k]).map((id) => armTile(id, false, () => { arm = id; c.show('arms'); }))), el('p', 'fine', 'Earn Stardust from chapters (' + CONF.chapterDust + '), loot chests, enemies, bosses, challenges and a daily visit (' + CONF.dailyDust + ').'));
  }
  return { team, grow, wish, arms, map, end, bag, focus: (id) => { pick = id; gear = null; } };
}
