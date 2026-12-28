/* Controls for every 3D game: your own keys, camera speed, target lock, gamepad and vibration. One settings page, saved on this device. */
const KEY = 'mk:w3:opts', DEF = { sens: 1, pad: 1, zoom: 1, invert: false, aim: true, buzz: true, turn: true, keys: {} };
/* what the game calls each key; players may put another key on any of them */
export const ACTIONS = [['KeyW', 'Walk forward'], ['KeyS', 'Walk back'], ['KeyA', 'Walk left'], ['KeyD', 'Walk right'], ['KeyJ', 'Attack'], ['KeyK', 'Skill'], ['KeyR', 'Burst'], ['KeyQ', 'Change element'], ['KeyL', 'Dodge'], ['Space', 'Jump, glide'], ['KeyE', 'Use, talk'], ['KeyT', 'Lock on a target'], ['Digit1', 'Aiko'], ['Digit2', 'Friend 1'], ['Digit3', 'Friend 2'], ['Digit4', 'Friend 3'], ['KeyP', 'Menu'], ['KeyM', 'Map'], ['KeyH', 'Ride the stag'], ['KeyV', 'Element sight'], ['KeyC', 'Change the camera'], ['KeyG', 'Emotes'], ['KeyN', 'Speak a command']];
const SIMPLE = { drive: ['KeyW', 'KeyS', 'KeyA', 'KeyD'], city: ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'Space', 'KeyE'] };
export const keyName = (c) => (c === 'Space' ? 'Space' : c.replace(/^Key|^Digit/, '').replace(/^Arrow/, '').replace('Left', ' left').replace('Right', ' right').trim());
const num = (v, lo, hi, d) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Number(v))) : d);
/* buttons of a standard gamepad */
const PAD = { 0: 'jump', 1: 'dodge', 2: 'attack', 3: 'skill', 4: 'swap', 5: 'use', 6: 'lock', 7: 'burst', 8: 'map', 9: 'menu', 12: 'one', 13: 'three', 14: 'four', 15: 'two' };
const PADTEXT = [['Left stick', 'Walk, steer'], ['Right stick', 'Camera'], ['A / ✕', 'Jump, next line'], ['B / ○', 'Dodge, close'], ['X / □', 'Attack'], ['Y / △', 'Skill'], ['LB', 'Change element'], ['RB', 'Use, talk'], ['LT', 'Lock on a target'], ['RT', 'Burst'], ['D-pad', 'Switch friend, move in menus'], ['Start', 'Menu'], ['Select', 'Map']];

