// Battle replays. A battle is saved as its dice, its choices and both teams, and then simply fought again with wandering cameras.
// The same thing can be filmed: an upright 720 x 1280 video with names, health and captions, ready to share.
import { G, H, $, toast, sheet, Sound, esc, wait, show } from './stage.js';
import { panel } from './home.js';
import { battle, nameOf, pct, monRow } from './battle.js';
import { DEX, TYPES } from './dex.js';
import { TOWN, CITYN } from './story.js';
import { saveFile } from './photo.js';

let cache = null; G.reps = () => list();
const S = () => G.S, /* kept beside the save, not inside it, so the save stays small enough for the cloud */ RK = 'gm-replays', list = () => cache ||= (() => { try { const L = JSON.parse(localStorage.getItem(RK) || '[]'); return Array.isArray(L) ? L.filter(r => r?.log && r.foes?.every(m => DEX[m.id]) && r.team?.every(m => DEX[m.id])) : []; } catch (e) { return []; } })(), store = (L) => { cache = L; try { localStorage.setItem(RK, JSON.stringify(L)); } catch (e) { } }, KEEP = 6, STARS = 8;
const RES = { win: 'Won', lose: 'Lost', caught: 'Caught', run: 'Ran away' };
G.keepReplay = (r) => { if (r.end === 'run' || r.turns < 1 || JSON.stringify(r).length > 14000) return; const L = list(); L.unshift(r); let n = 0; store(L.filter(q => q.star || n++ < KEEP)); };
const copy = (q) => JSON.parse(JSON.stringify(q));
let on = null;
export async function play(r, o = {}) {
  if (on || G.mode !== 'play') return 'busy'; if (G.W.R.kind === 'room') { toast('Go outside to watch a replay'); return 'busy'; }
  G.stopReplay = false; on = r; document.body.classList.add('replay'); const q = copy(r); let res = 'stop';
  try { res = await battle({ replay: q, foes: q.foes, team: q.team, title: q.title, trainer: q.wild ? 0 : 1, noRun: 1, duo: q.duo, giant: q.giant, fair: q.fair, host: q.host, brain: q.brain ? {} : undefined, maha: q.foeMaha, potion: q.potion, env: q.env, friendly: 1, noXp: q.noXp, noBag: 1, intro: q.intro || undefined }); }
  finally { on = null; G.stopReplay = false; document.body.classList.remove('replay'); }
  return res;
}
const bar = document.createElement('div'); bar.id = 'rep'; bar.innerHTML = '<b><i></i><span>Replay</span></b><button>Stop</button>'; document.body.append(bar);
bar.querySelector('button').onclick = () => { G.stopReplay = true; toast('Stopping after this turn'); };

