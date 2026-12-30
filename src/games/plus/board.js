/* The weekly boards of the Boss Gauntlet and the Arena, and the daily board of the Daily Challenge. A timed run is saved as 3600 minus its seconds, so that the fastest one has the highest score; the Arena saves the rounds won. */
import { el, btn, box } from './kit.js';
import { rpc } from '../net.js';
export const SLUG = 'aiko-gauntlet';
/* the day changes at midnight, Indian time */
export const DAILY = { slug: 'aiko-daily', since: () => new Date(Math.floor((Date.now() + 198e5) / 864e5) * 864e5 - 198e5), off: 'The daily board is not switched on yet. Your best time today is kept here: ', top: 'Today\'s fastest', none: 'Nobody has finished it today. The top spot is free.' };
const WEEK = { slug: SLUG, since: () => monday(), off: 'The weekly board is not switched on yet. Your best time is kept here: ', top: 'This week\'s fastest', none: 'Nobody has finished the Gauntlet this week. The top spot is free.' };
export const ARENA = { slug: 'aiko-arena', since: () => monday(), show: (n) => 'Round ' + n, read: (s) => s, send: (n) => n, off: 'The Arena board is not switched on yet. Your best this week is kept here: ', top: 'This week\'s highest rounds', none: 'Nobody is on the Arena board this week. The top spot is free.' };
export const clockText = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const monday = () => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return d; }, api = (q) => { const c = window.MARKETERR_SUPABASE; if (!c) return Promise.reject(new Error('off')); return fetch(c.url + '/rest/v1/' + q, { headers: { apikey: c.anonKey } }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }); };
export function boardPanel(g, keep, o = WEEK) {
  const show = o.show || clockText, read = o.read || ((s) => 3600 - s), send = o.send || ((n) => Math.max(1, 3600 - Math.round(n)));
  const wrap = el('div', 'px-boardbox'), list = el('ol', 'px-board'), note = el('p', 'px-note', 'Loading…'); wrap.append(note, list);
  const load = () => Promise.all([api('games?select=slug&slug=eq.' + o.slug), api('game_scores?select=name,score&game=eq.' + o.slug + '&created_at=gte.' + o.since().toISOString() + '&order=score.desc,created_at.asc&limit=10')]).then(([on, r]) => {
    list.replaceChildren(...r.map((q) => box('px-rank', el('span', '', q.name), el('b', '', show(read(q.score)))))); if (!on.length) { note.textContent = o.off + (g.best ? show(g.best) : 'none so far') + '.'; return; } note.textContent = r.length ? o.top : o.none;
    if (g.last && !g.sent) { const i = el('input', 'q-code px-name'), m = el('span', 'px-note', ''); try { i.value = localStorage.getItem('mk:player') || ''; } catch (e) { /* private mode */ } i.maxLength = 16; i.placeholder = 'Your nickname'; i.setAttribute('aria-label', 'Your nickname'); i.onkeydown = i.onkeyup = (e) => e.stopPropagation(); m.setAttribute('role', 'status'); wrap.append(box('px-row', i, btn('pull', 'Put ' + show(g.last) + ' on the board', (e) => { const n = i.value.trim(); if (!/^[A-Za-z0-9 _.-]{2,16}$/.test(n)) { m.textContent = 'Use 2 to 16 letters and numbers.'; return; } e.target.disabled = true; rpc('submit_score', { p_game: o.slug, p_name: n, p_score: send(g.last) }).then((ok) => { if (!ok) throw new Error('no'); g.sent = 1; try { localStorage.setItem('mk:player', n); } catch (x) { /* private mode */ } keep(); wrap.replaceChildren(note, list); load(); }).catch(() => { e.target.disabled = false; m.textContent = 'That did not work. Try another nickname.'; }); }), m)); }
  }).catch(() => { note.textContent = 'The board cannot be reached right now.'; });
  load(); return wrap;
}
