// New versions. 1. The game on the website changed while it is open here: offer it, fetch the new files with a bar, start again at the same spot.
// 2. The Android app: its own updater opens by itself (android-common/…/Updater.java); here are the version and "look for an update".
// 3. Android apps from before the updater were all signed with different keys, so Android refuses a newer one over them: those players save their
//    game to a file, install the new app once by hand, and load the file there.
import { G, $, sheet, toast, testing } from './stage.js';
const own = document.querySelector('meta[name="gm-build"]')?.content, App = window.MKApk, here = !window.GM_OFFLINE && !window.claude;
const keepS = (k, v) => { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }, keepL = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
/* The Android app keeps its own copy of the saves: the browser part of a phone writes localStorage to disk only about once a minute, so a player who
   closes the app at once could lose that minute. This runs before main.js reads the save. */
if (App?.keep) {
  const ST = 'gm-stamp', mine = (k) => /^(gm-|gali-monsters)/.test(k) && k !== ST, all = () => { const v = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (mine(k)) v[k] = localStorage.getItem(k); } return v; };
  try { const c = JSON.parse(App.kept() || 'null'), here = +localStorage.getItem(ST) || 0; if (c?.at > here) { for (const k of Object.keys(all())) if (!(k in c.v)) localStorage.removeItem(k); for (const k in c.v) localStorage.setItem(k, c.v[k]); localStorage.setItem(ST, c.at); console.info('saves: newer copy of the app used'); } } catch (e) { /* then the page's own save stands */ }
  const put = () => setTimeout(() => { try { if (G.mode !== 'title' && G.mode !== 'boot' && G.S) { G.keep?.(); G.save?.(true); } const at = Math.max(Date.now(), (+localStorage.getItem(ST) || 0) + 1); if (App.keep(JSON.stringify({ at, v: all() }))) localStorage.setItem(ST, at); } catch (e) { /* the page's own save is still there */ } }, 0);
  addEventListener('pagehide', put); addEventListener('mk-keep', put); document.addEventListener('visibilitychange', () => { if (document.hidden) put(); });
}
/** the player is standing in the gali or on the start screen, with nothing open */
const free = () => !G.sheetOn && !G.B && !document.querySelector('.panel') && (G.mode === 'title' && window.galiReady || G.mode === 'play' && !G.ride && !G.solo && !G.khel);
const wait4 = () => new Promise(res => { const t = setInterval(() => { if (free()) { clearInterval(t); res(); } }, 1500); });
const ask = async (title, list, o) => { await wait4(); const m = G.mode; if (m === 'play') { G.halt?.(); G.mode = 'menu'; } const k = await sheet(title, list, o); if (m === 'play' && G.mode === 'menu') G.mode = 'play'; return k; };

// ---------- the game itself
const fetchNew = async (v) => {
  if (G.mode !== 'title') { G.keep?.(); G.save?.(true); } const e = document.createElement('div'); e.id = 'naya'; e.setAttribute('role', 'status'); e.innerHTML = '<b>Update ho raha hai</b><div><i></i></div><p>0%</p>'; document.body.append(e);
  const dir = new URL('..', import.meta.url).pathname, L = [...new Set(performance.getEntriesByType('resource').map(r => r.name).filter(u => { const q = new URL(u); return q.origin === location.origin && q.pathname.startsWith(dir) && /\.(js|json)$/.test(q.pathname) && !/build\.json|version\.json/.test(u); }))]; let n = 0;
  const one = async () => { while (L.length) { const u = L.pop(); try { await (await fetch(u, { cache: 'reload' })).arrayBuffer(); } catch (x) { /* the page itself will ask again */ } n++; const k = Math.round(n / (n + L.length) * 100); e.querySelector('i').style.width = k + '%'; e.querySelector('p').textContent = k + '%'; } };
  await Promise.all([one(), one(), one(), one()]); keepS('gm-upd', v + '|' + Date.now()); location.reload();
};
let told = '', last = 0;
const look = async () => {
  if (document.hidden || Date.now() - last < 60000) return; last = Date.now(); let v; try { const r = await fetch(new URL('../build.json', import.meta.url).pathname + '?t=' + last, { cache: 'no-store' }); v = r.ok && (await r.json()).v; } catch (e) { return; }
  if (!v || v === own || v === told) return; const [a, t] = (keepS('gm-upd') || '').split('|'); if (a === v && Date.now() - t < 3e5) return; told = v;
  if (await ask('Update available', [{ t: 'Update now', s: 'Takes a few seconds. You go on from the same spot.' }, { t: 'Later', s: 'It comes by itself the next time you open the game' }], { note: 'A new version of Gali Monsters is ready. Your progress is saved first.', must: 1 }) === 0) fetchNew(v);
};
if (own && here && !testing || window.galiNaya) { setTimeout(look, 20000); setInterval(look, 180000); document.addEventListener('visibilitychange', look); const [a] = (keepS('gm-upd') || '').split('|'); if (a === own) { keepS('gm-upd', ''); wait4().then(() => toast('Update ho gaya! New version ready', 4)); } }

