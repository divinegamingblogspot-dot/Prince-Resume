/* The mailbox on the Rewards page: presents sent from admin, gift codes, the running event and what was earned in other games. */
import { CONF } from './conf.js';
import { event, left, words } from './events.js';
import { rpc } from './net.js';

const ICON = { dust: '✦', books: '📘', sigils: '🔖', essence: '💠', trophies: '🏵️' }, MAX = { dust: 100000, books: 2000, sigils: 2000, essence: 50000, trophies: 50 };
/* only known things, only sensible amounts */
export const clean = (r) => { const o = {}; for (const k in ICON) { const n = Math.floor(Number((r || {})[k])); if (n > 0) o[k] = Math.min(MAX[k], n); } return o; };
export const show = (o) => Object.entries(o).map(([k, n]) => ICON[k] + ' ' + n).join('  ');
const PASS = 'mk:pass:dust';
const pass = () => { try { return Math.max(0, Math.min(20000, Math.floor(Number(localStorage.getItem(PASS))) || 0)); } catch (e) { return 0; } };

export function createMail(c) {
  const { d, el, btn } = c; d.mail = d.mail || {}; let list = [], at = 0, note = '', live = false;
  const box = (cls, ...kids) => { const e = el('div', cls); e.append(...kids.filter((k) => k)); return e; };
  const give = (o) => { for (const k in o) d[k] = (d[k] || 0) + o[k]; c.refresh(); c.keep(); };
  const device = () => { let id = ''; try { id = localStorage.getItem('mk:w3:device') || ''; if (!id) { id = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, '0')).join(''); localStorage.setItem('mk:w3:device', id); } } catch (e) { /* private mode */ } return id; };
  const unread = () => list.filter((m) => !d.mail[m.id]);
  function load(now_) { if (!now_ && Date.now() - at < 3e5) return Promise.resolve(); at = Date.now(); return rpc('my_mail', {}).then((r) => { if (!Array.isArray(r)) return; live = true; list = r.slice(0, 30); const now = new Set(list.map((m) => String(m.id))); for (const k in d.mail) if (!now.has(k)) delete d.mail[k]; }).catch(() => {}); }
  load();
  function page(body) {
    const e = event(); if (e.end) body.append(box('q-event', el('strong', '', '🎉 ' + e.name), el('span', '', words(e) + ' · ends in ' + left(e.end - Date.now())), e.text && el('p', '', e.text)));
    const again = () => c.show('feats'), extra = pass(), mail = unread();
    if (mail.length || extra) {
      body.append(box('q-head', el('h4', '', 'Mailbox'), el('p', '', 'Presents waiting for you.')));
      if (extra) body.append(box('q-row q-mail', box('', el('strong', '', 'From the other games'), el('span', '', 'Daily challenges on marketerr Play · ✦ ' + extra)), btn('pull', 'Take it', () => { const n = pass(); try { localStorage.removeItem(PASS); } catch (err) { return; } give({ dust: n }); c.say('+' + n + ' Stardust from the other games', 3); again(); })));
      for (const m of mail) { const o = clean(m.reward), b = btn('pull', Object.keys(o).length ? 'Take it' : 'OK', () => { d.mail[m.id] = 1; give(o); if (Object.keys(o).length) c.say('Received ' + show(o), 3); again(); }); body.append(box('q-row q-mail', box('', el('strong', '', String(m.title || 'A present').slice(0, 80)), el('span', '', String(m.body || '').slice(0, 400)), Object.keys(o).length ? el('small', '', show(o)) : null), b)); }
    }
    if (CONF.codesOn && live) {
      const input = el('input', 'q-code'), go = btn('pull', 'Use code', use), msg = el('p', 'fine', note); input.type = 'text'; input.maxLength = 24; input.placeholder = 'Gift code'; input.setAttribute('aria-label', 'Gift code'); input.autocapitalize = 'characters'; msg.setAttribute('role', 'status'); note = '';
      input.onkeydown = (ev) => { ev.stopPropagation(); if (ev.key === 'Enter') use(); }; input.onkeyup = (ev) => ev.stopPropagation();
      body.append(box('q-head', el('h4', '', 'Gift code'), el('p', '', 'Got a code? Each one works once per player.')), box('w3-row', input, go), msg);
      function use() {
        const code = input.value.trim().toUpperCase(); if (!/^[A-Z0-9-]{4,24}$/.test(code)) { msg.textContent = 'Codes have 4 to 24 letters or numbers.'; return; }
        go.disabled = true; msg.textContent = 'Checking…';
        rpc('redeem_code', { p_code: code, p_device: device() }).then((r) => {
          /* the server answers the same player twice, so a lost connection never eats a code; the save remembers what was paid */
          const paid = d.codes || (d.codes = {}); if (r && r.ok && paid[code]) r = { ok: false, why: 'used' };
          if (r && r.ok) { paid[code] = 1; const o = clean(r.reward); give(o); if (c.track) c.track('code', true); c.say('Code accepted: ' + show(o), 4); note = 'Code accepted: ' + show(o); again(); return; }
          go.disabled = false; msg.textContent = { used: 'You have already used this code.', gone: 'This code has run out.', expired: 'This code has ended.', slow: 'Too many tries. Wait a few minutes.' }[r && r.why] || 'That code does not exist.';
        }).catch(() => { go.disabled = false; msg.textContent = 'No connection. Your code is safe, try again later.'; });
      }
    }
  }
  return { page, load, waiting: () => unread().length + (pass() ? 1 : 0) };
}
