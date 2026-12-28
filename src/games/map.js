/* Guidance for Aiko's Quest: the objective arrow, the "what can I do here" button, the minimap, the world map and the how-to card. */
import { hill } from './hill.js';
import { LANGS, lang, setLang, tr } from './plus/lang.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const ARROWS = ['↑', '↖', '←', '↙', '↓', '↘', '→', '↗'];
const PLACES = [[0, 0, 'Village', 16], [-24, -20, 'Old tower'], [0, -48, 'Titan field'], [-34, 22, 'Ruins'], [2, -24, 'Shrine gate'], [28, -20, 'Blossom grove']];

export function createGuide(x) {
  const { box, hero, foes, story, ZONES, store, press } = x;
  const guide = el('div', 'w3-guide'), prompt = el('button', 'w3-prompt'), mini = el('canvas', 'w3-mini'), big = el('div', 'w3-map'), help = el('div', 'w3-help'), ask = el('button', 'w3-ask', '?');
  const tagBox = el('div', 'w3-tags'), tagEls = [], at3 = x.cam.position.clone();
  prompt.type = ask.type = 'button'; mini.width = mini.height = 200; prompt.hidden = big.hidden = help.hidden = true;
  mini.title = 'Open the map (M)'; mini.setAttribute('role', 'button'); mini.setAttribute('aria-label', 'Open the map'); ask.setAttribute('aria-label', 'How to play');
  box.append(tagBox, guide, prompt, mini, big, help, ask);
  prompt.onpointerdown = (e) => { e.preventDefault(); press('use'); };

  const rows = [['Move', 'Drag the round stick, or W A S D'], ['Look around', 'Drag on the screen'], ['Find people', 'Their names float above them. Or open the map and tap a name to go there'], ['Talk, open, start', 'When a yellow button appears, tap it (or press E)'], ['Fight', '⚔️ attack (J) · 🔥 skill (K) · Dodge (L). Leave the marked ground before it fills up'], ['Endgame', 'Tap ⚔ Endgame, or walk to a gate: Abyss west, Arena east, bosses south'], ['Lock on', 'Tap 🎯 (or press T) to keep one enemy in view. Again for the next one'], ['Your own controls', 'Menu, then Settings: keys, gamepad, camera speed, vibration'], ['Story', 'Follow the arrow and the golden marker'], ['Map', 'Tap the small map (or press M) to travel'], ['Ride and glide', 'Tap 🦌 (or H) to call the stag. Jump into a green wind column and hold Jump to fly'], ['Element sight', 'Tap 👁 (or V) to see hidden things around you'], ['Strong blow', 'Hold ⚔️ (or J), then let go'], ['Safety', 'Enemies cannot follow you into the village']];
  const talk = el('div', 'px-choice w3-langs'), langs = () => talk.replaceChildren(...LANGS.map(([id, name]) => { const b = el('button', lang() === id ? 'pull' : '', name); b.type = 'button'; b.setAttribute('aria-pressed', String(lang() === id)); b.onclick = () => setLang(id).then(langs); return b; })); talk.setAttribute('role', 'group'); talk.setAttribute('aria-label', 'Language'); langs();
  const ok = el('button', 'w3-next', 'Start exploring'); ok.type = 'button'; ok.onclick = () => { help.hidden = true; store.set('mk:w3:help', 1); };
  help.append(el('b', '', 'How to play'), ...rows.map(([a, b]) => { const p = el('p'); p.append(el('strong', '', a + ': '), document.createTextNode(b)); return p; }), ok); help.children[0].after(talk);
  ask.onclick = () => { help.hidden = !help.hidden; };

  const canvas = el('canvas', 'w3-map-view'), list = el('div', 'w3-map-list'), crowd = el('div', 'w3-map-list'), shut = el('button', 'w3-next', 'Close map'); canvas.width = canvas.height = 600; shut.type = 'button';
  big.append(el('b', '', 'World map'), canvas, el('p', '', 'People here. Tap a name to go to them.'), crowd, el('p', '', 'Travel'), list, shut);
  const open = (on) => { big.hidden = !on; if (!on) return; draw(canvas, true);
    const near = nearest(), gates = x.gates(); crowd.previousSibling.hidden = !near.length; crowd.replaceChildren(...near.map((f) => { const b = el('button', 'w3-pick w3-go', '💬 ' + f.name + ' · ' + Math.round(f.d) + ' m'); b.type = 'button'; b.onclick = () => { if (x.go(f.id)) open(false); }; return b; }), ...gates.map((o) => { const b = el('button', 'w3-pick w3-go w3-gate', o.icon + ' ' + o.name); b.type = 'button'; b.onclick = () => { if (x.goGate(o.id)) open(false); }; return b; })); list.replaceChildren(...Object.entries(ZONES).map(([id, z]) => { const b = el('button', 'w3-pick', z.name); b.type = 'button'; b.disabled = id === x.zone(); b.onclick = () => { if (x.travel(id)) open(false); }; return b; })); };
  shut.onclick = () => open(false); mini.onclick = () => open(true);

  let data = { mark: null };
  const nearest = () => x.people().map((f) => ({ ...f, d: Math.hypot(f.p.x - hero.position.x, f.p.z - hero.position.z) })).sort((a, b) => a.d - b.d);
  /* a name above each person nearby, drawn over trees and walls so nobody is hard to find */
  function tags() {
    const show = x.quiet() || !big.hidden ? [] : nearest().filter((f) => f.d < 55).slice(0, 6).concat(x.gates().map((o) => ({ name: o.name, icon: o.icon, p: { x: o.x, y: 3.2, z: o.z }, d: Math.hypot(o.x - hero.position.x, o.z - hero.position.z) })).filter((o) => o.d < 48)), W = box.clientWidth, H = box.clientHeight;
    let any = false;
    for (let i = 0; i < Math.max(show.length, tagEls.length); i++) {
      const f = show[i]; let e = tagEls[i]; if (!e) tagBox.append(e = tagEls[i] = el('div', 'w3-tag'));
      if (f) at3.set(f.p.x, f.p.y + 2.3 + hill(f.p.x, f.p.z), f.p.z).project(x.cam);
      const seen = f && at3.z < 1 && Math.abs(at3.x) < .98 && Math.abs(at3.y) < 1.05; e.hidden = !seen; if (!seen) continue; any = true;
      const text = (f.icon || '💬') + ' ' + tr(f.name) + (f.d > 6 ? ' · ' + Math.round(f.d) + ' m' : ''); if (e.textContent !== text) e.textContent = text;
      e.classList.toggle('near', f.d <= 3.4); e.style.transform = 'translate(' + ((at3.x + 1) / 2 * W).toFixed(1) + 'px,' + Math.max(26, (1 - at3.y) / 2 * H).toFixed(1) + 'px) translate(-50%,-100%)';
    }
    /* nobody in view: point to the closest person from the edge of the screen */
    if (!any && show.length) { const f = show[0], e = tagEls[0], left = at3.set(f.p.x, f.p.y + 1.2, f.p.z).applyMatrix4(x.cam.matrixWorldInverse).x < 0, text = (left ? '◀ ' : '') + (f.icon || '💬') + ' ' + tr(f.name) + ' · ' + Math.round(f.d) + ' m' + (left ? '' : ' ▶');
      e.hidden = false; e.classList.remove('near'); if (e.textContent !== text) e.textContent = text; e.style.transform = 'translate(' + (left ? 10 : W - 10) + 'px,' + (H - 155) + 'px) translate(' + (left ? '0' : '-100%') + ',-50%)'; }
  }
  function draw(cv, labels) {
    const g = cv.getContext('2d'), W = cv.width, id = x.zone(), z = ZONES[id], range = labels ? 76 : 42, cx = labels ? z.x : hero.position.x, cz = labels ? z.z : hero.position.z, k = W / 2 / range;
    const at = (p) => [W / 2 + (p.x - cx) * k, W / 2 + (p.z - cz) * k], u = W / 200;
    const dot = (p, color, r) => { const [a, b] = at(p); g.fillStyle = color; g.beginPath(); g.arc(a, b, r * u, 0, 6.29); g.fill(); };
    g.clearRect(0, 0, W, W); g.save(); g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, 6.29); g.clip(); g.fillStyle = '#0d1430'; g.fillRect(0, 0, W, W);
    const c = at(z); g.fillStyle = id === 'home' ? '#3f7a45' : z.ground || '#5a4a3a'; g.beginPath(); g.arc(c[0], c[1], (id === 'home' ? 74 : 50) * k, 0, 6.29); g.fill();
    if (id === 'home') { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = u * 1.5; g.setLineDash([4 * u, 4 * u]); g.beginPath(); g.arc(c[0], c[1], 16 * k, 0, 6.29); g.stroke(); g.setLineDash([]);
      for (const [px, pz, name] of PLACES) { dot({ x: px, z: pz }, '#e8e0c8', 2); if (labels) { const [a, b] = at({ x: px, z: pz }); g.fillStyle = '#fff'; g.font = 'bold ' + 7 * u + 'px system-ui'; g.textAlign = 'center'; g.fillText(name, a, b - 5 * u); } } }
    for (const p of x.chests()) dot(p, '#ffb22e', 3);
    /* cooking pots, fishing, trials, totems, camps, the shrine */
    g.textAlign = 'center'; g.textBaseline = 'middle'; for (const m of x.marks()) { const [a, b] = at(m); if (Math.hypot(a - W / 2, b - W / 2) > W / 2 - 6 * u) continue; g.font = (labels ? 9 : 13) * u + 'px system-ui'; g.fillStyle = '#fff'; g.fillText(m.icon, a, b); } g.textBaseline = 'alphabetic';
    for (const f of x.people()) { dot(f.p, '#0b2a3a', 4.4); dot(f.p, '#6ee7ff', 3.2); if (labels) { const [a, b] = at(f.p); g.font = 'bold ' + 5.6 * u + 'px system-ui'; g.textAlign = 'center'; g.lineWidth = 2 * u; g.strokeStyle = '#0b1230'; g.strokeText(f.name, a, b + 9 * u); g.fillStyle = '#aef1ff'; g.fillText(f.name, a, b + 9 * u); } }
    for (const o of x.gates()) { dot(o, '#ffffff', 5); dot(o, o.c, 4); if (labels) { const [a, b] = at(o); g.font = 'bold ' + 6 * u + 'px system-ui'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(o.name, a, b - 7 * u); } }
    for (const f of foes) dot(f.g.position, '#ff4d5e', f.kind === 'boss' || f.kind === 'queen' ? 6 : 2.6);
    g.restore();
    if (data.mark) { let [a, b] = at(data.mark); const dx = a - W / 2, dy = b - W / 2, d = Math.hypot(dx, dy), max = W / 2 - 8 * u; if (d > max) { a = W / 2 + dx / d * max; b = W / 2 + dy / d * max; } g.fillStyle = '#ffd166'; g.strokeStyle = '#000'; g.lineWidth = u; g.beginPath(); g.moveTo(a, b - 7 * u); g.lineTo(a + 5 * u, b); g.lineTo(a, b + 7 * u); g.lineTo(a - 5 * u, b); g.closePath(); g.fill(); g.stroke(); }
    const [a, b] = at(hero.position); g.save(); g.translate(a, b); g.rotate(Math.PI - hero.rotation.y); g.fillStyle = '#fff'; g.strokeStyle = '#ff4fa0'; g.lineWidth = 2 * u; g.beginPath(); g.moveTo(0, -7 * u); g.lineTo(5 * u, 6 * u); g.lineTo(-5 * u, 6 * u); g.closePath(); g.fill(); g.stroke(); g.restore();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2 * u; g.beginPath(); g.arc(W / 2, W / 2, W / 2 - 2, 0, 6.29); g.stroke();
  }

  return {
    tags,
    key(code) { if (code === 'KeyM') open(big.hidden); if (code === 'Escape') { open(false); help.hidden = true; } },
    step(yaw) {
      data = x.data();
      let line = data.text ? '➤ ' + data.text : '';
      if (line && data.mark) { const dx = data.mark.x - hero.position.x, dz = data.mark.z - hero.position.z, d = Math.hypot(dx, dz), a = Math.atan2(dx, dz) - yaw, i = ((Math.round(a / (Math.PI / 4)) % 8) + 8) % 8; line += d < 3 ? '  · here' : '  ' + ARROWS[i] + ' ' + Math.round(d) + ' m'; }
      if (guide.textContent !== line) guide.textContent = line;
      const hint = story.busy() ? null : data.hint; prompt.hidden = !hint; if (hint) { const text = hint + (matchMedia('(pointer:fine)').matches ? '  (E)' : ''); if (prompt.textContent !== text) prompt.textContent = text; }
      if (!story.cine() && !store.get('mk:w3:help') && !box.querySelector('.w3-age')) help.hidden = false;
      draw(mini, false);
    }
  };
}
