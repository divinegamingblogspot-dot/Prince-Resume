/* Keeping progress safe: a second copy of the save, moments to go back to, and what to do after the game was closed by force.
   The save itself stays where it always was (localStorage, mk:w3:quest, also read by games/cloud.js). Earlier moments live in the browser's database. */
import { el, btn, box } from './plus/kit.js';

const KEY = 'mk:w3:quest', LAST = 'mk:w3:quest:last', ALIVE = 'mk:w3:alive', DB = 'mk-aiko', MAX = 16;
const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }, parse = (s) => { try { return JSON.parse(s); } catch (e) { return undefined; } };
/* a save that makes sense: an object whose main numbers are numbers */
export const sound = (o) => !!o && typeof o === 'object' && !Array.isArray(o) && ['quest', 'level', 'n'].every((k) => o[k] == null || Number.isFinite(o[k]) && o[k] >= 0) && (o.chests == null || Array.isArray(o.chests));

/* read before anything else. note: 'restored' when the second copy had to be used */
export function readSave() {
  const raw = get(KEY), now = raw ? parse(raw) : null; if (raw == null) return { save: null, note: '' }; if (sound(now)) return { save: now, note: '' };
  const last = parse(get(LAST) || ''); put(KEY + ':broken', raw.slice(0, 400000)); if (sound(last)) { put(KEY, JSON.stringify(last)); return { save: last, note: 'restored' }; }
  /* mend what can be mended: the numbers that are wrong start again, the rest stays */
  if (now && typeof now === 'object' && !Array.isArray(now)) { for (const k of ['quest', 'level', 'n']) if (now[k] != null && !(Number.isFinite(now[k]) && now[k] >= 0)) now[k] = k === 'level' ? 1 : 0; if (now.chests != null && !Array.isArray(now.chests)) now.chests = []; return { save: now, note: 'mended' }; } return { save: null, note: 'lost' };
}

/* Was the game closed by force last time (the tab crashed or ran out of memory)? Closing, reloading or switching away does not count. */
export function watchdog() {
  const was = parse(get(ALIVE) || '') || {}, fell = !!was.open && !was.away && Date.now() - was.t < 6 * 36e5, n = fell ? (was.n || 0) + 1 : 0, me = { open: true, away: false, t: Date.now(), n }; const write = () => put(ALIVE, JSON.stringify(me)); write();
  const away = () => { me.away = document.hidden; me.t = Date.now(); write(); }, gone = () => { me.away = true; write(); }; document.addEventListener('visibilitychange', away); addEventListener('pagehide', gone); const beat = setInterval(() => { me.t = Date.now(); if (performance.now() - born > 9e4) me.n = 0; write(); }, 5000), born = performance.now();
  return { fell, times: n, stop() { clearInterval(beat); document.removeEventListener('visibilitychange', away); removeEventListener('pagehide', gone); try { localStorage.removeItem(ALIVE); } catch (e) { /* private mode */ } } };
}

/* ---------- moments ---------- */
let db = null; const base = () => db || (db = new Promise((ok, no) => { if (!window.indexedDB) return no(new Error('none')); const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore('moments', { keyPath: 'at' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const run = (mode, f) => base().then((d) => new Promise((ok, no) => { const t = d.transaction('moments', mode), q = f(t.objectStore('moments')); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => no(t.error); }));
const all = () => run('readonly', (s) => s.getAll()).then((l) => l.sort((a, b) => b.at - a.at));

export function createSaves(x) {
  const { save } = x; let last = '', wait = 25, chapter = save.quest || 0, copy = 40; const text = () => JSON.stringify(save);
  /* one after the other: a moment the player asks for never gets lost behind an automatic one */
  let line = Promise.resolve(); const take = (why, mine) => (line = line.then(() => write(why, mine)));
  async function write(why, mine) {
    try { const data = text(); if (!mine && data === last) return false; last = data; await run('readwrite', (s) => s.put({ at: Date.now(), why, mine: !!mine, quest: save.quest || 0, level: save.level || 1, day: (save.life || {}).day || 1, data }));
      /* the newest stay; one's own are only dropped when there are more than six */
      const list = await all(), own = list.filter((m) => m.mine).slice(6), auto = list.filter((m) => !m.mine).slice(MAX - 6); for (const m of [...own, ...auto]) await run('readwrite', (s) => s.delete(m.at)); return true;
    } catch (e) { return false; }
  }
  /* back to a moment: what is now is kept as a moment as well, so nothing is ever lost by this */
  async function back(at) { const m = await run('readonly', (s) => s.get(at)); if (!m || !sound(parse(m.data))) return false; await take('Before going back', false); x.freeze(); put(KEY, m.data); put(LAST, m.data); return true; }
  function page(body) {
    const card = el('div', 'q-card'), list = el('div', 'px-moments'), row = (n, t, c) => box('q-row q-opt', box('', el('strong', '', n), el('span', '', t)), c); body.append(box('q-head', el('h4', '', 'Saved moments'), el('p', '', 'The game keeps earlier moments by itself. Going back never deletes the present: it becomes a moment too.')), card, list);
    const now = btn('pull', 'Save now', async () => { now.disabled = true; x.keep(); const ok = await take('Saved by you', true); x.say(ok ? 'This moment is saved.' : 'This browser does not allow it.', 2.5); now.disabled = false; draw(); }); card.append(row('Keep this moment', 'Up to six of your own', now));
    const ago = (t) => { const m = Math.round((Date.now() - t) / 6e4); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : m < 1440 ? Math.round(m / 60) + ' h ago' : Math.round(m / 1440) + ' days ago'; };
    async function draw() { let l = []; try { l = await all(); } catch (e) { list.replaceChildren(el('p', 'px-note', 'This browser does not keep moments. Your normal save still works.')); return; } list.replaceChildren(...(l.length ? l.map((m) => { const b = btn('', 'Go back', () => { if (!b.sure) { b.sure = 1; b.textContent = 'Sure?'; setTimeout(() => { b.sure = 0; b.textContent = 'Go back'; }, 3500); return; } b.disabled = true; back(m.at).then((ok) => { if (ok) x.restart(); else x.say('This moment cannot be read.', 3); }); }); return row('Chapter ' + (m.quest + 1) + ' · Level ' + m.level, m.why + ' · Day ' + m.day + ' · ' + ago(m.at), b); }) : [el('p', 'px-note', 'No moments yet. The first one comes after half a minute of play.')])); }
    draw();
  }
  return { take, back, page, list: all, tick(dt) { copy -= dt; if (copy <= 0) { copy = 60; const t = text(); if (sound(parse(t))) put(LAST, t); } if ((save.quest || 0) !== chapter) { chapter = save.quest || 0; wait = 2; this.why = 'New chapter'; } wait -= dt; if (wait <= 0) { take(this.why || 'By itself'); this.why = ''; wait = 480; } } };
}
