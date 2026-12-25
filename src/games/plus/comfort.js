/* Settings that make the game easier to read, see, run and win: text size, element shapes, difficulty, low data, calm effects.
   Also the card that offers to keep a player's progress, and the short list of first steps. */
import { LANGS, READY, lang, setLang } from './lang.js';
import { el, btn, box } from './kit.js';
import { lowData, setLowData } from './light.js';

const KEY = 'mk:w3:comfort';
export const EASE = [{ name: 'Easy', hp: .7, hit: .55, xp: 1 }, { name: 'Normal', hp: 1, hit: 1, xp: 1 }, { name: 'Hard', hp: 1.55, hit: 1.5, xp: 1.3 }];
let o = null; const load = () => { if (!o) { let r = {}; try { r = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* first visit */ } const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches; o = { text: [0, 1, 2].includes(r.text) ? r.text : 0, shapes: !!r.shapes, hard: [0, 1, 2].includes(r.hard) ? r.hard : 1, calm: r.calm == null ? still : !!r.calm, high: !!r.high }; } return o; };
export const comfort = load, ease = () => EASE[load().hard];
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* private mode */ } };
export function dressBox(b) { load(); b.classList.toggle('w3-text1', o.text === 1); b.classList.toggle('w3-text2', o.text === 2); b.classList.toggle('w3-shapes', o.shapes); b.classList.toggle('w3-high', o.high); b.classList.toggle('w3-calm', o.calm); }

export function comfortPage(body, game, fights) {
  const row = (name, text, control) => { const r = box('q-row q-opt', box('', el('strong', '', name), el('span', '', text)), control); return r; };
  const flip = (k, label) => { const b = btn('', '', () => { o[k] = !o[k]; keep(); dressBox(game); paint(); }), paint = () => { b.textContent = o[k] ? 'On' : 'Off'; b.className = o[k] ? 'pull' : ''; b.setAttribute('aria-pressed', String(o[k])); }; b.setAttribute('aria-label', label); paint(); return b; };
  const choose = (k, names) => { const w = box('px-choice'), paint = () => w.replaceChildren(...names.map((n, i) => { const b = btn(o[k] === i ? 'pull' : '', n, () => { o[k] = i; keep(); dressBox(game); paint(); }); b.setAttribute('aria-pressed', String(o[k] === i)); return b; })); paint(); return w; };
  const data = btn('', '', () => { setLowData(!lowData()); paint(); }), paint = () => { const on = lowData(); data.textContent = on ? 'On' : 'Off'; data.className = on ? 'pull' : ''; data.setAttribute('aria-pressed', String(on)); }; data.setAttribute('aria-label', 'Low data mode'); paint();
  const card = el('div', 'q-card'); body.append(box('q-head', el('h4', '', 'Comfort'), el('p', '', 'Saved on this device.')), card);
  if (fights && READY) card.append(row('Language', 'Story, tasks and menus. Names of people and places stay the same. Takes full effect at the next start.', (() => { const w = box('px-choice'), show = () => w.replaceChildren(...LANGS.map(([id, n]) => { const b = btn(lang() === id ? 'pull' : '', n, () => { setLang(id).then(show); }); b.setAttribute('aria-pressed', String(lang() === id)); return b; })); show(); return w; })()));
  if (fights) card.append(row('Difficulty', 'Easy: weaker enemies. Hard: tougher, with 30% more experience.', choose('hard', EASE.map((e) => e.name))));
  card.append(row('Text size', 'Talks, tasks, buttons and menus', choose('text', ['Normal', 'Large', 'Largest'])), row('Element names', 'Adds words and shapes to colours, for colour-blind players', flip('shapes', 'Element names')), row('Strong contrast', 'Solid dark boxes behind all text', flip('high', 'Strong contrast')), row('Calm effects', 'Less shaking and fewer flashes', flip('calm', 'Calm effects')), row('Low data mode', 'People load in smaller files, less than half the size. Works from the next start.', data));
}

/* ---------- a gentle question after chapter 1 ---------- */
export function createReminder(x) {
  const card = el('div', 'px-save'), days = () => (Date.now() - (x.d.asked || 0)) / 864e5; card.hidden = true; x.root.append(card); let wait = 12;
  function show() { x.d.asked = Date.now(); x.keep(); card.replaceChildren(el('b', '', 'Keep your progress safe'), el('p', '', 'Your game is saved only in this browser. With a free account it is also kept online, and you can go on playing on another phone or computer.'), box('px-row', btn('pull', 'Make a free account', () => { card.hidden = true; x.account(); }), btn('', 'Later', () => { card.hidden = true; }))); card.hidden = false; }
  return { tick(dt) { if (!card.hidden || x.save.quest < 1 || x.signedIn() || !window.MKCloud || days() < 4 || x.busy()) return; wait -= dt; if (wait <= 0) show(); } };
}

/* ---------- first steps ---------- */
export function createFirstSteps(x) {
  const LIST = [['move', 'Walk around', 'Drag the round stick, or W A S D'], ['look', 'Look around', 'Drag on the screen'], ['jump', 'Jump', 'Jump button, or Space'], ['attack', 'Swing your sword', '⚔️, or J'], ['skill', 'Use your element', '🔥, or K'], ['swap', 'Change your element', 'The element button, or Q'], ['dodge', 'Dodge', 'Dodge button, or L'], ['kill', 'Defeat a slime', 'Follow the golden marker'], ['map', 'Open the map', 'Tap the small map, or M']];
  const { d, save } = x, card = el('div', 'px-first'); x.root.append(card); card.hidden = true; let got = d.steps || (d.steps = {}), on = !d.first && save.quest === 0 && (save.level || 1) < 3, far = 0, last = null, yaw0 = null, drawn = null;
  const paint = () => { const next = LIST.find(([k]) => !got[k]), key = Object.keys(got).join(); if (key === drawn) return; drawn = key; card.replaceChildren(el('b', '', 'First steps ' + LIST.filter(([k]) => got[k]).length + '/' + LIST.length), ...(next ? [el('strong', '', next[1]), el('span', '', next[2])] : [])); };
  const mark = (k) => { if (!on || got[k]) return; got[k] = 1; x.sfx('chime'); if (LIST.every(([n]) => got[n])) { on = false; d.first = 1; card.hidden = true; x.reward({ dust: 150, books: 5 }, 'First steps done'); } x.keep(); };
  return { mark, on: () => on, tick(quiet) { if (!on) { card.hidden = true; return; } if (save.quest > 0) { on = false; card.hidden = true; return; } card.hidden = quiet; if (quiet) return; const p = x.hero.position; if (last) far += Math.hypot(p.x - last.x, p.z - last.z); last = { x: p.x, z: p.z }; if (far > 6) mark('move'); if (yaw0 == null) yaw0 = x.yaw(); if (Math.abs(x.yaw() - yaw0) > .6) mark('look'); if (!x.box.querySelector('.w3-map').hidden) mark('map'); paint(); } };
}