export function createControls(x) {
  const { box, mode, touch } = x; let raw = {}; try { raw = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { /* first visit */ }
  const o = { sens: num(raw.sens, .3, 3, 1), pad: num(raw.pad, .3, 3, 1), zoom: num(raw.zoom, .7, 1.6, 1), invert: !!raw.invert, aim: raw.aim !== false, buzz: raw.buzz !== false, turn: raw.turn !== false, keys: {} };
  for (const [a] of ACTIONS) if (raw.keys && /^(Key[A-Z]|Digit\d|Space|Arrow\w+|Numpad\w+|Shift\w+|Control\w+|Alt\w+|Tab|Backquote|Comma|Period|Slash|Semicolon|Quote|Bracket\w+|Minus|Equal|Enter|CapsLock)$/.test(raw.keys[a] || '')) o.keys[a] = raw.keys[a];
  let back = {};
  /* physical key -> what the game should hear. A default key whose action moved away goes quiet unless it was given something else. */
  const index = () => { back = {}; for (const [a] of ACTIONS) if (o.keys[a]) { if (!(a in back)) back[a] = null; } for (const [a] of ACTIONS) if (o.keys[a]) back[o.keys[a]] = a; };
  index();
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* private mode */ } };
  const code = (c) => (c in back ? back[c] : c), keyOf = (a) => o.keys[a] || a;
  let wait = null, waitBtn = null;
  /* returns true when the key was taken as a new setting */
  function capture(e) {
    if (!wait) return false; e.preventDefault(); const a = wait; wait = null;
    if (e.code !== 'Escape') { const other = ACTIONS.map((v) => v[0]).find((b) => b !== a && keyOf(b) === e.code), mine = keyOf(a); if (other) { if (mine === other) delete o.keys[other]; else o.keys[other] = mine; } if (e.code === a) delete o.keys[a]; else o.keys[a] = e.code; index(); keep(); }
    if (waitBtn && waitBtn.redraw) waitBtn.redraw(); return true;
  }

  /* ---------- vibration ---------- */
  let padNow = null;
  function buzz(ms, power = .6) {
    if (!o.buzz) return; try {
      if (padNow && padNow.vibrationActuator && padNow.vibrationActuator.playEffect) padNow.vibrationActuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: power, weakMagnitude: power * .7 }).catch(() => {});
      else if (navigator.vibrate && x.touch) navigator.vibrate(Math.round(ms));
    } catch (e) { /* not on this device */ }
  }

  /* ---------- gamepad ---------- */
  const held = {}, out = { x: 0, y: 0, lx: 0, ly: 0, jump: false }; let navT = 0;
  const dead = (v) => (Math.abs(v) < .16 ? 0 : (v - Math.sign(v) * .16) / .84);
  const visible = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && !e.disabled; };
  /* menus and choices are walked with the d-pad: the nearest button in that direction gets the focus */
  function screen() { const m = box.querySelector('.q-menu:not([style*="none"])') || box.querySelector('.w3-opts:not([hidden])') || box.querySelector('.px-panel:not([hidden])'); if (m) return m; const p = Array.from(box.querySelectorAll('.w3-pick')).filter(visible); return p.length ? p[0].parentNode : null; }
  function walk(root, dx, dy) {
    const all = Array.from(root.querySelectorAll('button,input,select')).filter(visible), now = root.contains(document.activeElement) ? document.activeElement : null; if (!all.length) return; if (!now) return all[0].focus();
    if (now.type === 'range' && dx) { now.value = Number(now.value) + dx * Number(now.step || 1); now.dispatchEvent(new Event('input', { bubbles: true })); return; }
    const c = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, [ax, ay] = c(now); let best = null, bd = 1e9;
    for (const e of all) { if (e === now) continue; const [bx, by] = c(e), along = (bx - ax) * dx + (by - ay) * dy, side = Math.abs((bx - ax) * dy) + Math.abs((by - ay) * dx); if (along < 4) continue; const s = along + side * 2.2; if (s < bd) { bd = s; best = e; } }
    if (best) { best.focus(); best.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
  }
  function poll(dt) {
    out.x = out.y = out.lx = out.ly = 0; out.jump = out.attack = false; if (!navigator.getGamepads) return out;
    const p = Array.from(navigator.getGamepads()).find((g) => g && g.connected && g.mapping === 'standard'); padNow = p || null; if (!p) return out;
    const root = screen(), hit = (i) => { const on = p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5), first = on && !held[i]; held[i] = on; return first; };
    const ax = dead(p.axes[0] || 0), ay = dead(p.axes[1] || 0);
    if (root) {
      const down = (i) => p.buttons[i] && p.buttons[i].pressed, dx = (down(15) || ax > .6 ? 1 : 0) - (down(14) || ax < -.6 ? 1 : 0), dy = (down(13) || ay > .6 ? 1 : 0) - (down(12) || ay < -.6 ? 1 : 0); navT -= dt;
      if (dx || dy) { if (navT <= 0) { walk(root, dx, dx ? 0 : dy); navT = .2; } } else navT = 0;
      for (const i in PAD) { if (!hit(i)) continue; if (i === '0' && root.contains(document.activeElement)) document.activeElement.click(); else if ((i === '1' || i === '9')) { if (root.classList.contains('q-menu')) x.act('close'); else if (root.classList.contains('w3-opts')) root.hidden = true; } }
      return out;
    }
    out.x = ax; out.y = ay; out.lx = dead(p.axes[2] || 0) * o.pad; out.ly = dead(p.axes[3] || 0) * o.pad * (o.invert ? -1 : 1);
    if (mode === 'drive') { const v = (i) => (p.buttons[i] ? p.buttons[i].value : 0); out.y = Math.max(-1, Math.min(1, out.y - v(7) + v(6))); if (hit(9)) x.act('menu'); return out; }
    for (const i in PAD) if (hit(i)) x.act(PAD[i]); out.jump = !!(p.buttons[0] && p.buttons[0].pressed); out.attack = !!(p.buttons[2] && p.buttons[2].pressed); return out;
  }

  /* ---------- the settings page ---------- */
  function page(body, el, btn) {
    const row = (name, text, control) => { const r = el('div', 'q-row q-opt'), t = el('div', ''); t.append(el('strong', '', name), el('span', '', text)); r.append(t, control); return r; }, head = (t, s) => { const h = el('div', 'q-head'); h.append(el('h4', '', t), el('p', '', s)); return h; };
    const slide = (k, lo, hi, label) => { const i = el('input', 'q-range'); i.type = 'range'; i.min = lo; i.max = hi; i.step = .1; i.value = o[k]; i.setAttribute('aria-label', label); i.oninput = () => { o[k] = num(i.value, lo, hi, 1); keep(); }; return i; };
    const flip = (k, label) => { const b = btn('', '', () => { o[k] = !o[k]; keep(); paint(); }), paint = () => { b.textContent = o[k] ? 'On' : 'Off'; b.className = o[k] ? 'pull' : ''; b.setAttribute('aria-pressed', String(o[k])); }; b.setAttribute('aria-label', label); paint(); return b; };
    const card = el('div', 'q-card'); body.append(head('Camera and help', 'Saved on this device. Graphics and sound have their own buttons on the game screen.'), card);
    card.append(row('Camera speed', 'Mouse and finger', slide('sens', .3, 3, 'Camera speed')), row('Camera distance', mode === 'drive' ? 'How far behind the car' : 'How far behind the player', slide('zoom', .7, 1.6, 'Camera distance')), row('Invert up and down', 'Drag up to look down', flip('invert', 'Invert up and down')));
    if (touch && x.land) { const b = btn('', '', () => { x.land.set(!x.land.on()); paint(); }), paint = () => { b.textContent = x.land.on() ? 'On' : 'Off'; b.className = x.land.on() ? 'pull' : ''; b.setAttribute('aria-pressed', String(x.land.on())); }; b.setAttribute('aria-label', 'Always landscape'); paint(); card.append(row('Always landscape', 'Off: the game follows how you hold the phone', b)); }
    if (mode !== 'drive' && mode !== 'city') card.append(row('Face enemies', 'Attacks turn to the nearest enemy when you stand still', flip('aim', 'Face enemies')), row('Camera follows the target', 'While an enemy is locked, with 🎯 or ' + keyName(keyOf('KeyT')), flip('turn', 'Camera follows the target')));
    card.append(row('Vibration', 'Phone and gamepad', flip('buzz', 'Vibration')));
    const keys = el('div', 'q-keys'), draw = () => { keys.replaceChildren(...ACTIONS.filter(([a]) => !SIMPLE[mode] || SIMPLE[mode].includes(a)).filter(([a]) => mode === 'quest' || !/^(Digit|KeyR|KeyP|KeyM)/.test(a)).map(([a, name]) => { const b = btn(wait === a ? 'on' : '', wait === a ? 'Press a key' : keyName(keyOf(a)), () => { wait = wait === a ? null : a; draw(); }), r = el('div', 'q-line'); r.append(el('span', '', name), b); return r; })); };
    waitBtn = { redraw: draw }; wait = null; draw(); body.append(head('Keyboard', 'Choose a line, then press the new key. If the key was taken, the two swap places. Escape cancels.'), keys, btn('q-more', 'Back to the standard keys', () => { o.keys = {}; index(); keep(); draw(); }));
    const pads = el('div', 'q-keys'); for (const [k, v] of PADTEXT.filter((r) => mode === 'quest' || !/Switch|Map|Burst/.test(r[1]))) { const r = el('div', 'q-line'); r.append(el('span', '', k), el('b', '', v)); pads.append(r); }
    body.append(head('Gamepad', padNow ? 'Connected: ' + padNow.id.slice(0, 40) : 'Connect one and press any button. It works at once.'), row('Stick speed', 'Right stick', slide('pad', .3, 3, 'Stick speed')), pads);
  }
  /* games without the big menu get the same page behind a small button */
  let pane_ = null;
  if (mode !== 'quest') {
    const el = (t, c, v) => { const e = document.createElement(t); if (c) e.className = c; if (v != null) e.textContent = v; return e; }, btn = (c, v, fn) => { const b = el('button', c, v); b.type = 'button'; b.onclick = fn; return b; };
    const pane = el('div', 'w3-panel w3-opts q-menu-lite'), open = btn('w3-optbtn', '⚙', () => { pane.hidden = !pane.hidden; if (!pane.hidden) { const b = el('div', 'w3-body'); pane.replaceChildren(btn('x', '✕', () => { pane.hidden = true; }), b); if (x.more) x.more(b); page(b, el, btn); } }); open.setAttribute('aria-label', 'Settings'); pane.hidden = true; pane_ = pane; box.append(open, pane);
  }
  return { o, code, capture, keyOf, name: (a) => keyName(keyOf(a)), buzz, poll, page, listening: () => !!wait, paused: () => !!pane_ && !pane_.hidden };
}
