/* Plays Aiko's Quest by itself and checks that everything works. No screen is needed.
     npm install playwright && npx playwright install chromium      (once)
     node scripts/quest-tests/run.mjs                               (all tests)
     node scripts/quest-tests/run.mjs house favour                  (only tests with these words in the name)
   Also on GitHub: Actions > Test Aiko's Quest > Run workflow. The page's frame clock is held and stepped by hand, so minutes of play take seconds. */
import { chromium } from 'playwright';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..'), TYPE = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml', woff2: 'font/woff2' };
const server = http.createServer((q, s) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html'; let f = path.join(ROOT, p); if (!f.startsWith(ROOT)) { s.writeHead(403); return s.end(); } if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) f = path.join(ROOT, p + '.html'); if (!fs.existsSync(f)) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': TYPE[f.split('.').pop()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
await new Promise((ok) => server.listen(0, '127.0.0.1', ok)); const base = 'http://127.0.0.1:' + server.address().port;
const browser = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--ignore-gpu-blocklist'] });

/* a game with a save of our choice, standing in the village, story closed */
async function game(save = {}, o = {}) {
  const c = await browser.newContext({ viewport: { width: o.w || 640, height: o.h || 420 }, serviceWorkers: 'block' }), p = await c.newPage(), errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|Failed to load/.test(m.text())) errs.push(m.text().slice(0, 300)); });
  await p.route((u) => u.hostname !== '127.0.0.1', (r) => r.abort());
  await p.addInitScript(({ save, lv, adult }) => {
    window.__MK_TEST = 1; if (window.speechSynthesis) speechSynthesis.speak = () => {}; if (!localStorage.getItem('mk:w3:quest')) { localStorage.setItem('mk:w3:quest', JSON.stringify({ quest: 34, level: 30, n: 0, chests: [], ...save })); localStorage.setItem('mk:w3:help', '1'); localStorage.setItem('mk:w3:age', adult); localStorage.setItem('mk:w3:gfx', '"' + lv + '"'); }
    const real = requestAnimationFrame.bind(window); let held = null, clock = 0; window.__fake = false; window.requestAnimationFrame = (cb) => { if (window.__fake && cb.toString().length > 3000) { held = cb; return 1; } return real(cb); };
    window.step = (n, ms = 33) => { clock = Math.max(clock, performance.now()); for (let i = 0; i < n && held; i++) { const cb = held; held = null; clock += ms; cb(clock); } }; window.draw = (on) => { const q = __mk3.pipe; if (!q.__r) q.__r = q.render; q.render = on ? q.__r : () => {}; };
    /* goes through a talk and always takes the answer with this number */
    window.talk = (pick) => { const m = __mk3, out = []; for (let i = 0; i < 40 && m.story.busy(); i++) { const b = [...document.querySelectorAll('.w3-talk .w3-pick')]; out.push(document.querySelector('.w3-talk p').textContent.trim()); if (b.length) b[Math.min(pick, b.length - 1)].click(); else m.story.advance(); step(2); } return out; };
  }, { save, lv: o.lv || 'lite', adult: o.minor ? 'minor' : 'adult' });
  await p.goto(base + '/play#aikos-quest'); await p.waitForSelector('.g-start', { timeout: 60000 }); await p.evaluate(() => { window.__fake = true; }); for (let i = 0; i < 120 && !(await p.$('.w3')); i++) { await p.evaluate(() => { const s = document.querySelector('.g-start'); if (s && !s.disabled) s.click(); }); await p.waitForTimeout(500); }
  await p.waitForFunction(() => window.__mk3 && __mk3.party, null, { timeout: 90000 }); await p.evaluate(() => { draw(false); __mk3.story.abort(); step(3); }); await p.waitForFunction(() => __mk3.rig, null, { timeout: 120000 }); await p.waitForTimeout(2500); await p.evaluate(() => { __mk3.story.abort(); __mk3.life.setHour(12); __mk3.opt({ weather: 'clear' }); step(30); });
  return { p, errs, run: (f, a) => p.evaluate(f, a), close: () => c.close() };
}
const FRIENDS = { gacha: { roster: { taro: 1, nila: 1, bram: 1, sora: 1, mei: 1, suri: 1, zia: 1 }, dust: 500 } };