// ---------- filming
const W = 720, HH = 1280;
const mime = () => ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find(m => window.MediaRecorder?.isTypeSupported?.(m));
function rr(g, x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }
const fit = (g, t, x, y, w, size, weight = 800) => { let s = size; do { g.font = `${weight} ${s}px "Baloo 2", system-ui, sans-serif`; } while (g.measureText(t).width > w && --s > 14); g.fillText(t, x, y); };
function paint(g, view, r) {
  const k = Math.max(W / view.width, HH / view.height), w = view.width * k, h = view.height * k; g.drawImage(view, (W - w) / 2, (HH - h) / 2, w, h);
  const B = G.B; g.textBaseline = 'middle'; g.textAlign = 'left';
  const gr = g.createLinearGradient(0, 0, 0, 230); gr.addColorStop(0, 'rgba(5,38,44,.75)'); gr.addColorStop(1, 'rgba(5,38,44,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, 230);
  if (B) for (const s of [...B.L, ...B.R]) { if (!s.m || s.out) continue; const x = s.mine ? 24 : W - 24 - 320, y = 84 + (s.i || 0) * 92; rr(g, x, y, 320, 80, 18, 'rgba(7,59,66,.88)'); g.fillStyle = '#fff6e4'; fit(g, nameOf(s.m), x + 18, y + 27, 214, 27); g.textAlign = 'right'; g.fillStyle = '#ffb81f'; fit(g, 'Lv ' + s.m.lv, x + 302, y + 27, 80, 22, 700); g.textAlign = 'left'; rr(g, x + 18, y + 50, 284, 14, 7, '#02262b'); const p = pct(s.m); if (p > 0) rr(g, x + 18, y + 50, Math.max(10, 284 * p), 14, 7, p > .5 ? '#57c94c' : p > .22 ? '#ffb81f' : '#e8412f'); }
  g.textAlign = 'center'; g.fillStyle = '#ffb81f'; fit(g, 'GALI MONSTERS', W / 2, 46, 420, 36);
  const big = document.querySelector('.shk b'); if (big) { g.save(); g.translate(W / 2, HH * .36); g.rotate(-.05); g.lineWidth = 14; g.strokeStyle = '#7a0c38'; g.fillStyle = '#ffd24a'; let s = 92; do { g.font = `800 ${s}px "Baloo 2", sans-serif`; } while (g.measureText(big.textContent).width > W - 70 && --s > 30); g.strokeText(big.textContent, 0, 0); g.fillText(big.textContent, 0, 0); g.restore(); }
  const m = $('#fmsg'); if (!m.classList.contains('hide') && m.textContent) { g.font = '700 31px "Baloo 2", sans-serif'; const words = m.textContent.split(' '), L = ['']; for (const q of words) { const t = L.at(-1) + (L.at(-1) ? ' ' : '') + q; if (g.measureText(t).width > W - 130) L.push(q); else L[L.length - 1] = t; } const bh = L.length * 40 + 26, y = HH - 110 - bh; rr(g, 40, y, W - 80, bh, 22, '#fff6e4'); g.fillStyle = '#1d1210'; L.forEach((t, i) => g.fillText(t, W / 2, y + 36 + i * 40)); }
  g.fillStyle = 'rgba(255,246,228,.9)'; fit(g, 'marketerr  ·  play free', W / 2, HH - 52, 500, 26, 700);
}
function card(g, r) { const c = g.createLinearGradient(0, 0, 0, HH); c.addColorStop(0, '#0c525a'); c.addColorStop(1, '#7a0c38'); g.fillStyle = c; g.fillRect(0, 0, W, HH); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#ffb81f'; fit(g, 'Gali Monsters', W / 2, 470, 600, 96); g.fillStyle = '#fff6e4'; fit(g, `${RES[r.end] || ''}${r.title ? ' against ' + r.title : ''}`, W / 2, 590, 620, 44); fit(g, r.team.slice(0, 3).map(nameOf).join(' · '), W / 2, 660, 620, 36, 700); g.fillStyle = '#ffd88a'; fit(g, 'Play free on marketerr', W / 2, 800, 600, 40, 700); }
let busy = 0;
export async function film(r) {
  const type = mime(), cv = document.createElement('canvas'); if (busy) return; if (!type || !cv.captureStream) return toast('This browser cannot make videos. Try Chrome', 4);
  busy = 1; cv.width = W; cv.height = HH; const g = cv.getContext('2d'), parts = []; card(g, r); const st = cv.captureStream(30); let tap = null;
  try { const C = Sound.ctx; if (C && Sound.master) { tap = C.createMediaStreamDestination(); Sound.master.connect(tap); tap.stream.getAudioTracks().forEach(t => st.addTrack(t)); } } catch (e) { tap = null; }
  const rec = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: 5e6 }); rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); }; const done = new Promise(q => rec.onstop = q);
  rec.start(1000); document.body.classList.add('filming'); toast('Filming. Keep the game open', 3); G.onFrame = (v) => { if (G.B?.L) paint(g, v, r); };
  let res; try { res = await play(r); G.onFrame = () => card(g, r); await wait(2.4); } finally { G.onFrame = null; rec.state !== 'inactive' && rec.stop(); await done; document.body.classList.remove('filming'); try { tap && Sound.master.disconnect(tap); } catch (e) { } st.getTracks().forEach(t => t.stop()); busy = 0; }
  if (res === 'busy') return; const blob = new Blob(parts, { type: type.split(';')[0] }), name = `gali-monsters-${(r.title || DEX[r.foes[0].id].name).replace(/[^\w]+/g, '-').toLowerCase()}.${type.includes('mp4') ? 'mp4' : 'webm'}`;
  G.lastFilm = { blob, name }; G.mode = 'menu'; const k = await sheet('Your video is ready', [{ t: 'Save or share the video', s: `${(blob.size / 1e6).toFixed(1)} MB, upright, for Instagram and WhatsApp`, dot: '#e0256a' }], { close: 'Throw it away' }); G.mode = 'play';
  if (k === 0) toast(await saveFile(name, blob) ? 'Video saved' : 'This browser did not allow saving the video', 4);
}

