// Phone controls: jump and run buttons, auto-walk to the quest goal, a bottom dock, full screen, vibration, offline download.
import * as THREE from 'three';
import { G, H, $, show, toast, Sound, v3 } from './stage.js';
import { collide, groundAt } from './world.js';
import { quest } from './story.js';

const buzz = (p) => { try { navigator.vibrate?.(p); } catch (e) { } };
G.buzz = buzz;
const css = document.createElement('style');
css.textContent = `
#pads{position:fixed;right:var(--r);bottom:calc(var(--b) + 8px);display:none;grid-template-columns:repeat(2,64px);gap:10px;z-index:1}
#pads button{width:64px;height:64px;border-radius:50%;background:rgba(7,59,66,.86);border:2px solid rgba(255,246,228,.55);font-weight:800;font-size:14px;line-height:1.05;backdrop-filter:blur(6px)}
#pads button:active{transform:scale(.92)}#pads button.on{background:var(--gold);color:var(--ink);border-color:#fff}
#pads button svg{display:block;margin:0 auto 1px;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
#pFull{position:fixed;top:calc(var(--t) + 140px);right:var(--r);width:48px;height:48px;border-radius:14px;background:rgba(7,59,66,.86);display:none;place-items:center}#pFull svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round}
.touch #pFull{display:grid}@media(pointer:coarse){#pFull{display:grid}}@container (max-width:620px){#pFull{top:calc(var(--t) + 104px)}}
.touch #pads{display:grid}.touch #act{bottom:calc(var(--b) + 160px)!important}
#map{cursor:pointer}
@media(pointer:coarse){#pads{display:grid}#act{left:auto!important;right:var(--r);transform:none!important;bottom:calc(var(--b) + 160px)!important}}
@container (max-width:620px){
 .touch #tools .row,#tools .row{position:fixed;left:8px;right:8px;bottom:calc(6px + env(safe-area-inset-bottom));display:flex;gap:4px;background:rgba(5,40,46,.92);border-radius:18px;padding:5px;backdrop-filter:blur(8px)}
 #tools .row button{flex:1;min-height:48px;padding:3px 0 0;font-size:13px;background:transparent}
 #tools .row button:active{background:var(--pink)}
 #pads{bottom:calc(var(--b) + 62px)}#act,.touch #act{right:var(--r);bottom:calc(var(--b) + 214px)!important;max-width:calc(100cqw - var(--l) - var(--r));overflow:hidden;text-overflow:ellipsis}
 #hint,.touch #hint{bottom:calc(var(--b) + 336px)!important}
}`;
document.head.append(css);

const I = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const pads = document.createElement('div'); pads.id = 'pads';
pads.innerHTML = `<button id="pGo" aria-label="Walk to the goal by itself">${I('M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11zM12 10h.01')}Auto</button>
<button id="pRun" aria-label="Run">${I('M13 5l7 7-7 7M4 5l7 7-7 7')}Run</button>
<span></span><button id="pJump" aria-label="Jump">${I('M12 20V5M5 12l7-7 7 7')}Jump</button>`;
$('#hud').append(pads);
const fb = document.createElement('button'); fb.id = 'pFull'; fb.setAttribute('aria-label', 'Full screen'); fb.innerHTML = I('M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'); $('#hud').append(fb);

$('#pJump').onclick = () => { buzz(12); dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' })); dispatchEvent(new KeyboardEvent('keyup', { code: 'Space' })); };
let running = 0;
$('#pRun').onclick = (e) => { running ^= 1; G.keys.run = running; e.currentTarget.classList.toggle('on', !!running); buzz(12); };

const full = $('#pFull'), root = document.documentElement, canFull = !!(root.requestFullscreen && document.fullscreenEnabled);
if (!canFull) full.remove();
full.onclick = async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await root.requestFullscreen({ navigationUI: 'hide' }); } catch (e) { toast('Full screen is not available here'); } };
$('#map').addEventListener('click', () => { if (G.mode === 'play' && G.S.ch > 1) G.openBookTab?.('map'); });

