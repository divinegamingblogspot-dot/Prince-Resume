import { chromium } from 'playwright';
/* the page's frame callback is held back and driven by hand, with drawing switched off, so minutes of play take seconds */
export async function fastBoot({ quest = 0, extra = {}, w = 900, h = 640, mobile = false, adult = 'adult' } = {}) {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--ignore-gpu-blocklist'] });
  const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block', hasTouch: mobile, isMobile: mobile }), p = await c.newPage(), errs = [];
  p.on('pageerror', (e) => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await p.route((u) => u.hostname !== '127.0.0.1', (r) => { const cfg = globalThis.GAMECFG; if (cfg && /rest\/v1\/games\?/.test(r.request().url())) return r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify([{ slug: 'aikos-quest', title: 'Aiko\'s Quest', tagline: '', speed: 1, max_score: 1e6, category: '3d', config: cfg }]) }); return r.abort(); });
  await p.addInitScript(({ quest, extra, adult }) => {
    window.__MK_TEST = 1; window.speechSynthesis && (speechSynthesis.speak = () => {});
    if (!localStorage.getItem('mk:w3:quest')) { localStorage.setItem('mk:w3:quest', JSON.stringify({ quest, level: 3, n: 0, chests: [], ...extra })); localStorage.setItem('mk:w3:help', '1'); localStorage.setItem('mk:w3:age', adult); localStorage.setItem('mk:w3:gfx', '"lite"'); }
    const real = window.requestAnimationFrame.bind(window); let held = null, clock = 0; window.__fake = false;
    window.requestAnimationFrame = (cb) => { if (window.__fake && cb.toString().length > 3000) { held = cb; return 1; } return real(cb); };
    window.__step = (n, ms = 50) => { clock = Math.max(clock, performance.now()); for (let i = 0; i < n && held; i++) { const cb = held; held = null; clock += ms; cb(clock); } return !!held; };
    window.__draw = (on) => { const q = __mk3.pipe; if (!q.__r) q.__r = q.render; q.render = on ? q.__r : () => {}; };
    /* a simple player: reads on, picks the first answer, walks to the marker, hits whatever is near */
    window.__bot = (secs, o = {}) => { const m = __mk3, log = o.log || []; for (let t = 0; t < secs * 20; t++) {
      if (o.until && o.until(m)) return t / 20; if (!o.mortal) m.P.hp = m.P.max;
      const pick = document.querySelector('.w3-pick:not(.w3-go)'); if (m.story.cine() && pick && pick.closest('.w3-talk')) { log.push('? ' + document.querySelector('.w3-talk p').textContent.slice(0, 60)); const all = [...document.querySelectorAll('.w3-talk .w3-pick')]; (all[o.pick || 0] || all[0]).click(); }
      else if (m.story.busy()) { if (t % 8 === 0) { const who = document.querySelector('.w3-talk b').textContent; log.push(who + ': ' + document.querySelector('.w3-talk p').textContent.slice(0, 50)); m.story.advance(); } }
      else { const f = m.foes.filter((f) => m.party.active() || Math.hypot(f.g.position.x, f.g.position.z) >= 0).sort((a, b) => a.g.position.distanceTo(m.hero.position) - b.g.position.distanceTo(m.hero.position))[0], g = m.party.active() || m.realm.zone() !== 'home' ? null : m.saga.guide().mark;
        const safe = m.realm.zone() === 'home' && !m.party.active() && Math.hypot(m.hero.position.x, m.hero.position.z) < 34, near = f && !safe && f.g.position.distanceTo(m.hero.position) < 22, goal = near ? f.g.position : g || (f && f.g.position); if (goal) { const dx = goal.x - m.hero.position.x, dz = goal.z - m.hero.position.z, d = Math.hypot(dx, dz) || 1; m.P.face = Math.atan2(dx, dz); if (d > 1.7) { const v = Math.min(d - 1.6, o.speed || .45); m.hero.position.x += dx / d * v; m.hero.position.z += dz / d * v; } if (f && d < 3.4) m.press('attack'); if (f && t % 60 === 0) m.press('skill'); if (!near && g && d < 3 && t % 10 === 0) m.press('use'); } }
      __step(1); } return -1; };
  }, { quest, extra, adult });
  await p.goto('http://127.0.0.1:8123/play#aikos-quest', { waitUntil: 'load' }); await p.waitForSelector('.g-start', { timeout: 60000 });
  await p.evaluate(() => { window.__fake = true; });
  for (let i = 0; i < 120 && !(await p.$('.w3')); i++) { await p.evaluate(() => { const s = document.querySelector('.g-start'); if (s && !s.disabled) s.click(); }); await p.waitForTimeout(700); }
  await p.waitForFunction(() => window.__mk3 && window.__mk3.party, null, { timeout: 120000 });
  await p.evaluate(() => { for (const x of [...document.querySelectorAll('button')]) if (x.textContent === 'No thanks') x.click(); document.querySelector('.w3').scrollIntoView({ block: 'center' }); __draw(false); __mk3.story.abort(); __step(3); });
  await p.waitForFunction(() => window.__mk3.rig, null, { timeout: 120000 });
  const shot = async (path) => { await p.evaluate(() => { __draw(true); __step(1, 16); __draw(false); }); await p.screenshot({ path, timeout: 90000 }); };
  return { b, p, errs, shot };
}
