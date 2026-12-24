/* Small calls to the site's database: messages, gift codes and anonymous progress counters. Everything here is optional:
   without a connection the game simply plays on. No names, ids or addresses are sent with the counters. */
const cfg = () => window.MARKETERR_SUPABASE;
export async function rpc(name, args) {
  if (window.MKCloud && window.MKCloud.rpc) return window.MKCloud.rpc(name, args);
  const c = cfg(); if (!c) throw new Error('offline');
  const r = await fetch(c.url + '/rest/v1/rpc/' + name, { method: 'POST', headers: { apikey: c.anonKey, 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
  if (!r.ok) throw new Error(String(r.status)); return r.status === 204 ? null : r.json();
}
const KEY = 'mk:w3:seen';
let seen = null, off = false; const busy = {};
const load = () => { if (!seen) { try { seen = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { seen = {}; } } return seen; };
/* count a step once per device, or once per session when it starts with "min" or "fell" */
export function track(step, every) {
  const s = load(); if (off || !cfg() || busy[step] || (!every && s[step])) return; busy[step] = 1;
  /* only a counted step is remembered; if the counters are not switched on, stop asking for this visit */
  rpc('log_step', { p_game: 'aikos-quest', p_step: step }).then(() => { if (every) return; s[step] = 1; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private mode */ } }).catch((e) => { if (/404|PGRST202/.test(String(e.message) + e.code)) off = true; }).finally(() => { delete busy[step]; });
}