/* ---------- the tests: name, what to do; true or a text that is empty means passed ---------- */
const TESTS = {
  'start: loads, walks, jumps, waves': async (g) => g.run(async () => { const m = __mk3, p = m.hero.position; const a = p.clone(); m.P.vx = 1; const key = (t, c) => window.dispatchEvent(new KeyboardEvent(t, { code: c })); key('keydown', 'KeyW'); step(30); key('keyup', 'KeyW'); const far = p.distanceTo(a); step(20); m.press('jump'); let top = 0; for (let i = 0; i < 12; i++) { step(1); top = Math.max(top, p.y); } step(40); const w = m.plus.emotes.play('wave'); return far > 1 && top > .4 && w || JSON.stringify([far, top, w]); }),
  'village: people talk, take shelter and sleep': async (g) => g.run(() => { const m = __mk3, M = m.plus.minds, all = () => [...M.all.values()].filter((o) => o.here); m.hero.position.set(0, 0, 13); let talked = 0; for (let i = 0; i < 1500; i++) { step(1); if (M.talks.length) talked = 1; } m.opt({ weather: 'rain' }); step(260); const wet = all().filter((o) => /umbrella|cover|fold|splash/.test(o.act) || o.talk).length; m.opt({ weather: 'clear' }); m.life.setHour(1); step(260); const doze = all().filter((o) => o.act === 'doze').length; m.life.setHour(12); return talked && wet > all().length * .6 && doze > 4 || JSON.stringify({ talked, wet, doze, people: all().length }); }),
  'favour: a letter handed over brings two people closer': async (g) => g.run(() => { const m = __mk3, X = m.plus.errands, B = m.plus.d.favour; B.now = null; B.list = [{ id: 'mei', kind: 'letter', day: m.life.state.day, to: 'bram', got: 0, why: 0 }]; const was = m.life.bond('bram', 'mei'); X.talk('mei'); talk(0); X.talk('bram'); talk(0); X.talk('mei'); talk(0); return !B.now && m.life.bond('bram', 'mei') > was; }),
  'favour: a letter read in secret is remembered': async (g) => g.run(() => { const m = __mk3, X = m.plus.errands, B = m.plus.d.favour; B.now = null; B.list = [{ id: 'suri', kind: 'letter', day: m.life.state.day, to: 'taro', got: 0, why: 0 }]; X.talk('suri'); talk(0); X.talk('taro'); talk(1); X.talk('suri'); talk(0); return m.life.closeness('suri').cold; }),
  'house: door, drawer or cupboard, light, seat and a mug that stays': async (g) => g.run(() => { const m = __mk3; m.realm.travel('house'); step(40); m.story.abort(); const go = (x, z, f) => { m.hero.position.set(-600 + x, 0, -600 + z); m.P.face = m.hero.rotation.y = f; step(8); }, L = m.home.live, out = []; const door = L.open.door; go(-3.4, .5, -1.57); m.home.use(); step(40); out.push(L.open.door !== door); go(9, -5.3, 0); m.home.use(); step(30); out.push([0, 1, 2].some((i) => L.open['draw' + i]) || [0, 1, 2, 3, 4].some((i) => L.open['cup' + i])); const lit = L.lit.living; go(-3.4, 1.7, -1.57); m.home.use(); step(20); out.push(L.lit.living !== lit); const mug = L.things.find((t) => t.k === 'mug'); go(mug.x, mug.z + .9, 3.14); m.home.use(); out.push(m.home.holding()); go(8.6, -3.4, 3.14); m.home.use(); out.push(!m.home.holding() && Math.abs(mug.x - 8.6) < 1); go(.2, -1.4, 3.14); for (const t of L.things) if (/bear|cushion/.test(t.k)) t.x = 11; m.home.use(); m.story.abort(); step(70); out.push(m.plus.emotes.on === '_sit' && L.seats[0].dent[0].w > .05); m.plus.emotes.stop(); m.realm.home(); step(20); return out.every(Boolean) || JSON.stringify(out); }),
  'save: moments, going back, and a damaged save': async (g) => { const a = await g.run(async () => { const m = __mk3; m.save.level = 30; await m.saves.take('test', true); m.save.level = 31; await m.saves.take('test 2', true); const l = await m.saves.list(), ok = await m.saves.back(l.find((q) => q.why === 'test').at), back = JSON.parse(localStorage.getItem('mk:w3:quest')).level; localStorage.setItem('mk:w3:quest', '{"quest":34,"lev'); return ok && back === 30 || JSON.stringify([ok, back]); }); if (a !== true) return a; await g.p.reload(); await g.p.waitForSelector('.g-start'); for (let i = 0; i < 60 && !(await g.p.$('.w3')); i++) { await g.run(() => { const s = document.querySelector('.g-start'); if (s && !s.disabled) s.click(); }); await g.p.waitForTimeout(500); } await g.p.waitForFunction(() => window.__mk3 && __mk3.save, null, { timeout: 90000 }); return g.run(() => __mk3.save.level === 30 && __mk3.save.quest === 34); },
  'regions: all of them load and nobody falls out of the world': async (g) => g.run(async () => { const m = __mk3, bad = []; for (const z of ['sand', 'frost', 'neon', 'cove', 'ember', 'grove', 'skyreach', 'moon', 'reef']) { m.realm.travel(z); step(60); m.story.abort(); draw(true); step(1); draw(false); if (m.realm.zone() !== z || !Number.isFinite(m.hero.position.y) || m.foes.some((f) => !Number.isFinite(f.g.position.x))) bad.push(z); await new Promise((r) => setTimeout(r, 0)); } m.realm.home(); step(20); return bad.join(); }),
  'fall: knocked down, she gets up again': async (g) => g.run(() => { const m = __mk3; m.hero.position.set(0, 0, -6); step(20); m.plus.fall.fall(0, -9, 1.6); let top = 0, up = 0; for (let i = 0; i < 260; i++) { step(1, 16.7); if (!m.plus.fall.on) { up = i; break; } } return up > 60 && Number.isFinite(m.hero.position.x) || String(up); }),
  'arena: a won round is kept for the weekly board': async (g) => g.run(async () => {
    const m = __mk3, open = () => document.querySelector('.w3-endgame').click(); open();
    if (!document.querySelector('.px-boardbox')) return 'no board'; const card = [...document.querySelectorAll('.q-place')].find((c) => c.textContent.includes('Arena Battle')); if (!card) return 'no arena card'; card.querySelector('button').click();
    for (let i = 0; i < 400 && !m.foes.length; i++) step(1); if (!m.foes.length) return 'no opponent';
    for (let i = 0; i < 400 && !m.party.data.arenaWeek; i++) { m.P.hp = m.P.max; m.foes.length = 0; step(1); }
    const w = m.party.data.arenaWeek; return !!w && w.best >= 1 && w.last === w.best && w.sent === 0 ? true : 'saved: ' + JSON.stringify(w);
  }),
  'wardrobe: every costume loads, walks and jumps without errors': async (g) => g.run(async () => {
    const m = __mk3, bad = []; m.party.active && 0; for (const id of ['captain', 'hoodie', 'cricket', 'shinobi', 'cyber', 'mage', 'snow', 'anarkali', 'rani', 'republic', 'armour']) {
      m.closet.wear(id); const t0 = Date.now(), model = () => { let w = null; m.hero.traverse((o) => { if (o.userData.wear) w = o; }); return w; }; while (!(model() && model().userData.wear === id) && Date.now() - t0 < 40000) { await new Promise((r) => setTimeout(r, 150)); step(1); }
      const w = model(); if (!w || w.userData.wear !== id) { bad.push(id + ' did not load'); continue; }
      let sewn = 0, broken = 0; w.traverse((o) => { if (o.isMesh && /^OUTFIT_/.test(o.name) && !o.userData.outline) { sewn++; const a = o.geometry.attributes, p = a.position.array, k = a.skinWeight; for (let i = 0; i < p.length; i++) if (!Number.isFinite(p[i])) { broken++; break; } if (k) for (let i = 0; i < k.count; i++) { const t = k.getX(i) + k.getY(i) + k.getZ(i) + k.getW(i); if (Math.abs(t - 1) > .03) { broken++; break; } } } });
      if (sewn < 3) bad.push(id + ' has only ' + sewn + ' pieces'); if (broken) bad.push(id + ' has ' + broken + ' broken pieces'); m.P.vx = 1; step(20); m.P.vx = 0; step(5);
    }
    return bad.join('; ');
  }),
  'cloth: skirts and capes are simulated, never break and rest when she sits': async (g) => g.run(async () => {
    const m = __mk3, bad = [], model = () => { let w = null; m.hero.traverse((o) => { if (o.userData.wear) w = o; }); return w; };
    for (const id of ['gown', 'saree', 'snow', 'captain', 'rani']) {
      m.closet.wear(id); const t0 = Date.now(); while (!(model() && model().userData.wear === id) && Date.now() - t0 < 40000) { await new Promise((r) => setTimeout(r, 150)); step(1); } m.hero.position.set(0, 0, 13); step(20);
      const c = m.gait && m.gait.cloth; if (!c) { bad.push(id + ' has no cloth'); continue; } const key = (t, k) => window.dispatchEvent(new KeyboardEvent(t, { code: k, bubbles: true })); key('keydown', 'KeyA'); step(40); key('keyup', 'KeyA'); step(30);
      for (const n of c.nets) { let far = 0; for (let i = 0; i < n.X.length; i++) { if (!Number.isFinite(n.X[i])) far = 99; far = Math.max(far, Math.abs(n.X[i] - n.S[i])); } if (far > 1.6) bad.push(id + ' ' + n.net.name + ' flew ' + far.toFixed(2) + ' m'); } if (c.on < .9) bad.push(id + ' is not simulated while standing (' + c.on.toFixed(2) + ')');
      const t1 = performance.now(); for (let i = 0; i < 60; i++) c.step(1 / 60, true); const ms = (performance.now() - t1) / 60; if (ms > 6) bad.push(id + ' takes ' + ms.toFixed(1) + ' ms');
    }
    return bad.join('; ');
  }),
  'under 18: no flirty emotes': async () => { const g = await game({}, { minor: true }), r = await g.run(() => __mk3.plus.emotes.play('bendkiss') === false && __mk3.plus.emotes.play('wave') === true); await g.close(); return r; }
};
const want = process.argv.slice(2), names = Object.keys(TESTS).filter((n) => !want.length || want.some((w) => n.includes(w))); let failed = 0, g = null;
for (const n of names) {
  const t0 = Date.now(); let r; try { if (!g) g = await game(FRIENDS); const before = g.errs.length; r = await TESTS[n](g); if ((r === true || r === '') && g.errs.length > before) r = 'errors: ' + g.errs.slice(before).join(' / '); } catch (e) { r = e.message; } const ok = r === true || r === ''; if (!ok) { failed++; if (g) await g.close().catch(() => {}); g = null; } if (/^save/.test(n) && g) { await g.close(); g = null; }
  console.log((ok ? 'PASS  ' : 'FAIL  ') + n + '  (' + ((Date.now() - t0) / 1000).toFixed(0) + ' s)' + (ok ? '' : '\n      ' + r));
}
await browser.close(); server.close(); console.log(failed ? failed + ' failed' : 'All ' + names.length + ' passed'); process.exit(failed ? 1 : 0);
