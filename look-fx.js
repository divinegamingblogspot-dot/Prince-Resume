/* marketerr LOOK EFFECTS: seasonal things in the air, a custom pointer and the reading line. Chosen in Admin > Site design, loaded by site-look.js only when switched on. */
(function () {
  'use strict';
  if (window.MKLookFx) return;
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches, cv = null, kind = '', raf = 0, bits = [], cur = null, curKind = '', bar = null, trail = [];
  var css = document.createElement('style'); css.textContent = '.lkfx{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:95}.lkbar{position:fixed;left:0;top:0;height:4px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,var(--theme-accent),var(--theme-accent-2,var(--theme-accent)));z-index:200;pointer-events:none}.lkcur{position:fixed;left:0;top:0;pointer-events:none;z-index:199;border-radius:50%}.lkcur.ring{width:34px;height:34px;margin:-17px 0 0 -17px;border:2px solid var(--theme-accent);will-change:translate;transition:scale .18s ease-out,background .18s}.lkcur.ring.on{scale:1.6;background:color-mix(in srgb,var(--theme-accent) 18%,transparent)}.lkcur.light{width:460px;height:460px;margin:-230px 0 0 -230px;background:radial-gradient(circle,color-mix(in srgb,var(--theme-accent) 24%,transparent),transparent 66%)}@media print{.lkfx,.lkbar,.lkcur{display:none}}'; document.head.appendChild(css);
  var SET = { snow: [90, ['#ffffff', '#dcecff', '#b9d4f5'], 1], petals: [34, ['#ff9ec2', '#ffc2d8', '#f77ba9'], 1], diya: [46, ['#ffb52e', '#ff8a1f', '#ffe08a'], -1], colour: [70, ['#ff3d81', '#ffb703', '#22b8cf', '#7ac74f', '#9b5de5'], 1], confetti: [80, ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93'], 1], leaves: [30, ['#c8622a', '#e09f3e', '#8a5a2b', '#a7793b'], 1], bubbles: [34, ['#7cc6fe', '#b8e1ff', '#9ad1d4'], -1], stars: [60, ['#ffffff', '#ffe9a8', '#bcd2ff'], 0] };
  function bit(first) { var S = SET[kind], w = innerWidth, h = innerHeight, d = S[2]; return { x: Math.random() * w, y: first || !d ? Math.random() * h : d > 0 ? -20 : h + 20, s: .5 + Math.random(), v: .4 + Math.random() * .9, a: Math.random() * 6.28, r: (Math.random() - .5) * .06, c: S[1][Math.floor(Math.random() * S[1].length)], p: Math.random() * 6.28 }; }
  function draw(c, b, t) {
    c.save(); c.translate(b.x, b.y); c.fillStyle = b.c; c.strokeStyle = b.c; var s = b.s;
    if (kind === 'snow') { c.globalAlpha = .9; c.shadowColor = '#5a7ba055'; c.shadowBlur = 4; c.beginPath(); c.arc(0, 0, 1.6 + s * 2.4, 0, 7); c.fill(); }
    else if (kind === 'petals' || kind === 'leaves') { c.rotate(b.a); c.scale(1, .55 + Math.sin(t / 700 + b.p) * .4); c.globalAlpha = .85; c.beginPath(); c.moveTo(0, -9 * s); c.quadraticCurveTo(9 * s, 0, 0, 10 * s); c.quadraticCurveTo(-9 * s, 0, 0, -9 * s); c.fill(); if (kind === 'leaves') { c.strokeStyle = '#0003'; c.beginPath(); c.moveTo(0, -8 * s); c.lineTo(0, 12 * s); c.stroke(); } }
    else if (kind === 'diya') { c.globalAlpha = .55 + Math.sin(t / 260 + b.p) * .35; var g = c.createRadialGradient(0, 0, 0, 0, 0, 11 * s); g.addColorStop(0, b.c); g.addColorStop(1, 'transparent'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 11 * s, 0, 7); c.fill(); }
    else if (kind === 'colour') { c.globalAlpha = .3; var q = c.createRadialGradient(0, 0, 0, 0, 0, 26 * s); q.addColorStop(0, b.c); q.addColorStop(1, 'transparent'); c.fillStyle = q; c.beginPath(); c.arc(0, 0, 26 * s, 0, 7); c.fill(); }
    else if (kind === 'confetti') { c.rotate(b.a); c.scale(1, Math.cos(t / 300 + b.p)); c.fillRect(-4 * s, -6 * s, 8 * s, 12 * s); }
    else if (kind === 'bubbles') { c.globalAlpha = .7; c.lineWidth = 1.5; c.beginPath(); c.arc(0, 0, 5 + s * 11, 0, 7); c.stroke(); c.beginPath(); c.arc(-2 * s, -4 * s, 2, 0, 7); c.fill(); }
    else { var k = (t / 1000 * b.v + b.p) % 9; if (k < 1) { c.globalAlpha = 1 - k; c.rotate(.6); c.lineWidth = 2; c.beginPath(); c.moveTo(k * 420, 0); c.lineTo(k * 420 - 90, 0); c.stroke(); } }
    c.restore();
  }
  function season(k) {
    if (k === kind) return; kind = SET[k] && !still ? k : ''; cancelAnimationFrame(raf); if (!kind) { if (cv) cv.remove(); cv = null; return; }
    if (!cv) { cv = document.createElement('canvas'); cv.className = 'lkfx'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv); } bits = []; var n = Math.round(SET[kind][0] * Math.min(1, innerWidth / 1100 + .25)); while (bits.length < n) bits.push(bit(true)); var c = cv.getContext('2d'), last = 0;
    (function tick(t) { raf = requestAnimationFrame(tick); if (document.hidden || t - last < 30) return; last = t; if (cv.width !== innerWidth || cv.height !== innerHeight) { cv.width = innerWidth; cv.height = innerHeight; } c.clearRect(0, 0, cv.width, cv.height); var d = SET[kind][2]; bits.forEach(function (b, i) { b.y += b.v * 1.7 * d; b.x += d ? Math.sin(t / 1400 + b.p) * .8 : 0; b.a += b.r; if (d > 0 && b.y > innerHeight + 30 || d < 0 && b.y < -30) bits[i] = b = bit(); draw(c, b, t); }); })(0);
  }
  function move(e) {
    if (!cur) return; if (curKind !== 'trail') { aim(e.clientX, e.clientY); cur.classList.toggle('on', !!(e.target.closest && e.target.closest('a,button,[role=button],summary,input,select'))); return; }
    if (Math.random() < .5) return; var s = document.createElement('i'); s.className = 'lkcur'; s.style.cssText = 'width:9px;height:9px;background:var(--theme-accent' + (Math.random() < .5 ? '-2,var(--theme-accent)' : '') + ')'; document.body.appendChild(s); var x = e.clientX, y = e.clientY; s.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) scale(1)', opacity: 1 }, { transform: 'translate(' + (x + (Math.random() - .5) * 60) + 'px,' + (y + 40) + 'px) scale(0)', opacity: 0 }], { duration: 800, easing: 'ease-out' }).onfinish = function () { s.remove(); };
  }
  /* the ring glides after the arrow: same feel at 60 or 144 Hz, and the loop stops once it has arrived */
  var tx = 0, ty = 0, px = null, py = 0, fr = 0, lt = 0;
  function put() { cur.style.translate = px + 'px ' + py + 'px'; }
  function aim(x, y) { tx = x; ty = y; if (px === null || curKind !== 'ring') { px = x; py = y; put(); } else if (!fr) { lt = performance.now(); fr = requestAnimationFrame(follow); } }
  function follow(t) { fr = 0; if (!cur) return; var k = 1 - Math.pow(.55, Math.max(0, t - lt) / 16.7); lt = t; px += (tx - px) * k; py += (ty - py) * k; if (Math.abs(tx - px) + Math.abs(ty - py) < .3) { px = tx; py = ty; } else fr = requestAnimationFrame(follow); put(); }
  function cursor(k) { if (k === curKind) return; if (cur) cur.remove(); cur = null; curKind = fine && !still && /^(ring|light|trail)$/.test(k) ? k : ''; if (!curKind) return; cur = document.createElement('i'); cur.className = 'lkcur ' + curKind; cur.setAttribute('aria-hidden', 'true'); cur.style.translate = '-900px 0'; px = null; document.body.appendChild(cur); }
  document.addEventListener('pointermove', move, { passive: true });
  function read() { if (bar) { var h = document.documentElement; bar.style.transform = 'scaleX(' + (h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)).toFixed(4) + ')'; } }
  addEventListener('scroll', read, { passive: true });
  function line(on) { if (!on) { if (bar) bar.remove(); bar = null; } else if (!bar) { bar = document.createElement('div'); bar.className = 'lkbar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar); read(); } }
  window.MKLookFx = function (o) { season(o.season || ''); cursor(o.cursor || ''); line(o.bar); };
})();
