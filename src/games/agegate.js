/* Asked once, when Aiko's Quest first opens. It is self-declared, so it cannot prove anyone's age; it only
   switches romance off for players who say they are under 18. Only the answer's band is stored, never the date. */
import { AGE } from './conf.js';
const KEY = 'mk:w3:age';
const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
export function loadAge() { const v = read(); AGE.minor = v === 'minor'; return v === 'minor' || v === 'adult'; }

export function askAge(box, done) {
  if (loadAge()) return done && done();
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const veil = make('div', 'w3-age'), card = make('form', 'w3-age-card'), month = make('select'), year = make('select'), go = make('button', '', 'Start'), row = make('div', 'w3-age-row');
  const now = new Date(), add = (sel, value, label) => { const o = make('option', '', label); o.value = value; sel.appendChild(o); };
  add(month, '', 'Month'); ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].forEach((m, i) => add(month, i, m));
  add(year, '', 'Year'); for (let y = now.getFullYear(); y >= now.getFullYear() - 100; y--) add(year, y, y);
  month.required = year.required = true; month.setAttribute('aria-label', 'Birth month'); year.setAttribute('aria-label', 'Birth year');
  row.append(month, year); card.append(make('h3', '', 'When were you born?'), make('p', '', 'We use this to set up the game for you. We keep the answer on this device, not the date.'), row, go); veil.appendChild(card); box.appendChild(veil);
  card.addEventListener('submit', (e) => {
    e.preventDefault(); if (month.value === '' || year.value === '') return;
    /* count a birth month as passed only once it is over, so nobody is rounded up */
    const age = now.getFullYear() - Number(year.value) - (now.getMonth() <= Number(month.value) ? 1 : 0);
    AGE.minor = age < 18; try { localStorage.setItem(KEY, AGE.minor ? 'minor' : 'adult'); } catch (err) { /* private mode: ask again next time */ }
    veil.remove(); if (done) done();
  });
}
