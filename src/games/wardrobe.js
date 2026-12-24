/* The wardrobe page: outfits, hair, jewellery, colours and cloth for Aiko. Everything changes on her at once. */
import { OUTFITS } from './shop.js';
import { HAIRS, FRINGES, JEWELS, suits } from './dress.js';
import { FINISHES } from './look.js';
const TONES = ['', '#7a1636', '#101218', '#f0ebe4', '#0f4c46', '#1f3a8a', '#6b2fb3', '#c8963c', '#e58fa8'], HAIRTONES = ['', '#1a1216', '#4a2a1c', '#8a4b2a', '#e9d3a0', '#a52a3a', '#5a2a7a', '#c9ccd6'];
export function createWardrobe(c) {
  const { el, btn, save, x } = c, box = (cls, ...kids) => { const d = el('div', cls); d.append(...kids.filter(Boolean)); return d; }, head = (t, s) => box('q-head', el('h4', '', t), s ? el('p', '', s) : null);
  return (body) => {
    const st = x.style(), now = x.wearing(), lv = save.level || 1, mine = save.outfits || {}, again = () => c.show('style'), set = (k, v) => { x.restyle({ [k]: v }); again(); };
    const row = (list, on, pick) => box('q-picks', ...list.map(([id, name]) => { const b = btn(on(id) ? 'on' : '', name, () => pick(id)); b.setAttribute('aria-pressed', String(!!on(id))); return b; }));
    const dots = (list, on, pick, first) => box('q-dots', ...list.map((t) => { const b = btn(t === on ? 'on' : '', t ? '' : '↺', () => pick(t)); b.setAttribute('aria-label', t ? 'Colour ' + t : first); if (t) b.style.background = t; return b; }));
    const have = x.outfits().filter(([id, need]) => mine[id] || lv >= need), more = x.outfits().length - have.length;
    body.append(head('Outfit', more ? more + ' more to unlock by level or in the shop.' : 'You own every outfit.'), box('q-shop q-wear', ...have.map(([id]) => { const b = btn(id === now ? '' : 'pull', id === now ? '✔ Wearing' : 'Wear', () => { x.wear(id); again(); }); b.disabled = id === now; return box('q-good', c.img(c.art('wear-' + id), 'q-wearpic', OUTFITS[id][0]), el('strong', '', OUTFITS[id][0]), b); })), more ? btn('q-more', 'Open the shop', () => c.show('shop')) : null);
    body.append(head('Hair'), row(Object.entries(HAIRS), (id) => id === st.hair, (id) => set('hair', id)), row(Object.entries(FRINGES), (id) => id === st.fringe, (id) => set('fringe', id)), dots(HAIRTONES, st.hairTone || '', (t) => set('hairTone', t), 'Original hair colour'));
    const worn = new Set(st.jewels); body.append(head('Jewellery and accessories'), row(Object.entries(JEWELS), (id) => worn.has(id), (id) => { worn.has(id) ? worn.delete(id) : worn.add(id); set('jewels', [...worn]); }));
    body.append(head('Colour and cloth'), dots(TONES, st.tone || '', (t) => set('tone', t), 'Original outfit colour'), row([[-1, 'Original'], ...FINISHES.map((f, i) => [i, f])], (i) => i === (st.finish == null ? -1 : st.finish), (i) => set('finish', i)), btn('q-more', 'Back to the usual look', () => { x.restyle(null); again(); })); void suits;
  };
}
