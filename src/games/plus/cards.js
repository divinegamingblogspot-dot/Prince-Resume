/* Lantern cards: a small game played at a table in every region. Each round both players lay one card; an element that beats the
   other adds three, the higher number lights a lantern, and four lanterns win. New cards are won from the people you beat. */
import * as THREE from 'three';
import { add, bake, glow, el, btn, box, seeded, pick } from './kit.js';
import { clearSpot } from '../saga.js';
import { ZONES, dayKey } from '../realm.js';

/* Fire melts Ice, Ice stills Wind, Wind wears Stone, Stone grounds Lightning, Lightning boils Water, Water puts out Fire */
export const BEATS = { 0: 1, 1: 4, 4: 5, 5: 2, 2: 3, 3: 0 }, VERB = { 0: 'melts', 1: 'stills', 4: 'wears down', 5: 'grounds', 2: 'boils', 3: 'puts out' };
export const START = ['0-3', '0-5', '1-3', '1-5', '2-4', '2-5', '3-4', '3-5', '4-3', '4-6', '5-4', '5-6'];
const HOST = { home: ['Pia', 0], sand: ['Samir', 1], cove: ['Brisa', 2], frost: ['Hale', 2], grove: ['Willow', 3], neon: ['Rook', 3], ember: ['Garron', 4], skyreach: ['Finch', 4], moon: ['Odile', 5], reef: ['Marlo', 5] };
const read = (c) => c.split('-').map(Number);
/* the number a card is worth against another one */
export const worth = (a, b) => { const [e, n] = read(a), [f] = read(b); return n + (BEATS[e] === f ? 3 : 0); };
export function deckFor(level, r = Math.random) { const out = []; for (let i = 0; i < 12; i++) out.push((i % 6) + '-' + Math.min(10, 3 + Math.floor(r() * 3) + Math.floor(level * (.5 + r() * .8)))); return out; }
export function choose(hand, seen, level, r = Math.random) {
  /* a weak player throws anything; a strong one saves big cards for when they matter */
  if (r() > .35 + level * .12) return hand[Math.floor(r() * hand.length)]; const s = hand.slice().sort((a, b) => read(a)[1] - read(b)[1]); if (seen.behind) return s[s.length - 1]; if (seen.last != null) { const good = s.filter((c) => BEATS[read(c)[0]] === seen.last); if (good.length) return good[good.length - 1]; } return s[Math.min(s.length - 1, 1 + Math.floor(r() * 2))];
}
export function createCards(x) {
  const { scene, hero, solids, d, say, sfx, keep, reward, tally, places, ELEMENTS, story, pages } = x, s = d.cards || (d.cards = { own: START.slice(), deck: START.slice(), won: 0, day: '', paid: 0 }), tables = {}; let m = null, zone = 'home', view = 'play';
  function arrive(id) { zone = id; if (!HOST[id] || tables[id]) return; const p = places.spot(id, seeded('cards' + id), id === 'home' ? 18 : 12, id === 'home' ? 27 : 30, 2.6), g = new THREE.Group(); add(g, 'column', '#6b4428', [2, .12, 2], [0, .92, 0]); add(g, 'column', '#2f6f5f', [1.8, .03, 1.8], [0, .99, 0]); add(g, 'taper', '#5a3a22', [.5, .9, .5], [0, .45, 0]); for (const a of [0, 2.1, 4.2]) { add(g, 'cyl', '#8a5a32', [.6, .1, .6], [Math.sin(a) * 1.6, .55, Math.cos(a) * 1.6]); add(g, 'cyl', '#5a3a22', [.1, .5, .1], [Math.sin(a) * 1.6, .27, Math.cos(a) * 1.6]); } for (let i = 0; i < 5; i++) add(g, 'box', ['#ff6b35', '#6ecbff', '#c58bff', '#5ff0c0', '#e0b04a'][i], [.2, .015, .3], [(i - 2) * .27, 1.02 + i * .002, .1 + Math.abs(i - 2) * .05], [0, (2 - i) * .16, 0]); add(g, 'cyl', '#5a3a22', [.08, 2.6, .08], [-1.5, 1.3, -1.1]); add(g, 'box', '#5a3a22', [.9, .07, .07], [-1.1, 2.55, -1.1]); add(g, 'ball', glow('#ffb347', 2), [.34, .42, .34], [-.75, 2.25, -1.1]); bake(g); g.position.set(p[0], 0, p[1]); scene.add(g); clearSpot(solids, p[0], p[1]); solids.push({ x: p[0], z: p[1], r: .95 }); tables[id] = { g, x: p[0], z: p[1] }; }
  const near = () => { const t = tables[zone]; return !!t && Math.hypot(hero.position.x - t.x, hero.position.z - t.z) < 3.4; }, foe = () => HOST[zone] || HOST.home;
  const card = (c, cls = '', fn) => { const [e, n] = read(c), b = el(fn ? 'button' : 'div', 'px-card ' + cls); if (fn) { b.type = 'button'; b.onclick = fn; } b.style.setProperty('--el', ELEMENTS[e].c); b.append(el('b', '', String(n)), el('i', '', ELEMENTS[e].i), el('span', '', ELEMENTS[e].name)); b.setAttribute('aria-label', ELEMENTS[e].name + ' ' + n); return b; };
  const mix = (a) => a.slice().sort(() => Math.random() - .5);
  function deal() { const [name, lv] = foe(); m = { name, lv, me: mix(s.deck), you: mix(deckFor(lv)), a: 0, b: 0, last: null, shown: null, over: null }; m.hand = m.me.splice(0, 4); m.their = m.you.splice(0, 4); sfx('ui'); }
  function play(i, again) {
    const mine = m.hand.splice(i, 1)[0], c = choose(m.their, { behind: m.b < m.a, last: m.last }, m.lv); m.their.splice(m.their.indexOf(c), 1); const p = worth(mine, c), q = worth(c, mine); m.last = read(mine)[0]; if (p > q) m.a++; else if (q > p) m.b++; m.shown = [mine, c, p, q]; sfx(p > q ? 'coin' : p < q ? 'kick' : 'tick');
    if (m.me.length) m.hand.push(m.me.shift()); if (m.you.length) m.their.push(m.you.shift()); if (m.a >= 4 || m.b >= 4 || !m.hand.length) finish(m.a > m.b); again();
  }
  function finish(win) {
    if (s.day !== dayKey()) { s.day = dayKey(); s.paid = 0; } m.over = win ? 'win' : m.a === m.b ? 'draw' : 'lose'; if (!win) return keep(); s.won++; tally('cards'); sfx('burst'); if (s.paid < 5) { s.paid++; reward({ dust: 30 + m.lv * 12 }, 'Lantern cards'); }
    const lo = 4 + m.lv, pool = []; for (let e = 0; e < 6; e++) for (let n = lo; n <= Math.min(10, lo + 2); n++) if (!s.own.includes(e + '-' + n)) pool.push(e + '-' + n); if (pool.length && Math.random() < .7) { m.prize = pick(pool); s.own.push(m.prize); } keep();
  }
  const lamps = (n) => box('px-lamps', ...[0, 1, 2, 3].map((i) => el('i', i < n ? 'on' : '', '🏮')));
  function page(b, again) {
    const sub = box('q-sub'); for (const [k, n] of [['play', 'Play'], ['deck', 'Your deck'], ['rules', 'Rules']]) sub.append(btn(view === k ? 'on' : '', n, () => { view = k; again(); })); b.append(sub);
    if (view === 'rules') { b.append(el('p', 'px-note', 'Each round you both lay one card. The higher number lights a lantern. Four lanterns win.'), el('p', 'px-note', 'An element that beats the other one adds 3 to its card:')); b.append(box('px-chips', ...Object.entries(BEATS).map(([a, c]) => el('span', '', ELEMENTS[a].i + ' ' + ELEMENTS[a].name + ' ' + VERB[a] + ' ' + ELEMENTS[c].i + ' ' + ELEMENTS[c].name)))); b.append(el('p', 'px-note', 'Beat people in far regions: they are harder and give stronger cards. The first five wins of a day pay Stardust.')); return; }
    if (view === 'deck') { b.append(el('p', 'px-note', 'Twelve cards make a deck. You have ' + s.deck.length + '. Tap a card to put it in or take it out. Collected ' + s.own.length + ' of ' + (START.length + 36) + '.')); const g = box('px-cards'); for (const c of s.own.slice().sort((a, q) => read(a)[0] - read(q)[0] || read(a)[1] - read(q)[1])) { const on = s.deck.includes(c); g.append(card(c, on ? 'on' : 'off', () => { if (on) { if (s.deck.length <= 12) { say('A deck needs twelve cards. Add one first.', 2); return; } s.deck.splice(s.deck.indexOf(c), 1); } else { s.deck.push(c); if (s.deck.length > 12) { const w = s.deck.slice(0, -1).sort((a, q) => read(a)[1] - read(q)[1])[0]; s.deck.splice(s.deck.indexOf(w), 1); } } sfx('tick'); keep(); again(); })); } b.append(g); return; }
    if (!m || m.zone && m.zone !== zone) { const [name, lv] = foe(); b.append(el('p', 'px-note', name + ' shuffles without looking down. Difficulty ' + (lv + 1) + ' of 6.'), btn('pull px-big', 'Play a game', () => { deal(); m.zone = zone; again(); }), el('p', 'px-note', 'Games won: ' + s.won)); return; }
    b.append(box('px-duel', box('', el('strong', '', m.name), lamps(m.b)), box('', el('strong', '', 'You'), lamps(m.a)))); const mid = box('px-mid'); if (m.shown) { const [a, c, p, q] = m.shown; mid.append(card(c, q > p ? 'win' : 'lose'), box('px-vs', el('b', '', q + ' : ' + p), el('span', '', p > q ? 'Your lantern' : q > p ? 'Their lantern' : 'Even')), card(a, p > q ? 'win' : 'lose')); } else mid.append(el('p', 'px-note', 'Choose a card.')); b.append(mid);
    if (m.over) { b.append(el('h4', 'px-end', m.over === 'win' ? 'You win!' : m.over === 'draw' ? 'A draw' : m.name + ' wins this one')); if (m.prize) b.append(el('p', 'px-note', 'A new card for your collection:'), box('px-cards', card(m.prize, 'on'))); b.append(btn('pull px-big', 'Play again', () => { deal(); m.zone = zone; again(); })); return; }
    b.append(box('px-cards', ...m.hand.map((c, i) => card(c, 'on', () => play(i, again)))), el('p', 'px-note', 'Cards left: ' + (m.hand.length + m.me.length)));
  }
  return { arrive, near, page, tick(id) { for (const k in tables) tables[k].g.visible = k === id; }, mark: () => tables[zone] && ({ x: tables[zone].x, z: tables[zone].z, icon: '🎴', name: 'Card table' }), who: () => foe()[0], stop: () => { if (m && m.over) m = null; view = 'play'; } };
}
