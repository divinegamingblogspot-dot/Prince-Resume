/* The game in Hindi or in Hinglish. English is the source: a small file with "English": "translation" pairs is loaded only when
   another language is chosen. Story lines are translated before they are shown; menus are translated as they appear on screen.
   Numbers in a line become # in the file, so "Open lost chests 2/4" is stored once as "Open lost chests #/#". */
const KEY = 'mk:w3:lang', V = /*LANG*/'bd65ad90'/*LANGEND*/, NUM = /\d+(?:[.,:]\d+)*/g;
export const LANGS = [['en', 'English'], ['hi', 'हिन्दी'], ['hx', 'Hinglish']], READY = true;
let id = 'en', map = null; try { id = localStorage.getItem(KEY) || (localStorage.getItem('mk:lang') === 'hi' ? 'hi' : 'en'); } catch (e) { /* private mode */ } if (!LANGS.some((l) => l[0] === id)) id = 'en';
export const lang = () => id;
/* "{}" in a key stands for a name or a thing: "{} is ready." Such keys become patterns, tried last */
let pats = [], memo = new Map(); const N1 = '(\\d+(?:[.,:]\\d+)*)';
function take(m) { map = m; memo = new Map(); pats = m ? Object.keys(m).filter((k) => k.includes('{}')).map((k) => { const kinds = k.match(/\{\}|#/g); return [new RegExp('^' + k.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\{\}/g, '(.+?)').replace(/#/g, N1) + '$'), kinds, m[k]]; }) : []; }
function find(b) {
  const own = map[b]; if (typeof own === 'string') return own; let m, t;
  const n = b.match(NUM); if (n) { const k = map[b.replace(NUM, '#')]; if (k) { let i = 0; return k.replace(/#/g, () => n[i++] || ''); } }
  /* a line made of parts: "Chapter 3 · First Spark", "Marketerr, Neon" */
  if (b.includes(' · ')) { const p = b.split(' · '), q = p.map(look); if (q.some((x, i) => x !== p[i])) return q.join(' · '); }
  if ((m = b.match(/^➤ (.*?)(\s{2}.*)?$/)) && (t = look(m[1])) !== m[1]) return '➤ ' + t + (m[2] || '');
  if (/ {2}\(E\)$/.test(b) && (t = look(b.slice(0, -5))) !== b.slice(0, -5)) return t + '  (E)';
  for (const [r, kinds, out] of pats) if ((m = r.exec(b))) { const num = [], word = []; kinds.forEach((k, i) => (k === '#' ? num : word).push(m[i + 1])); return out.replace(/\{\}|#/g, (k) => (k === '#' ? num.shift() || '' : look(word.shift() || ''))); }
  if (b.includes(', ')) { const p = b.split(', '), q = p.map(look); if (q.every((x, i) => x !== p[i])) return q.join(', '); }
  /* pictures and numbers around the words: "🔒 3. Colossus Landing", "Rin 12" */
  if ((m = b.match(/^([^\p{L}"“(]+)(.*\p{L}.*)$/u)) && (t = look(m[2])) !== m[2]) return m[1] + t;
  if ((m = b.match(/^(.*[\p{L}.!?])(\s+[^\p{L}]+)$/u)) && (t = look(m[1])) !== m[1]) return t + m[2];
  return b;
}
function look(b) { let t = memo.get(b); if (t === undefined) { if (memo.size > 3000) memo.clear(); t = /[A-Za-z]/.test(b) ? find(b) : b; memo.set(b, t); } return t; }
/* Hindi and Hinglish verbs change with the speaker. Lines are written for a man; this turns what "I" do into a woman's words. "The day was waiting" stays */
const SHE = [[/ता हूँ/g, 'ती हूँ'], [/रहा हूँ/g, 'रही हूँ'], [/([ऊ-ूा]?)ँगा/g, '$1ँगी'], [/भूल आया/g, 'भूल आई'], [/भूल गया/g, 'भूल गई'], [/भूला नहीं/g, 'भूली नहीं'], [/(मैं [^।]*?)रहा था/g, '$1रही थी'], [/(ही सोच |ही )रहा था/g, '$1रही थी'], [/आराम दे रहा था/g, 'आराम दे रही थी'], [/aaraam de raha tha/g, 'aaraam de rahi thi'], [/ta hoon/g, 'ti hoon'], [/raha hoon/g, 'rahi hoon'], [/unga\b/g, 'ungi'], [/bhool aaya/g, 'bhool aayi'], [/bhool gaya/g, 'bhool gayi'], [/bhoola nahi/g, 'bhooli nahi'], [/([Mm]ain [^.]*?)raha tha/g, '$1rahi thi'], [/(hi soch )raha tha/g, '$1rahi thi']];
/* names of the women among the people here, filled in as they arrive (minds.js) */
export const WOMEN = new Set();
export const hers = (t) => { if (id === 'en') return t; for (const [a, b] of SHE) t = t.replace(a, b); return t; };
export function tr(s) { if (!map || typeof s !== 'string') return s; const b = s.trim(); if (!b) return s; const t = look(b); return t === b ? s : s.replace(b, () => t); }
const SKIP = '.w3-talk p,input,textarea,canvas,.w3-tag'; let box = null, eye = null, was = new WeakMap();
const one = (n) => { const p = n.parentElement; if (!p || p.closest(SKIP)) return; const en = n.nodeValue, t = tr(en); if (t !== en) { n.nodeValue = t; was.set(n, [en, t]); } };
function sweep(root) { if (root.nodeType === 3) return one(root); if (root.nodeType !== 1) return; const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) one(n); }
/* put the English back before another language is laid over it */
function undo() { if (eye) eye.disconnect(); if (!box) return; const w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const o = was.get(n); if (o && n.nodeValue === o[1]) n.nodeValue = o[0]; } was = new WeakMap(); }
function watch() { undo(); if (!map || !box) return; sweep(box); eye = new MutationObserver((l) => { for (const m of l) if (m.type === 'characterData') one(m.target); else for (const n of m.addedNodes) sweep(n); }); eye.observe(box, { childList: true, subtree: true, characterData: true }); }
export function startLang(game) { box = game; box.lang = id === 'hi' ? 'hi' : id === 'hx' ? 'hi-Latn' : 'en'; if (id === 'en') { take(null); undo(); return Promise.resolve(); } return fetch('/games/lang/' + id + '.json?v=' + V).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((m) => { take(m); watch(); }).catch(() => take(null)); }
export function setLang(next) { id = LANGS.some((l) => l[0] === next) ? next : 'en'; try { localStorage.setItem(KEY, id); } catch (e) { /* private mode */ } return startLang(box); }
export const stopLang = () => { if (eye) eye.disconnect(); eye = null; };
