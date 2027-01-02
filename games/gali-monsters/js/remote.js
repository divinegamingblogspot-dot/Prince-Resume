// Settings that come from the website's admin (Admin > Gali Monsters): switches, rates, news, events, festival dates, gift codes.
// Everything has a default here, so the game plays the same without the website. Whatever arrives is checked before it is used.
import { G, H, $, toast, Sound, esc } from './stage.js';
import { DEX, ORDER, ITEMS, CITYMON } from './dex.js';
import { panel } from './home.js';
import { give } from './battle.js';

const KEY = 'gm-cfg', num = (v, d, a, b) => Number.isFinite(+v) && v !== null && v !== '' ? Math.min(b, Math.max(a, +v)) : d, str = (v, n) => String(v ?? '').slice(0, n);
/** rates: default, least, most */
const RATE = { xp: [1, .1, 10], money: [1, .1, 10], catch: [1, .1, 5], shiny: [1, 0, 50], farm: [1, .1, 20], raid: [1, .1, 10], hpGiant: [1, .2, 5], leader: [1, .5, 1.6] };
const SWITCH = ['kabza', 'andar', 'sea', 'utsav', 'season', 'toli', 'pad', 'jodi', 'shakti', 'vaar', 'virat', 'mehnat', 'league', 'uttar', 'paschim', 'dakshin', 'purab', 'dweep', 'chhupi', 'raid', 'fly', 'kavya', 'farm', 'festreal', 'replay', 'cheats', 'online'];
const FESTS = ['holi', 'eid', 'ganesh', 'diwali', 'christmas', 'sankranti'];
let cfg = { on: {}, rate: {}, news: '', events: [], fest: {}, cfest: {}, codes: [], apk: '' };
function clean(c) {
  const o = { on: {}, rate: {}, news: str(c?.news, 200), events: [], fest: {}, cfest: {}, codes: [], apk: /^https:\/\/[^\s"'<>]{6,300}$/.test(c?.apk || '') ? c.apk : '' };
  for (const k of SWITCH) if (c?.on?.[k] === false) o.on[k] = false;
  for (const k in RATE) o.rate[k] = num(c?.rate?.[k], ...RATE[k]);
  for (const e of Array.isArray(c?.events) ? c.events.slice(0, 20) : []) if (e && e.on !== false) o.events.push({ name: str(e.name, 40), text: str(e.text, 160), from: Date.parse(e.from) || 0, to: Date.parse(e.to) || 0, weekend: e.repeat === 'weekend', xp: num(e.xp, 1, 1, 10), money: num(e.money, 1, 1, 10), catch: num(e.catch, 1, 1, 5), shiny: num(e.shiny, 1, 1, 50), mon: ORDER.includes(e.mon) && !DEX[e.mon].leg ? e.mon : '', fest: FESTS.includes(e.fest) ? e.fest : '' });
  for (const k of FESTS) { const L = (Array.isArray(c?.fest?.[k]) ? c.fest[k] : []).filter(d => /^\d{4}-\d\d-\d\d$/.test(d)).slice(0, 12); if (L.length) o.fest[k] = L; }
  if (c?.cfest && typeof c.cfest === 'object') for (const k of Object.keys(CITYMON)) { const L = (Array.isArray(c.cfest[k]) ? c.cfest[k] : []).filter(d => /^(\d{4}-)?\d\d-\d\d$/.test(d)).slice(0, 12); if (L.length) o.cfest[k] = L; }
  for (const q of Array.isArray(c?.codes) ? c.codes.slice(0, 100) : []) if (/^[0-9a-f]{64}$/.test(q?.h || '')) o.codes.push({ h: q.h, to: Date.parse(q.to) || 0, rew: (Array.isArray(q.rew) ? q.rew : []).filter(r => Array.isArray(r) && /^(₹|[a-z_]{2,16})$/.test(r[0]) && +r[1] > 0).slice(0, 8).map(r => [r[0], Math.min(r[0] === '₹' ? 1e6 : 99, Math.round(+r[1]))]) });
  return o;
}
const live = (e, t = Date.now()) => e.weekend ? [0, 6].includes(new Date(t).getDay()) : e.from && t >= e.from && (!e.to || t < e.to);
export const events = () => cfg.events.filter(e => live(e));
/** is a part of the game switched on? */
G.on = (k) => cfg.on[k] !== false;
/** a rate from the admin times the strongest running event */
G.rate = (k) => Math.min(100, (cfg.rate[k] ?? RATE[k][0]) * Math.max(1, ...events().map(e => e[k] || 1)));
G.cfg = () => cfg;
G.eventMon = () => events().map(e => e.mon).find(Boolean) || '';
G.eventFest = () => events().map(e => e.fest).find(Boolean) || '';
const use = (c) => { cfg = clean(c); news(); H.did.length && G.did('cfg'); };
try { const c = JSON.parse(localStorage.getItem(KEY) || 'null'); if (c) cfg = clean(c); } catch (e) { }
export const refresh = async () => {
  const c = window.MARKETERR_SUPABASE; if (!c?.url || !c.anonKey) return;
  try { const r = await Promise.race([fetch(`${c.url.replace(/\/$/, '')}/rest/v1/games?slug=eq.gali-monsters&select=config`, { headers: { apikey: c.anonKey, Accept: 'application/json' } }), new Promise((_, no) => setTimeout(no, 8000))]); if (!r.ok) return; const d = (await r.json())[0]?.config?.gali || {}; try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } use(d); } catch (e) { }
};

// ---------- news and events on the title screen
function news() {
  let b = $('#news'); const E = events(), t = [cfg.news, ...E.map(e => `${e.name}${e.text ? ': ' + e.text : ''}`)].filter(Boolean); if (!t.length) return b?.remove();
  if (!b) { b = document.createElement('div'); b.id = 'news'; $('#title')?.insertBefore(b, $('#loading')); }
  b.innerHTML = t.map(q => `<p>${esc(q)}</p>`).join('');
}
const css = document.createElement('style'); css.textContent = `#news{margin:0 0 14px;display:grid;gap:6px}#news p{margin:0!important;padding:8px 14px 6px;border-radius:12px;background:rgba(255,184,31,.94);color:var(--ink);font-weight:700;font-size:16px;line-height:1.25}#code input{width:100%;min-height:54px;border:0;border-radius:12px;padding:6px 16px 2px;font:800 22px "Baloo 2",sans-serif;text-transform:uppercase;letter-spacing:.06em;background:#fff;color:var(--ink)}.a-code{background:#c9973c}`; document.head.append(css);
let told = ''; H.tick.push(() => { if (G.mode !== 'play' || G.S.ch < 2) return; const k = events().map(e => e.name).join('+'); if (k && k !== told) toast(events().map(e => e.text ? `${e.name}: ${e.text}` : e.name).join(' · '), 5); told = k; });

// ---------- gift codes
const sha = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');
export const reward = (L) => { for (const [k, n] of L) k === '₹' ? G.S.money += n : give(k, n); };
export const rewardText = (L) => L.map(([k, n]) => k === '₹' ? `₹${n.toLocaleString('en-IN')}` : `${n} ${ITEMS[k][0]}`).join(', ');
(G.apps ||= {}).code = () => panel('code', 'Gift code', (el) => {
  el.innerHTML = `<div class="sheet1" id="code"><p>Type a code from marketerr or Instagram. Each code works once per run.</p><input maxlength="24" autocomplete="off" aria-label="Gift code" placeholder="GALI2027"><div class="row"><button class="alt">Open the gift</button></div><p role="status"></p></div>`;
  const i = el.querySelector('input'), m = el.querySelector('[role=status]'); el.querySelector('button').onclick = async () => {
    const t = i.value.trim().toUpperCase(); if (!/^[A-Z0-9-]{4,24}$/.test(t)) return m.textContent = 'That does not look like a code.'; m.textContent = 'Checking…'; if (!window.GM_OFFLINE) await refresh(); let h = ''; try { h = await sha(t); } catch (e) { return m.textContent = 'Codes need the website version of the game.'; }
    const c = cfg.codes.find(q => q.h === h), x = (G.S.x.codes ||= []); if (!c) return m.textContent = cfg.codes.length ? 'That code is not valid.' : 'No gift codes are running here right now.'; if (c.to && Date.now() > c.to) return m.textContent = 'That code has ended.'; if (x.includes(h.slice(0, 16))) return m.textContent = 'You already opened this one.';
    x.push(h.slice(0, 16)); c.rew = c.rew.filter(r => r[0] === '₹' || ITEMS[r[0]]); reward(c.rew); Sound.play('catch'); G.hud(); G.save(); i.value = ''; m.textContent = `You got ${rewardText(c.rew)}!`;
  };
});
news(); refresh(); addEventListener('focus', () => { if (G.mode === 'title') refresh(); });
