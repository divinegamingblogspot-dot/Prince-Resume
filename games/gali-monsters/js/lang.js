// Three languages. The people speak Hinglish; English swaps their lines for translations, Hindi writes the same words in Devanagari.
import { G } from './stage.js';
let D = null, exact = {}, pats = [], hi = {}; const mode = () => G.S?.opts?.lang || 'hinglish';
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export async function loadLang() { if (D) return; try { D = await (await fetch(new URL('../data/lang.json?v=4', import.meta.url))).json(); } catch (e) { D = { en: {}, hi: {} }; } hi = D.hi; const VAR = /\$\{(?:[^{}]|\{[^{}]*\})*\}/g; for (const k in D.en) { const t = D.en[k]; if (!k.includes('${')) { exact[k] = t; continue; } const vars = k.match(VAR) || [], parts = k.split(VAR); if (parts.join('').replace(/\W/g, '').length < 4) continue; const re = new RegExp('^' + parts.map(esc).join('([\\s\\S]*?)') + '$'); pats.push([re, t, vars]); } }
/** lines that arrive with their own English */
G.addLang = (en) => { for (const k in en) { if (!k.includes('${')) { exact[k] = en[k]; continue; } } cache.clear?.(); };
const cache = new Map();
function english(s) { if (exact[s]) return exact[s]; for (const [re, t, vars] of pats) { const m = re.exec(s); if (m) { let out = t; vars.forEach((v, i) => { out = out.split(v).join(m[i + 1]); }); return out; } } return s; }
function devan(s) { const w = s.match(/[A-Za-z][A-Za-z-]*/g); if (!w) return s; const known = w.filter(x => hi[x.toLowerCase()]).length; if (known < Math.max(1, w.length * .62)) return s; if (/\b(the|a|an|of|to|and|your|you|is|are|with|for|in)\b/i.test(s) && !/\b(hai|hain|ka|ki|ke|ko|mein|nahi|aur|toh|se|bhi|hoon|raha|gaya|gayi|kya|lo|ho)\b/i.test(s)) return s; return s.replace(/[A-Za-z][A-Za-z-]*/g, x => hi[x.toLowerCase()] || x).replace(/\.(?=\s|$)/g, '।').replace(/।।+/g, '…'); }
/** every line on its way to the screen passes through here */
G.tr = (s) => { if (typeof s !== 'string' || !D || !s) return s; const m = mode(); if (m === 'hinglish') return s; const k = m + s; let r = cache.get(k); if (r === undefined) { r = m === 'english' ? english(s) : devan(s); if (cache.size > 4000) cache.clear(); cache.set(k, r); } return r; };
if (G.langQ) { G.addLang(G.langQ); } G.setLang = (m) => { document.documentElement.lang = m === 'hindi' ? 'hi' : 'en'; if (m !== 'hinglish') loadLang().then(() => { G.hud?.(); }); };
export const initLang = () => G.setLang(mode());