// ---------- the Android app
const box = document.createElement('p'); box.id = 'appver';
if (App?.canUpdate?.()) { const b = document.createElement('button'); b.type = 'button'; b.dataset.appupd = 1; b.textContent = `App ${App.version()} · Check for update`; box.append(b); }
G.appHtml = () => App?.canUpdate?.() ? `<h3>Android app</h3><p>Version ${String(App.version()).replace(/[<>&"]/g, '')}</p><button class="alt" type="button" data-appupd="1">Check for update</button>` : '';
document.addEventListener('click', (e) => { if (e.target.closest?.('[data-appupd]')) App.check(); });
if (window.GaliApp && !App && here) fetch('/games/gali-monsters/download/version.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(async (n) => {
  if (!n?.code) return; let kept = 0, got = 0;
  const steps = async () => { for (;;) { const k = await ask('New app: move once', [{ t: '1. Save my game to a file', s: 'All your runs, into Downloads on this phone', r: kept === 2 ? 'Not needed' : kept ? 'Done' : '' }, { t: '2. Download the new app', s: `Version ${n.name}, ${(n.size / 1048576).toFixed(1)} MB. Opens in your browser`, r: got ? 'Done' : '', off: !kept }], { note: 'This old app cannot update itself. Do both steps, then remove this app and open the downloaded file. In the new app choose Saved runs, Add a run from a file, then Downloads, Gali Monsters. From then on updates come by themselves.', close: 'Later' });
    if (k === 0) { const r = await G.allRunsFile?.(); if (r === null) { kept = 2; toast('There is no game on this phone yet. Go to step 2', 4); } else if (r) { kept = 1; toast('Saved in Downloads, folder Gali Monsters', 5); } else toast('The file could not be saved. Try again, or sign in under Online to keep it in the cloud', 5); }
    else if (k === 1) { got = 1; location.href = 'https://github.com/divinegamingblogspot-dot/Prince-Resume/releases/download/gali-apk/gali-monsters.apk'; } else return; } };
  const b = document.createElement('button'); b.type = 'button'; b.textContent = 'New app version · Get it'; b.onclick = steps; box.append(b); box.classList.add('new');
  if (Date.now() - (+keepL('gm-oldapp') || 0) < 72e6) return; keepL('gm-oldapp', Date.now()); steps();
}).catch(() => 0);
/* a new app without a game in it: the way to bring one along */
if (App) { const t = setInterval(() => { if (!window.galiReady) return; clearInterval(t); if (!$('#fresh').classList.contains('hide')) return; const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Played before? Bring your game back'; b.onclick = () => G.openSaves?.(); box.prepend(b); }, 500); }
$('#start')?.after(box);
const css = document.createElement('style'); css.textContent = '#naya{position:fixed;inset:0;z-index:99;background:#073b42;color:#fff;display:grid;place-content:center;justify-items:center;gap:14px;text-align:center}#naya b{font-size:22px}#naya div{width:min(300px,70vw);height:14px;border-radius:7px;background:rgba(255,255,255,.2);overflow:hidden}#naya i{display:block;height:100%;width:0;background:var(--gold);transition:width .2s}#naya p{margin:0;font-variant-numeric:tabular-nums}#appver{margin:10px 0 0;text-align:center}#appver:empty{display:none}#appver button{appearance:none;border:0;background:none;color:inherit;font:inherit;font-size:14px;min-height:44px;padding:6px 14px;text-decoration:underline;text-underline-offset:4px;text-shadow:0 1px 3px #000}#appver.new button{background:var(--gold);color:#2a1408;font-weight:700;text-decoration:none;text-shadow:none;border-radius:22px;font-size:15px;padding:8px 18px}'; document.head.append(css);