// ---------- the list
const ago = (t) => new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
export const openReplays = () => { if (!G.on('replay')) return toast('Replays are switched off right now'); let next = null; return panel('reps', 'Replays', (el, end) => {
  const draw = () => { const L = list(); el.innerHTML = `<p>Your last ${KEEP} battles are kept here. Star one to keep it for good (up to ${STARS}).</p>` + (L.length ? `<div class="sv">${L.map((r, i) => `<div class="sheet1"><h3>${esc(r.title || 'Wild ' + DEX[r.foes[0].id].name)} ${r.star ? '★' : ''}</h3><p><b>${RES[r.end] || ''}</b> in ${r.turns} turn${r.turns > 1 ? 's' : ''}${r.duo ? ' · 2 vs 2' : ''}${r.giant ? ' · giant' : ''}</p><p class="mut">${r.foes.slice(0, 4).map(m => DEX[m.id]?.name).join(', ')}<br>${esc(TOWN[r.r] || CITYN[r.r] || 'Indoors')}, ${ago(r.at)}</p><div class="row"><button class="alt" data-w="${i}">Watch</button><button class="alt" data-v="${i}">Make a video</button><button class="alt" data-s="${i}">${r.star ? 'Unstar' : 'Star'}</button><button class="alt" data-d="${i}">Delete</button></div></div>`).join('')}</div>` : '<p>No battles yet. Fight someone and come back.</p>');
    el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { next = () => play(L[b.dataset.w]); end(); }); el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { next = () => film(L[b.dataset.v]); end(); });
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { const r = L[b.dataset.s]; if (!r.star && L.filter(q => q.star).length >= STARS) return toast('Eight stars is the limit. Unstar one first'); r.star ^= 1; store(L); draw(); }); el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { L.splice(b.dataset.d, 1); store(L); draw(); }); };
  draw(); }).then(() => next && setTimeout(next, 60)); };
(G.apps ||= {}).rep = openReplays;
const css = document.createElement('style'); css.textContent = `#rep{display:none;position:fixed;z-index:5;left:50%;bottom:calc(var(--b) + 4px);transform:translateX(-50%);align-items:center;gap:14px;padding:6px 8px 6px 18px;border-radius:20px;background:rgba(7,59,66,.92);white-space:nowrap}.replay #rep{display:flex}#rep b{display:flex;gap:9px;align-items:center;font-weight:800}#rep i{width:13px;height:13px;border-radius:50%;background:#e8281f;animation:blink 1.2s infinite}@keyframes blink{50%{opacity:.25}}#rep button{min-height:44px;padding:3px 18px 0;border-radius:14px;background:var(--pink);font-weight:800}.replay #menu{display:none}.a-rep{background:#e0256a}
.duo .tags{flex-wrap:nowrap;overflow:hidden}.duo .type{flex:none;font-size:11px;padding:1px 6px 0;line-height:16px}.duo .card.me .tags{padding-right:0}.duo .num{font-size:12px;line-height:16px}.shk{position:absolute;left:0;right:0;top:35%;text-align:center;transform:rotate(-3deg);pointer-events:none;animation:shk 2.2s cubic-bezier(.2,1.3,.4,1) forwards}.shk small{display:inline-block;font-weight:800;font-size:18px;color:var(--ink);background:var(--c);padding:3px 18px 0;border-radius:10px}.shk b{display:block;font-weight:800;font-size:min(15cqw,76px);line-height:.95;color:#ffd24a;-webkit-text-stroke:9px #7a0c38;paint-order:stroke fill}@keyframes shk{0%{opacity:0;scale:2.2}14%{opacity:1;scale:1}78%{opacity:1;scale:1.05}100%{opacity:0;scale:1.25}}
#fight[data-jodi]:not([data-jodi=""])::after{content:"Jodi Vaar";position:absolute;left:50%;top:calc(var(--t) + 200px);transform:translateX(-50%);padding:4px 14px 1px;border-radius:12px;font-weight:800;font-size:15px;background:rgba(7,59,66,.9);color:#8fb8bb;white-space:nowrap}#fight[data-jodi="1"]::after{content:"Jodi ●○"!important;color:#ffe08a!important}#fight[data-jodi="0"]::after{content:"Jodi ○○"!important}#fight[data-jodi="2"]::after{content:"Jodi ●●"!important;background:#b8860b!important;color:#fff!important}`; document.head.append(css);
