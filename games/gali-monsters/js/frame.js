// Portrait, everywhere. On a wide window the whole game sits in an upright frame in the middle of the screen;
// on a phone it fills the screen, and a phone held sideways is asked to turn. Loaded before everything else.
const root = document.documentElement, body = document.body;
/** the frame in window pixels */
export const F = { x: 0, y: 0, w: root.clientWidth, h: root.clientHeight };
const coarse = matchMedia('(pointer:coarse)').matches;
const css = document.createElement('style');
css.textContent = `
html{height:100%;overflow:hidden;background:#052a30 radial-gradient(90% 70% at 50% 40%,#0c525a,#052a30 70%)}
html::before{content:"";position:fixed;inset:0;opacity:.13;background:repeating-linear-gradient(45deg,#ffb81f 0 2px,transparent 2px 34px),repeating-linear-gradient(-45deg,#c9185b 0 2px,transparent 2px 34px)}
body{position:relative;width:var(--fw,100%);height:100%;margin:0 auto!important;overflow:hidden;contain:layout paint;container-type:size}
html.framed body{box-shadow:0 0 0 3px rgba(255,184,31,.5),0 0 90px rgba(0,0,0,.65)}
#turn{position:fixed;inset:0;z-index:99;display:none;place-content:center;justify-items:center;gap:14px;background:#073b42;color:#fff6e4;font:700 22px/1.3 "Baloo 2",system-ui,sans-serif;text-align:center;padding:20px}
html.sideways #turn{display:grid}#turn svg{width:84px;height:84px;fill:none;stroke:#ffb81f;stroke-width:3;stroke-linejoin:round;stroke-linecap:round;animation:turn 2.4s ease-in-out infinite}@keyframes turn{0%,20%{transform:rotate(-90deg)}60%,100%{transform:rotate(0)}}`;
document.head.append(css);
const t = document.createElement('div'); t.id = 'turn'; t.innerHTML = '<svg viewBox="0 0 48 48"><rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 38h6"/></svg><div>Phone seedha pakdo<br><small style="font-weight:600;font-size:16px">Gali Monsters is played upright. Turn your phone.</small></div>';
root.append(t);
export function measure() {
  const w = root.clientWidth, h = root.clientHeight, wide = w / h > .76;
  F.w = wide ? Math.round(h * .6) : w; F.h = h; F.x = Math.round((w - F.w) / 2);
  root.style.setProperty('--fw', F.w + 'px'); root.classList.toggle('framed', wide);
  root.classList.toggle('sideways', coarse && w > h && h < 560);
}
measure(); addEventListener('resize', measure);
// everything in the game asks the window for its size, so the window answers with the frame
for (const [k, f] of [['innerWidth', () => F.w], ['innerHeight', () => F.h]]) try { Object.defineProperty(window, k, { configurable: true, get: f }); } catch (e) { }
/** where a pointer is, inside the frame */
export const px = (e) => e.clientX - F.x, py = (e) => e.clientY - F.y;
/** phones that allow it stay upright by themselves */
export const upright = () => { try { screen.orientation?.lock?.('portrait')?.catch?.(() => 0); } catch (e) { } };
document.addEventListener('fullscreenchange', () => { measure(); if (document.fullscreenElement) upright(); });
upright();
