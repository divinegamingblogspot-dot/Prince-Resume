/* The game in Hindi or in Hinglish. English is the source: a small file with "English": "translation" pairs is loaded only when
   another language is chosen. Story lines are translated before they are shown; menus are translated as they appear on screen.
   Numbers in a line become # in the file, so "Open lost chests 2/4" is stored once as "Open lost chests #/#". */
const KEY = 'mk:w3:lang', V = /*LANG*/''/*LANGEND*/, NUM = /\d+(?:[.,:]\d+)*/g;
export const LANGS = [['en', 'English'], ['hi', 'हिन्दी'], ['hx', 'Hinglish']], READY = false;
let id = 'en', map = null; try { id = localStorage.getItem(KEY) || 'en'; } catch (e) { /* private mode */ } if (!LANGS.some((l) => l[0] === id)) id = 'en';
export const lang = () => id;
export function tr(s) {
  if (!map || typeof s !== 'string' || !s) return s; const a = s.match(/^\s*/)[0], b = s.trim(); if (!b) return s; const whole = map[b]; if (whole) return a + whole + s.slice(a.length + b.length);
  const n = b.match(NUM); if (n) { const k = map[b.replace(NUM, '#')]; if (k) { let i = 0; return a + k.replace(/#/g, () => n[i++] || '') + s.slice(a.length + b.length); } }
  /* a line made of parts: "Chapter 3 · First Spark" */
  if (b.includes(' · ')) { const p = b.split(' · '), t = p.map((q) => tr(q)); if (t.some((q, i) => q !== p[i])) return a + t.join(' · ') + s.slice(a.length + b.length); }
  if (/^➤ /.test(b)) { const m = b.match(/^➤ (.*?)(\s{2}.*)?$/), t = tr(m[1]); if (t !== m[1]) return a + '➤ ' + t + (m[2] || ''); }
  if (/ {2}\(E\)$/.test(b)) { const t = tr(b.replace(/ {2}\(E\)$/, '')); return a + t + '  (E)'; }
  return s;
}
const SKIP = '.w3-talk p,input,textarea,canvas,.w3-tag'; let box = null, eye = null;
const one = (n) => { const p = n.parentElement; if (!p || p.closest(SKIP)) return; const t = tr(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; };
function sweep(root) { if (root.nodeType === 3) return one(root); if (root.nodeType !== 1) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) one(n); }
function watch() { if (eye) eye.disconnect(); if (!map || !box) return; sweep(box); eye = new MutationObserver((l) => { for (const m of l) if (m.type === 'characterData') one(m.target); else for (const n of m.addedNodes) sweep(n); }); eye.observe(box, { childList: true, subtree: true, characterData: true }); }
export function startLang(game) { box = game; box.lang = id === 'hi' ? 'hi' : id === 'hx' ? 'hi-Latn' : 'en'; if (id === 'en') { map = null; if (eye) eye.disconnect(); return Promise.resolve(); } return fetch('/games/lang/' + id + '.json?v=' + V).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((m) => { map = m; watch(); }).catch(() => { map = null; }); }
/* menus are drawn again by the caller; what is already on screen changes at the next start */
export function setLang(next) { id = LANGS.some((l) => l[0] === next) ? next : 'en'; try { localStorage.setItem(KEY, id); } catch (e) { /* private mode */ } return startLang(box); }
export const stopLang = () => { if (eye) eye.disconnect(); eye = null; };
