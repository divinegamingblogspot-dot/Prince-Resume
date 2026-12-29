/* A calmer play screen, in the spirit of Genshin: only what you use every few seconds stays on screen
   (map, quest, team, the action buttons). Everything else sits behind one "More" button, grouped into
   Play, Settings and Leave. The original buttons are moved into the sheet as they are, so whatever
   they did before (sound panel, photo mode, emotes, outfit list, graphics) still works the same way. */
const GROUPS = [
  ['Play', [['.w3-emote-open', 'Emotes'], ['.w3-photo-open', 'Photo'], ['map', 'Map'], ['.w3-outfit', 'Outfit']]],
  ['Settings', [['.w3-sound', 'Sound'], ['.w3-gfx', 'Graphics'], ['.w3-full', 'Full screen'], ['.w3-ask', 'How to play']]],
  ['Leave', [['.w3-bank', 'Finish & save score'], ['.w3-close', 'Exit game']]],
];
/* a tap on these keeps the sheet open: the outfit list and the graphics switch change in place */
const STAY = '.w3-outfit, .w3-gfx';

export function tidyHud({ box, pad, touch }) {
  const el = (t, c, v) => { const e = document.createElement(t); if (c) e.className = c; if (v != null) e.textContent = v; return e; };
  box.classList.add('w3-g'); if (!touch) box.classList.add('w3-mouse');
  const open = el('button', 'w3-qbtn', '⋯'); open.type = 'button'; open.setAttribute('aria-label', 'More: emotes, photo, outfit, sound, graphics, help');
  const sheet = el('div', 'w3-qm'), shade = el('div', 'w3-qshade'), card = el('div', 'w3-qcard'), head = el('div', 'w3-qhead'), x = el('button', 'w3-qx', '✕');
  x.type = 'button'; x.setAttribute('aria-label', 'Close'); head.append(el('b', '', 'More'), x); card.append(head);
  const spots = {};
  for (const [name, items] of GROUPS) {
    const sec = el('section', 'w3-qsec'), grid = el('div', 'w3-qgrid'); sec.append(el('h3', '', name), grid); card.append(sec);
    for (const [sel, label] of items) { const tile = el('div', 'w3-qtile'); tile.dataset.for = sel; tile.hidden = true; tile.append(el('span', 'w3-qlabel', label)); grid.append(tile); spots[sel] = tile; }
  }
  sheet.append(shade, card); sheet.hidden = true; box.append(open, sheet);
  /* the map tile only opens the big map; the small round map stays on screen */
  const mapBtn = el('button', 'w3-qmap', '🗺'); mapBtn.type = 'button'; mapBtn.onclick = () => { const m = box.querySelector('.w3-mini'); if (m) m.click(); };
  spots.map.prepend(mapBtn); spots.map.hidden = false;
  const show = (on) => { sheet.hidden = !on; box.classList.toggle('w3-qopen', on); if (on) { adopt(); x.focus({ preventScroll: true }); } else open.focus({ preventScroll: true }); };
  open.onclick = () => show(sheet.hidden); x.onclick = shade.onclick = () => show(false);
  /* after a tap on a tile its own panel takes over, so the sheet steps aside */
  card.addEventListener('click', (e) => { const b = e.target.closest('button,select'); if (!b || b === x || b.closest(STAY)) return; setTimeout(() => show(false), 0); });
  sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); show(false); } });

  /* the buttons are made by different parts of the game at different moments, so they are collected as they appear */
  const adopt = () => {
    for (const sel in spots) {
      if (sel === 'map') continue; const tile = spots[sel], node = tile.querySelector(sel) || [...box.querySelectorAll(sel)].find((n) => !sheet.contains(n)); if (!node) continue;
      if (node.parentNode !== tile) tile.prepend(node); tile.hidden = !!node.hidden;
    }
    /* the old "⋯" for phones and the separate Skill pill are not needed any more: the 🔥 button does the skill */
    for (const n of box.querySelectorAll('.w3-dots, .w3-team .w3-skill')) n.classList.add('w3-gone');
    const ult = box.querySelector('.w3-team .w3-ult'); if (ult && pad) { ult.classList.add('w3-btn'); ult.dataset.act = 'burst'; pad.append(ult); }
  };
  /* "Use" only shows while there is something to use; the yellow prompt says what */
  const use = pad && pad.querySelector('[data-act=use]');
  const tick = setInterval(() => {
    adopt();
    const p = box.querySelector('.w3-prompt'); if (use) use.classList.toggle('w3-idle', !p || p.hidden);
    const ult = pad && pad.querySelector('[data-act=burst]'); if (ult) { const n = parseInt((ult.textContent.match(/(\d+)%/) || [])[1], 10); ult.style.setProperty('--fill', (Number.isFinite(n) ? n : 0) + '%'); }
  }, 300);
  adopt();
  /* on a computer or tablet the game sits inside the page: bring all of it into view once, so the action buttons are not below the fold */
  setTimeout(() => { if (getComputedStyle(box).position === 'fixed') return; const r = box.getBoundingClientRect(), by = Math.min(r.bottom - innerHeight + 10, r.top - 6); if (by > 4) scrollBy({ top: by, behavior: 'smooth' }); }, 350);
  return { open: () => show(true), close: () => show(false), isOpen: () => !sheet.hidden, stop: () => clearInterval(tick) };
}
