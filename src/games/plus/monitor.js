/* Two views for testers, off unless switched on: numbers about the picture (F3), and what bodies and minds are doing (F4). Also a short test the game
   runs on itself. Nothing here is drawn or measured while both are off. */
import * as THREE from 'three';
import { el, btn, box as div } from './kit.js';

const KEY = 'mk:w3:monitor'; let on = { numbers: false, bodies: false }; try { Object.assign(on, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* first visit */ }
export function createMonitor(x) {
  const { box, renderer, scene, pipe, cam, hero } = x, panel = el('div', 'px-monitor'), text = el('pre', ''), can = el('canvas', ''); can.width = 240; can.height = 56; panel.append(can, text); panel.hidden = true; box.append(panel); const g = can.getContext('2d'), N = 120, ring = new Float32Array(N); let at = 0, next = 0, helpers = new Map(), calls = 0, tris = 0, worst = 0, seen = 0;
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(on)); } catch (e) { /* private mode */ } }, set = (k, v) => { on[k] = v == null ? !on[k] : !!v; keep(); if (k === 'bodies' && !on.bodies) clear(); if (k === 'numbers') renderer.info.autoReset = !on.numbers; };
  function clear() { for (const h of helpers.values()) { scene.remove(h.s); h.s.dispose(); h.tag.remove(); } helpers.clear(); }
  if (on.numbers) renderer.info.autoReset = false;
  const people = () => { const M = x.minds(), l = [{ id: 'aiko', g: hero, gait: x.gait(), model: x.model() }]; if (M) for (const m of M.all.values()) if (m.here && m.n.m && m.n.g.position.distanceTo(hero.position) < 12) l.push({ id: m.id, g: m.n.g, gait: m.n.m.gait, model: m.n.m.model, m }); return l.slice(0, 6); }, v = new THREE.Vector3();
  function bodies() {
    const now = people(), ids = new Set(now.map((p) => p.id)); for (const [id, h] of helpers) if (!ids.has(id) || !h.s.parent) { scene.remove(h.s); h.s.dispose(); h.tag.remove(); helpers.delete(id); }
    for (const p of now) { if (!p.model || !p.gait || !p.gait.debug) continue; let h = helpers.get(p.id); if (!h) { const s = new THREE.SkeletonHelper(p.model); s.material.depthTest = false; s.material.transparent = true; s.renderOrder = 20; const tag = el('div', 'px-tag3'); box.append(tag); scene.add(s); helpers.set(p.id, h = { s, tag }); }
      const D = p.gait.debug, f = (n) => (n == null ? '-' : n.toFixed(2)), pins = Object.values(D.pins).filter((q) => q.on).length; h.tag.textContent = p.id + '\n' + (D.recorded > .5 ? 'recorded ' + Math.round(D.recorded * 100) + '%' : D.stance > .5 ? 'pose' : D.speed > .1 ? 'drawn step' : D.habit) + '  ' + f(D.speed) + ' m/s\nfeet held ' + pins + '  off balance ' + f(Math.hypot(...D.error) * 100) + ' cm' + (p.m ? '\n' + (p.m.talk ? 'talking' : p.m.act || 'at ease') + '  mood ' + f(p.m.joy) + (p.m.why ? ' (' + p.m.why + ')' : '') : '');
      v.copy(p.g.position); v.y += 2.3; v.project(cam); const vis = v.z < 1; h.tag.style.display = vis ? '' : 'none'; if (vis) h.tag.style.transform = 'translate(' + Math.round((v.x * .5 + .5) * box.clientWidth) + 'px,' + Math.round((-v.y * .5 + .5) * box.clientHeight) + 'px)'; }
  }
  /* ---------- the game tests itself ---------- */
  const TESTS = [
    ['Graphics card answers', () => { const gl = renderer.getContext(); return !gl.isContextLost() && gl.getError() === 0; }], ['Aiko is loaded', () => !!x.model() && !!x.gait()], ['Recorded movement is loaded', () => x.gait().debug.recorded != null], ['Everybody stands on the ground', () => people().every((p) => Number.isFinite(p.g.position.x + p.g.position.y + p.g.position.z))],
    ['Things obey gravity', () => { const w = x.physics(); return !w || w.world.bodies.every((b) => Number.isFinite(b.position.x + b.position.y)); }], ['The save can be written and read', () => { x.keep(); const s = JSON.parse(localStorage.getItem('mk:w3:quest')); return s && s.level === x.save.level; }], ['Moments can be kept', async () => { const l = await x.saves().list(); return Array.isArray(l); }], ['Sound is awake', () => x.audio.listening()],
    ['She can walk', async (w) => { const p = hero.position.clone(); x.walk(true); await w(900); x.walk(false); return hero.position.distanceTo(p) > .5; }], ['She can jump', async (w) => { x.press('jump'); let top = 0; for (let i = 0; i < 8; i++) { await w(60); top = Math.max(top, hero.position.y); } await w(900); return top > .3; }], ['She can wave', async (w) => { const ok = x.emotes().play('wave'); await w(700); const on2 = x.emotes().on === 'wave'; x.emotes().stop(); return ok && on2; }], ['The picture is quick enough', () => fps() > 24], ['No errors so far', () => x.errors() === 0]
  ];
  const fps = () => { let s = 0, n = 0; for (const q of ring) if (q) { s += q; n++; } return n ? 1000 / (s / n) : 0; }, sleep = (ms) => new Promise((r) => setTimeout(r, ms)); let testing = false;
  async function test(show) { if (testing) return []; testing = true; const was = { ...on }; const out = []; for (const [name, f] of TESTS) { let ok = false; try { ok = !!(await f(sleep)); } catch (e) { ok = false; } out.push([name, ok]); if (show) show(out); } testing = false; on = was; return out; }
  function page(body, close) {
    const flip = (k, l) => { const b = btn('', '', () => { set(k); p(); }), p = () => { b.textContent = on[k] ? 'On' : 'Off'; b.className = on[k] ? 'pull' : ''; b.setAttribute('aria-pressed', String(on[k])); }; b.setAttribute('aria-label', l); p(); return b; }, row = (n, t, c) => div('q-row q-opt', div('', el('strong', '', n), el('span', '', t)), c), card = el('div', 'q-card');
    const run = btn('pull', 'Start', () => { close(); const list = el('div', 'px-test'); box.append(list); test((o) => list.replaceChildren(el('b', '', 'Test ' + o.filter((q) => q[1]).length + '/' + TESTS.length), ...o.map(([n, ok]) => el('span', ok ? 'ok' : 'bad', (ok ? '✓ ' : '✗ ') + n)))).then(() => setTimeout(() => list.remove(), 9000)); });
    body.append(div('q-head', el('h4', '', 'For testers'), el('p', '', 'Leave these off for normal play.')), card); card.append(row('Numbers', 'Pictures a second, parts drawn, memory. Key F3', flip('numbers', 'Numbers')), row('Bodies and minds', 'Bones, held feet, balance and moods. Key F4', flip('bodies', 'Bodies and minds')), row('Test the game', 'Aiko walks, jumps and waves by herself for ten seconds', run));
  }
  return {
    page, set, test, get on() { return on; }, fps,
    /* before drawing: the counters start again, so that all passes of one picture are added up */
    begin() { if (on.numbers) renderer.info.reset(); }, end() { if (on.numbers) { calls = renderer.info.render.calls; tris = renderer.info.render.triangles; } },
    frame(ms) {
      ring[at] = ms; at = (at + 1) % N; panel.hidden = !on.numbers; if (on.bodies) bodies(); if (!on.numbers) return; if (ms > worst) { worst = ms; seen = 60; } else if (--seen < 0) worst *= .97; if (--next > 0) return; next = 6; const list = Array.from(ring).filter(Boolean).sort((a, b) => a - b), low = list[Math.floor(list.length * .99)] || 0, i = renderer.info.memory, mem = performance.memory, s = renderer.getDrawingBufferSize(new THREE.Vector2());
      g.clearRect(0, 0, 240, 56); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(0, 56 - 16.7 * 1.1, 240, 1); g.fillRect(0, 56 - 33.3 * 1.1, 240, 1); for (let k = 0; k < N; k++) { const q = ring[(at + k) % N], h = Math.min(56, q * 1.1); g.fillStyle = q < 18 ? '#7fe0a0' : q < 34 ? '#ffd166' : '#ff7a7a'; g.fillRect(k * 2, 56 - h, 2, h); }
      text.textContent = Math.round(fps()) + ' pictures/s   slowest 1%: ' + Math.round(1000 / (low || 1)) + '\n' + pipe.level + '  ' + s.x + '×' + s.y + '\nparts ' + calls + '   triangles ' + (tris / 1000).toFixed(0) + 'k\nshapes ' + i.geometries + '   pictures ' + i.textures + '   programs ' + (renderer.info.programs || []).length + (mem ? '\nmemory ' + Math.round(mem.usedJSHeapSize / 1048576) + ' MB' : '') + (x.minds() ? '\npeople ' + [...x.minds().all.values()].filter((m) => m.here).length + '   talks ' + x.minds().talks.length : '');
    }, dispose() { clear(); panel.remove(); }
  };
}
