// The Android app: saving and sharing files through it, the phone's Back button, and the download link on the website.
import { G, $, show, talk, ring } from './stage.js';
const inApp = !!window.GaliApp, APK = 'https://github.com/divinegamingblogspot-dot/prince-resume/releases/download/gali-apk/gali-monsters.apk';
if (inApp) document.documentElement.classList.add('in-app');
/** photo.js asks this first: true when the app took the file */
G.appSave = async (name, blob) => {
  const A = window.GaliApp; if (!A?.begin) return null; try { if (!A.begin(name)) return false; const b = new Uint8Array(await blob.arrayBuffer()), step = 393216; for (let i = 0; i < b.length; i += step) { let s = ''; const q = b.subarray(i, i + step); for (let k = 0; k < q.length; k += 8192) s += String.fromCharCode(...q.subarray(k, k + 8192)); if (!A.add(btoa(s))) return false; await new Promise(r => setTimeout(r, 0)); } return A.end(); } catch (e) { return false; }
};
/** Back closes the top thing; false lets the phone leave the app */
window.MKBack = () => {
  const click = (q) => { const e = document.querySelector(q); if (e && e.offsetParent !== null) { e.click(); return true; } return false; };
  if (G.sheetOn) { const x = $('#sheet .x'); if (!x.classList.contains('hide')) G.sheetEnd?.(); return true; } if (click('.panel .x')) return true; if (G.mode === 'book' && G.panel) { G.panel(); return true; }
  if (G.mode === 'book') { G.closeBook(); return true; } if (G.mode === 'battle' || G.mode === 'talk' || G.mode === 'menu') return true; if (G.mode === 'play') { G.save(true); return false; } return false;
};
if (!inApp && !window.claude && !window.GM_OFFLINE && window.MARKETERR_SUPABASE) {
  const a = document.createElement('a'); a.id = 'apk'; a.className = 'alt'; a.textContent = 'Android app'; a.target = '_blank'; a.rel = 'noopener'; a.hidden = true; $('#start').append(a); const put = (u) => { a.href = u; a.hidden = false; };
  const c = G.cfg?.().apk; if (c) put(c); else fetch('https://api.github.com/repos/divinegamingblogspot-dot/prince-resume/releases/tags/gali-apk').then(r => { if (r.ok) put(G.cfg?.().apk || APK); }).catch(() => 0);
}
// inside the website's games page: our own way out, so nothing floats over the game
if (!window.claude && window.MARKETERR_SUPABASE && parent !== window) {
  const tell = (d) => parent.postMessage({ gali: 1, ...d }, location.origin), out = () => { G.keep?.(); G.save(true); tell({ exit: 1 }); }, small = innerWidth < 760;
  const e = document.createElement('button'); e.className = 'alt'; e.textContent = 'Back to games'; e.onclick = out; $('#start').append(e); if (small) { const b = document.createElement('button'); b.id = 'pExit'; b.setAttribute('aria-label', 'Back to the games page'); b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>'; b.onclick = out; $('#hud').append(b); document.body.classList.add('has-exit'); } tell({ ready: 1 });
}
const css = document.createElement('style'); css.textContent = '.has-exit #ctag{top:calc(var(--t) + 220px)!important}#pExit{position:fixed;left:var(--l);top:calc(var(--t) + 164px);width:48px;height:48px;border-radius:14px;background:rgba(7,59,66,.86);display:grid;place-items:center}#pExit svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}#apk{display:inline-grid;place-items:center;color:inherit;text-decoration:none}#apk[hidden]{display:none}.in-app #dl,.in-app #pFull{display:none!important}#start{gap:10px}#start>*{order:3}#start>#play{order:0}#start>#kvs{order:1}#start .alt{min-height:46px;padding:4px 16px 2px}'; document.head.append(css);