// ---------- auto-walk: a breadth-first path over the walkable ground
let path = null, stuck = 0, lastD = 1e9;
export function findPath(from, to) {
  const W = G.W, B = W.R.bounds, c = .4, nx = Math.ceil((B[1] - B[0]) / c) + 1, nz = Math.ceil((B[3] - B[2]) / c) + 1;
  const prev = new Int32Array(nx * nz).fill(-1), hy = new Float32Array(nx * nz), X = (i) => B[0] + (i % nx) * c, Z = (i) => B[2] + (i / nx | 0) * c, q = new THREE.Vector3();
  const s = Math.round((from.z - B[2]) / c) * nx + Math.round((from.x - B[0]) / c); if (s < 0 || s >= nx * nz) return null;
  prev[s] = s; hy[s] = from.y; const open = [s]; let best = s, bd = 1e9;
  for (let h = 0; h < open.length; h++) {
    const i = open[h], x = i % nx, z = i / nx | 0, d = Math.hypot(X(i) - to.x, Z(i) - to.z);
    if (d < bd) { bd = d; best = i; if (d < .9) break; }
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const u = x + a, v = z + b; if (u < 0 || v < 0 || u >= nx || v >= nz) continue; const j = v * nx + u; if (prev[j] >= 0) continue;
      const g = groundAt(W.solid, X(j), Z(j), hy[i] + .02, .06, W.height); if (g - hy[i] > .47) continue;
      q.set(X(j), g, Z(j)); collide(W.solid, q, .24, 1.35); if (Math.hypot(q.x - X(j), q.z - Z(j)) > .06) continue;
      prev[j] = i; hy[j] = g; open.push(j);
    }
  }
  const out = []; for (let i = best; i !== s; i = prev[i]) out.push([X(i), Z(i)]);
  return out.reverse();
}
const goBtn = $('#pGo');
function stop(msg) { if (!path) return; path = null; goBtn.classList.remove('on'); G.stick.x = G.stick.y = 0; if (msg) toast(msg); }
goBtn.onclick = () => {
  if (path) return stop();
  if (G.mode !== 'play') return; if (G.ride) return toast('Auto-walk works on foot');
  let to = null; try { to = quest()[2]?.(); } catch (e) { }
  if (!to) return toast('No goal to walk to right now');
  const p = G.hero.root.position; path = findPath(p, to);
  if (!path?.length) { path = null; return toast('You are already there'); }
  stuck = 0; lastD = 1e9; goBtn.classList.add('on'); buzz(15); Sound.play('ui');
};
$('#view').addEventListener('pointerdown', () => stop());
addEventListener('keydown', (e) => { if (/^(Key[WASD]|Arrow)/.test(e.code)) stop(); });
H.leave.push(() => stop());

H.tick.push((dt) => {
  if (running && !G.keys.run) G.keys.run = 1;
  if (!path) return;
  if (G.mode !== 'play' || G.ride) return stop();
  const p = G.hero.root.position;
  while (path.length && Math.hypot(path[0][0] - p.x, path[0][1] - p.z) < .45) { path.shift(); lastD = 1e9; stuck = 0; }
  if (!path.length) { buzz([20, 40, 20]); return stop('Pahunch gaye!'); }
  const t = path[Math.min(2, path.length - 1)], L = G.look;
  let dx = t[0] - p.x, dz = t[1] - p.z; const d = Math.hypot(dx, dz) || 1; dx /= d; dz /= d;
  const s = Math.sin(L.yaw), c = Math.cos(L.yaw), speed = .9;
  G.stick.x = (c * dx - s * dz) * speed; G.stick.y = (s * dx + c * dz) * speed;
  let turn = (Math.atan2(-dx, -dz) - L.yaw) % 6.28318; if (turn > 3.14159) turn -= 6.28318; if (turn < -3.14159) turn += 6.28318;
  L.yaw += turn * Math.min(1, dt * 1.4); L.idle = 0;
  const now = Math.hypot(path[0][0] - p.x, path[0][1] - p.z);
  if (now < lastD - .02) { lastD = now; stuck = 0; } else if ((stuck += dt) > 2.5) stop('Raasta ruk gaya. Thoda chal ke phir try karo');
});

// ---------- offline copy for the phone (the hosted page only)
if (!window.GM_OFFLINE && window.claude?.use) window.claude.use('downloads').then((dl) => {
  if (!dl) return;
  const b = document.createElement('button'); b.className = 'alt'; b.id = 'dl'; b.textContent = 'Download for phone';
  b.onclick = async () => {
    b.disabled = true; b.textContent = 'Preparing…';
    try {
      const r = await fetch(new URL('../offline/game.txt', import.meta.url)); if (!r.ok) throw new Error(r.status);
      await dl.save({ filename: 'Gali-Monsters.html', data: await r.blob() });
      toast('Saved. Open it with Chrome from Downloads', 5); b.textContent = 'Download again';
    } catch (e) { toast(e?.code === 'declined' ? 'Download cancelled' : 'Download did not work here', 4); b.textContent = 'Download for phone'; }
    b.disabled = false;
  };
  $('#start').append(b);
});

// layout fixes: full screen sits under the quest card; on a phone held sideways the buttons lie in one row
const fix = document.createElement('style');
fix.textContent = `#pFull{right:auto!important;left:var(--l);top:calc(var(--t) + 108px)!important}
@media not all{#pads{grid-template-columns:repeat(3,58px)}#pads button{width:58px;height:58px}#pads span{display:none}.touch #act,#act{bottom:calc(var(--b) + 82px)!important}}`;
document.head.append(fix);

// the same file on an ordinary website: a plain browser download
if (!window.GM_OFFLINE && !window.claude) { const b = document.createElement('button'); b.className = 'alt'; b.id = 'dl'; b.textContent = 'Download for phone'; b.onclick = async () => { b.disabled = true; b.textContent = 'Preparing…'; try { const r = await fetch(new URL('../offline/game.txt', import.meta.url)); if (!r.ok) throw new Error(r.status); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: 'text/html' })); a.download = 'Gali-Monsters.html'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); toast('Saved. Open it with Chrome from Downloads', 5); b.textContent = 'Download again'; } catch (e) { toast('Download did not work here', 4); b.textContent = 'Download for phone'; } b.disabled = false; }; $('#start').append(b); }
