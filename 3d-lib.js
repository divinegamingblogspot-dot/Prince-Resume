/* marketerr: 3D element library. 146 CSS-only 3D elements (no WebGL, no images, no dependencies).
   Loaded on demand by site-data.js only on pages where an element is switched on in /admin > 3D elements.
   API: MK3D.list, MK3D.cats, MK3D.build(id,{size|scale}), MK3D.mount([{id,p,s}]), MK3D.unmount(). */
(function () {
  'use strict';
  if (window.MK3D) return;
  var D = Math.PI / 180, GOLD = Math.PI * (3 - Math.sqrt(5)), MAX = 6;
  var PAL = {
    th: ['Theme', 'var(--theme-accent)', 'var(--theme-accent-2,#4f6df5)'], ocean: ['Ocean', '#2f7bff', '#22d3ee'], sunset: ['Sunset', '#ff6a3d', '#ffb703'],
    mint: ['Mint', '#10b981', '#a3e635'], violet: ['Violet', '#8b5cf6', '#ec4899'], rose: ['Rose', '#f43f5e', '#fb923c'], gold: ['Gold', '#d4a017', '#fde68a'],
    dna: ['Blue-red', '#1b2fb0', '#d5111f'], slate: ['Slate', '#475569', '#94a3b8'], ice: ['Ice', '#38bdf8', '#a5b4fc'], lime: ['Lime', '#84cc16', '#22d3ee']
  };
  function r(n) { return Math.round(n * 100) / 100; }
  function F(w, h, t, cls, inner, extra) {
    return '<i class="k3-f ' + (cls || 'q') + '" style="width:' + r(w) + 'px;height:' + r(h) + 'px;margin:' + r(-h / 2) + 'px 0 0 ' + r(-w / 2) + 'px;transform:' + (t || 'none') + (extra || '') + '">' + (inner || '') + '</i>';
  }
  function SVG(pts) { return '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points="' + pts + '"/></svg>'; }
  function P(w, h, t, pts, extra) { return F(w, h, t, 'p', SVG(pts), extra); }
  function DOT(sz, t, cls, extra) { return '<i class="k3-d' + (cls ? ' ' + cls : '') + '" style="width:' + r(sz) + 'px;height:' + r(sz) + 'px;margin:' + r(-sz / 2) + 'px 0 0 ' + r(-sz / 2) + 'px;transform:' + t + (extra || '') + '"></i>'; }
  function G(inner, st, cls) { return '<i class="k3-g' + (cls ? ' ' + cls : '') + '" style="' + (st || '') + '">' + inner + '</i>'; }
  function ngon(n, rot) { var o = []; for (var k = 0; k < n; k++) { var a = (k * 360 / n + (rot == null ? 180 / n : rot)) * D; o.push(r(50 + 50 * Math.sin(a)) + ',' + r(50 + 50 * Math.cos(a))); } return o.join(' '); }
  function rng(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  var TRI = '50,0 0,100 100,100';


  /* ---------- geometry helpers (vertices -> faces / edges via matrix3d) ---------- */
  function vsub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vadd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function vmul(a, k) { return [a[0] * k, a[1] * k, a[2] * k]; }
  function vdot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vcross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function vlen(a) { return Math.sqrt(vdot(a, a)); }
  function vnorm(a) { var l = vlen(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function vmid(a, b) { return vmul(vadd(a, b), .5); }
  function cen(pts) { var c = [0, 0, 0]; pts.forEach(function (p) { c = vadd(c, p); }); return vmul(c, 1 / pts.length); }
  function mtx(u, v, n, c) { return 'matrix3d(' + [u[0], u[1], u[2], 0, v[0], v[1], v[2], 0, n[0], n[1], n[2], 0, c[0], c[1], c[2], 1].map(function (q) { return r(q); }).join(',') + ')'; }
  /* a flat polygon face through 3D points */
  function FACE(pts, cls) {
    var c = cen(pts), n = vnorm(vcross(vsub(pts[1], pts[0]), vsub(pts[2], pts[0]))), u = vnorm(vsub(pts[0], c)), v = vcross(n, u), H = 1, i, q = [];
    pts.forEach(function (p) { var d = vsub(p, c); q.push([vdot(d, u), vdot(d, v)]); H = Math.max(H, Math.abs(q[q.length - 1][0]), Math.abs(q[q.length - 1][1])); });
    H += .5;
    return F(2 * H, 2 * H, mtx(u, v, n, c), 'p' + (cls ? ' ' + cls : ''), SVG(q.map(function (a) { return r(50 + 50 * a[0] / H) + ',' + r(50 + 50 * a[1] / H); }).join(' ')));
  }
  /* a thin ribbon between two points; the ribbon faces 'hint' (e.g. outward from the centre) */
  function EDGE(p, q, w, hint) {
    var m = vmid(p, q), ex = vnorm(vsub(q, p)), h = hint || [0, 0, 1], ez = vsub(h, vmul(ex, vdot(h, ex)));
    if (vlen(ez) < .01) ez = vsub([1, 0, 0], vmul(ex, ex[0]));
    ez = vnorm(ez);
    return F(vlen(vsub(q, p)) + 1.2, w || 2, mtx(ex, vcross(ez, ex), ez, m), 'ln');
  }
  function PNT(p, sz, cls) { return DOT(sz, 'translate3d(' + r(p[0]) + 'px,' + r(p[1]) + 'px,' + r(p[2]) + 'px)', cls); }
  /* icosahedron with poles on the Y axis (CSS y is down, so index 0 is the top) */
  function ico(R) {
    var V = [[0, -1, 0]], k, a, yy = 1 / Math.sqrt(5), xx = 2 / Math.sqrt(5);
    for (k = 0; k < 5; k++) { a = k * 72 * D; V.push([xx * Math.cos(a), -yy, xx * Math.sin(a)]); }
    for (k = 0; k < 5; k++) { a = (k * 72 + 36) * D; V.push([xx * Math.cos(a), yy, xx * Math.sin(a)]); }
    V.push([0, 1, 0]);
    var Fc = [];
    for (k = 0; k < 5; k++) {
      var k1 = (k + 1) % 5;
      Fc.push([0, 1 + k, 1 + k1]); Fc.push([1 + k, 1 + k1, 6 + k]); Fc.push([6 + k, 6 + k1, 1 + k1]); Fc.push([11, 6 + k1, 6 + k]);
    }
    return { V: V.map(function (p) { return vmul(p, R); }), F: Fc };
  }
  function subdiv(m, R) {
    var V = m.V.slice(), cache = {}, Fc = [];
    function mid(a, b) { var key = a < b ? a + '_' + b : b + '_' + a; if (cache[key] == null) { V.push(vmul(vnorm(vmid(V[a], V[b])), R)); cache[key] = V.length - 1; } return cache[key]; }
    m.F.forEach(function (f) { var a = f[0], b = f[1], c = f[2], ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); Fc.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); });
    return { V: V, F: Fc };
  }
  function ordAround(ax, pts) {
    var e1 = vnorm(vcross(ax, Math.abs(ax[1]) < .9 ? [0, 1, 0] : [1, 0, 0])), e2 = vcross(ax, e1);
    return pts.map(function (p, i) { return { i: i, a: Math.atan2(vdot(p, e2), vdot(p, e1)) }; }).sort(function (a, b) { return a.a - b.a; }).map(function (q) { return pts[q.i]; });
  }
  function dual(m, R) {
    var C = m.F.map(function (f) { return vmul(vnorm(cen(f.map(function (i) { return m.V[i]; }))), R); }), Fc = [];
    m.V.forEach(function (v, vi) { var ids = []; m.F.forEach(function (f, fi) { if (f.indexOf(vi) >= 0) ids.push(fi); }); Fc.push(ordAround(vnorm(v), ids.map(function (i) { return C[i]; }))); });
    return Fc;
  }
  function trunc(m, R) {
    var P_ = {}, out = [], V = m.V, nb = {};
    function pt(a, b) { return vadd(V[a], vmul(vsub(V[b], V[a]), 1 / 3)); }
    m.F.forEach(function (f) {
      var poly = [];
      f.forEach(function (a, i) { var b = f[(i + 1) % f.length]; poly.push(pt(a, b), pt(b, a)); (nb[a] = nb[a] || {})[b] = 1; (nb[b] = nb[b] || {})[a] = 1; });
      out.push({ pts: poly, k: 'h' });
    });
    V.forEach(function (v, vi) { var ps = Object.keys(nb[vi]).map(function (w) { return pt(vi, +w); }); out.push({ pts: ordAround(vnorm(v), ps), k: 'pent' }); });
    out.forEach(function (f) { f.pts = f.pts.map(function (p) { return vmul(vnorm(p), R); }); });
    return out;
  }

  /* ---------- families: each returns {h: html, an: spin class, tx, tz, rs} ---------- */
  var FAM = {
    cube: function (o) { var S = o.S || 96, h = S / 2, x = '', k; for (k = 0; k < 4; k++) x += F(S, S, 'rotateY(' + k * 90 + 'deg) translateZ(' + h + 'px)'); x += F(S, S, 'rotateX(90deg) translateZ(' + h + 'px)') + F(S, S, 'rotateX(-90deg) translateZ(' + h + 'px)'); return { h: x, an: o.an || 'xy' }; },
    cubeIn: function (o) {
      var S = o.S || 124, s = S * .45, x = '', k, h = S / 2, i = s / 2, y = '';
      for (k = 0; k < 4; k++) { x += F(S, S, 'rotateY(' + k * 90 + 'deg) translateZ(' + h + 'px)'); y += F(s, s, 'rotateY(' + k * 90 + 'deg) translateZ(' + i + 'px)', 'q sol'); }
      x += F(S, S, 'rotateX(90deg) translateZ(' + h + 'px)') + F(S, S, 'rotateX(-90deg) translateZ(' + h + 'px)'); y += F(s, s, 'rotateX(90deg) translateZ(' + i + 'px)', 'q sol') + F(s, s, 'rotateX(-90deg) translateZ(' + i + 'px)', 'q sol');
      return { h: x + '<i class="k3-r rev xy" style="--sp:11s">' + y + '</i>', an: 'xy' };
    },
    dice: function (o) {
      var S = o.S || 90, h = S / 2, PIP = { 1: [[.5, .5]], 2: [[.28, .28], [.72, .72]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.28, .28], [.72, .28], [.28, .72], [.72, .72]], 5: [[.27, .27], [.73, .27], [.5, .5], [.27, .73], [.73, .73]], 6: [[.3, .22], [.7, .22], [.3, .5], [.7, .5], [.3, .78], [.7, .78]] };
      function face(n, t) { return F(S, S, t, 'q dice', PIP[n].map(function (p) { return '<i class="k3-pp" style="left:' + p[0] * 100 + '%;top:' + p[1] * 100 + '%"></i>'; }).join('')); }
      return { h: face(1, 'translateZ(' + h + 'px)') + face(6, 'rotateY(180deg) translateZ(' + h + 'px)') + face(3, 'rotateY(90deg) translateZ(' + h + 'px)') + face(4, 'rotateY(-90deg) translateZ(' + h + 'px)') + face(2, 'rotateX(90deg) translateZ(' + h + 'px)') + face(5, 'rotateX(-90deg) translateZ(' + h + 'px)'), an: 'xy' };
    },
    rubik: function (o) {
      var s = 44, h = s / 2, cols = o.cols || ['#ef4444', '#f97316', '#fafafa', '#facc15', '#22c55e', '#3b82f6'], top = '', bot = '', x, y, z, k;
      function cube(px, py, pz) {
        var f = '', T = ['translateZ(' + h + 'px)', 'rotateY(180deg) translateZ(' + h + 'px)', 'rotateY(90deg) translateZ(' + h + 'px)', 'rotateY(-90deg) translateZ(' + h + 'px)', 'rotateX(90deg) translateZ(' + h + 'px)', 'rotateX(-90deg) translateZ(' + h + 'px)'];
        for (k = 0; k < 6; k++) f += F(s, s, T[k], 'q rb', '', ';background:' + cols[k] + ';border:2px solid rgba(8,10,20,.8);border-radius:5px');
        return G(f, 'transform:translate3d(' + px + 'px,' + py + 'px,' + pz + 'px)');
      }
      for (x = -1; x <= 1; x += 2) for (z = -1; z <= 1; z += 2) { top += cube(x * h, -h, z * h); bot += cube(x * h, h, z * h); }
      return { h: G(top, '', 'lay') + bot, an: 'xy' };
    },
    prism: function (o) {
      var n = o.n || 6, R = o.R || 56, H = o.H || 110, L = 2 * R * Math.sin(Math.PI / n), b = R * Math.cos(Math.PI / n), x = '', k;
      for (k = 0; k < n; k++) x += F(L + .6, H, 'rotateY(' + r(k * 360 / n) + 'deg) translateZ(' + r(b) + 'px)');
      x += P(2 * R, 2 * R, 'translateY(' + -H / 2 + 'px) rotateX(90deg)', ngon(n)) + P(2 * R, 2 * R, 'translateY(' + H / 2 + 'px) rotateX(90deg)', ngon(n));
      return { h: x, an: o.an || 'y' };
    },
    pyr: function (o) {
      var n = o.n || 4, R = o.R || 60, h = o.h || 110, bi = o.bi, L = 2 * R * Math.sin(Math.PI / n), b = R * Math.cos(Math.PI / n), sl = Math.sqrt(h * h + b * b), al = Math.atan(b / h) / D, k, f = '';
      for (k = 0; k < n; k++) f += P(L + .6, sl, 'rotateY(' + r(k * 360 / n) + 'deg) translateY(' + r(h / 2 - sl / 2) + 'px) translateZ(' + r(b) + 'px) rotateX(' + r(al) + 'deg)', TRI, ';transform-origin:50% 100%');
      if (bi) return { h: G(f, 'transform:translateY(' + r(-h / 2) + 'px)') + G(f, 'transform:scaleY(-1) translateY(' + r(-h / 2) + 'px)'), an: 'y' };
      f += P(2 * R, 2 * R, 'translateY(' + r(h / 2) + 'px) rotateX(90deg)', ngon(n));
      return { h: f, an: 'y' };
    },
    torus: function (o) {
      var N = o.N || 18, R = o.R || 56, rr = o.r || 26, x = '', i, k, a, pr = o.par == null ? 6 : o.par;
      for (i = 0; i < N; i++) x += F(2 * rr, 2 * rr, 'rotateY(' + r(i * 360 / N) + 'deg) translateX(' + R + 'px)', 'c tw');
      for (k = 0; k < pr; k++) { a = (k + .5) * 360 / pr * D; var d = 2 * (R + rr * Math.cos(a)); x += F(d, d, 'translateY(' + r(-rr * Math.sin(a)) + 'px) rotateX(90deg)', 'c tp'); }
      return { h: x, an: 'y', tx: o.tx == null ? -38 : o.tx };
    },
    globe: function (o) {
      var N = o.N == null ? 8 : o.N, Dm = o.D || 150, lat = o.lat || [], x = '', i;
      for (i = 0; i < N; i++) x += F(Dm, Dm, 'rotateY(' + r(i * 180 / N) + 'deg)', 'c gw');
      lat.forEach(function (a) { var d = Dm * Math.cos(a * D); x += F(d, d, 'translateY(' + r(-Dm / 2 * Math.sin(a * D)) + 'px) rotateX(90deg)', 'c gw'); });
      if (o.dots) x += FAM.dots({ n: o.dots, R: Dm * .36, sz: 7 }).h;
      return { h: x, an: 'y' };
    },
    dots: function (o) {
      var n = o.n || 60, R = o.R || 78, sz = o.sz || 9, x = '', i, y, rr, a;
      for (i = 0; i < n; i++) { y = 1 - i / (n - 1) * 2; rr = Math.sqrt(1 - y * y); a = i * GOLD; x += DOT(sz, 'translate3d(' + r(Math.cos(a) * rr * R) + 'px,' + r(y * R) + 'px,' + r(Math.sin(a) * rr * R) + 'px)', o.duo && i % 2 ? 'b2' : ''); }
      return { h: x, an: 'y' };
    },
    galaxy: function (o) {
      var arms = o.arms || 2, n = o.n || 44, R = o.R || 88, rnd = rng(o.seed || 7), x = '', a, i, t, ang, d;
      for (a = 0; a < arms; a++) for (i = 0; i < n; i++) { t = (i + 1) / n; ang = t * (o.turn || 2.4) * Math.PI + a * 2 * Math.PI / arms + rnd() * .35; d = 4 + (1 - t) * 7 + rnd() * 3; x += DOT(d, 'translate3d(' + r(Math.cos(ang) * t * R) + 'px,' + r((rnd() - .5) * 7) + 'px,' + r(Math.sin(ang) * t * R) + 'px)', i % 3 ? '' : 'b2'); }
      x += DOT(20, 'translate3d(0,0,0)', 'b2');
      return { h: x, an: 'y', tx: -62 };
    },
    helix: function (o) {
      var N = o.N || 24, T = o.turns || 2, H = o.H || 160, R = o.R || 42, off = o.off || [0, 180], sz = o.sz || 11, x = '', i, k, t, a, y, st = o.stairs;
      for (i = 0; i < N; i++) {
        t = N > 1 ? i / (N - 1) : 0; y = (t - .5) * H; a = t * T * 360;
        if (st) { x += F(R, 24, 'translateY(' + r(y) + 'px) rotateY(' + r(a) + 'deg) translateX(' + r(R * .5 + 5) + 'px) rotateX(90deg)', 'q'); continue; }
        for (k = 0; k < off.length; k++) { var ang = (a + off[k]) * D; x += DOT(sz, 'translate3d(' + r(Math.sin(ang) * R) + 'px,' + r(y) + 'px,' + r(Math.cos(ang) * R) + 'px)', k % 2 && !o.same ? 'b2' : ''); }
        if (o.rungs && i % o.rungs === 0) x += F(R * 2, 3, 'translateY(' + r(y) + 'px) rotateY(' + r(a - 90) + 'deg)', 'ln');
      }
      if (st) x += F(12, H + 24, 'none', 'q') + F(12, H + 24, 'rotateY(90deg)', 'q');
      return { h: x, an: 'y', tx: o.tx };
    },
    orbits: function (o) {
      var x = '', pl = o.planets || [], i;
      x += DOT(o.sun || 30, 'translate3d(0,0,0)', 'b2');
      pl.forEach(function (p, i) { x += F(p[0] * 2, p[0] * 2, 'rotateX(90deg)', 'c ring') + '<i class="k3-arm" style="--d:' + p[2] + 's;animation-delay:-' + (i * 1.7) + 's">' + DOT(p[1], 'translateX(' + p[0] + 'px)', i % 2 ? 'b2' : '') + '</i>'; });
      return { h: x, an: 'no', rs: 'transform:rotateY(-20deg)' };
    },
    atom: function (o) {
      var x = '', k, R = o.R || 76, n = o.n || 3;
      x += DOT(16, 'translate3d(-4px,-2px,3px)', 'b2') + DOT(16, 'translate3d(5px,3px,-2px)') + DOT(14, 'translate3d(0,-6px,-4px)');
      for (k = 0; k < n; k++) x += G(F(R * 2, R * 2, 'rotateX(90deg)', 'c ring') + '<i class="k3-arm" style="--d:' + (3.2 + k * .7) + 's;animation-delay:-' + k * 1.1 + 's">' + DOT(10, 'translateX(' + R + 'px)', k % 2 ? 'b2' : '') + '</i>', 'transform:rotateY(' + k * (180 / n) + 'deg) rotateZ(64deg)');
      return { h: x, an: 'y', rs: '--sp:26s' };
    },
    saturn: function (o) {
      var x = DOT(o.p || 62, 'translate3d(0,0,0)', 'b2');
      x += F(150, 150, 'rotateX(78deg)', 'c', '', ';border-width:11px;background:none;border-color:color-mix(in srgb,var(--a) 70%,transparent)') + F(116, 116, 'rotateX(78deg)', 'c', '', ';border-width:5px;background:none;border-color:color-mix(in srgb,var(--b) 75%,transparent)');
      if (o.moon) x += '<i class="k3-arm" style="--d:6s">' + DOT(14, 'translateX(92px)') + '</i>';
      return { h: x, an: 'y', tx: -20, tz: -14 };
    },
    gyro: function (o) {
      var x = '', rings = o.rings || [[160, 9, 'none'], [130, 7, 'rotateX(62deg)'], [100, 5, 'rotateY(90deg) rotateX(62deg)']];
      rings.forEach(function (g, i) { x += G(F(g[0], g[0], 'none', 'c gr', '', ';animation:k3y ' + g[1] + 's linear infinite' + (i % 2 ? ' reverse' : '') + ';' + (o.arcs ? 'border-width:5px;background:none;border-color:var(--a) var(--b) var(--a) var(--b)' : '')), 'transform:' + g[2]); });
      x += DOT(18, 'translate3d(0,0,0)', 'b2');
      return { h: x, an: 'no', tx: -22 };
    },
    carousel: function (o) {
      var n = o.n || 6, cw = o.cw || 54, ch = o.ch || 78, rad = o.rad || Math.round(cw / 2 / Math.tan(Math.PI / n)) + 8, gl = ['◆', '●', '▲', '★', '✦', '■', '♥', '☀'], x = '', i;
      for (i = 0; i < n; i++) x += F(cw, ch, 'rotateY(' + r(i * 360 / n) + 'deg) translateZ(' + rad + 'px)', 'q rr gl', gl[i % gl.length]);
      return { h: x, an: 'y' };
    },
    stack: function (o) {
      var n = o.n || 4, S = o.S || 104, gap = o.gap || 22, x = '', i;
      for (i = 0; i < n; i++) x += '<i class="k3-f ' + (o.round ? 'q rr' : 'q') + ' k3-lift" style="width:' + S + 'px;height:' + S + 'px;margin:' + -S / 2 + 'px 0 0 ' + -S / 2 + 'px;transform:translateY(' + r((n / 2 - i) * gap - gap / 2) + 'px) rotateX(90deg);animation-delay:-' + (i * .45) + 's"></i>';
      return { h: x, an: 'y', rs: '--sp:30s', tx: -26 };
    },
    ripple: function (o) {
      var n = o.n || 5, x = '', i;
      for (i = 0; i < n; i++) x += F(150, 150, 'rotateX(90deg)', (o.sq ? 'q' : 'c') + ' rip', '', ';animation-delay:-' + r(i * 4 / n) + 's');
      return { h: x, an: o.sq ? 'y' : 'no', tx: o.sq ? -46 : -40, rs: o.sq ? '--sp:40s' : '' };
    },
    tower: function (o) {
      var n = o.n || 16, S = o.S || 90, H = o.H || 170, step = o.step || 9, tp = o.taper || 0, sh = o.shape || 'q', x = '', i, t, s, y;
      for (i = 0; i < n; i++) {
        t = i / (n - 1); s = S * (1 - tp * t); y = H / 2 - t * H;
        var tf = 'translateY(' + r(y) + 'px) rotateY(' + r(step * i) + 'deg) rotateX(90deg)';
        x += sh === 'c' ? F(s, s, tf, 'c tf') : sh === 'q' ? F(s, s, tf, 'q tf') : P(s, s, tf, ngon(sh === 't' ? 3 : 6, 0), '');
      }
      return { h: x, an: 'y', tx: -18 };
    },
    bars: function (o) {
      var g = o.g || 4, s = 36, x = '', i, j, rnd = rng(o.seed || 3), H, hf;
      for (i = 0; i < g; i++) for (j = 0; j < g; j++) {
        H = 44 + rnd() * 70;
        hf = F(s - 4, H, 'translateZ(' + (s - 4) / 2 + 'px) translateY(' + -H / 2 + 'px)') + F(s - 4, H, 'rotateY(90deg) translateZ(' + (s - 4) / 2 + 'px) translateY(' + -H / 2 + 'px)') + F(s - 4, s - 4, 'translateY(' + -H + 'px) rotateX(90deg)');
        x += G('<i class="k3-g k3-bar" style="animation-delay:-' + r(rnd() * 2.4) + 's;animation-duration:' + r(2 + rnd() * 1.4) + 's">' + hf + '</i>', 'transform:translate3d(' + r((i - (g - 1) / 2) * s) + 'px,50px,' + r((j - (g - 1) / 2) * s) + 'px)');
      }
      return { h: x, an: 'no', rs: 'transform:rotateY(-38deg)', tx: -26 };
    },
    tunnel: function (o) {
      var n = o.n || 9, S = o.S || 92, x = '', i, sh = o.shape || 'q';
      for (i = 0; i < n; i++) {
        var ex = ';animation-delay:-' + r(i * 4.5 / n) + 's;transform:none';
        x += sh === 'c' ? F(S, S, 'none', 'c k3-fw', '', ex) : sh === 'q' ? F(S, S, 'none', 'q k3-fw', '', ex) : P(S, S, 'none', ngon(6, 0), ex + ';').replace('class="k3-f p"', 'class="k3-f p k3-fw"');
      }
      return { h: x, an: 'sw2', rs: '--sp:9s', tx: -6 };
    },
    coin: function (o) {
      var x = '', i, g = o.g || '₹';
      for (i = 0; i < 9; i++) x += F(104, 104, 'translateZ(' + r((i - 4) * 1.5) + 'px)', 'coin' + (i && i < 8 ? ' mid' : ''), i === 0 || i === 8 ? g : '');
      return { h: x, an: 'y', tx: -10, rs: '--sp:7s' };
    },
    wave: function (o) {
      var g = o.g || 6, c = o.c || 21, x = '', i, j, d;
      for (i = 0; i < g; i++) for (j = 0; j < g; j++) {
        d = Math.sqrt(Math.pow(i - (g - 1) / 2, 2) + Math.pow(j - (g - 1) / 2, 2));
        x += o.bars ? '<i class="k3-bar" style="left:calc(50% + ' + r((i - (g - 1) / 2) * c) + 'px);top:50%;width:9px;height:70px;margin:-70px 0 0 -4px;border-radius:5px;background:linear-gradient(var(--b),var(--a));animation-delay:-' + r(d * .22) + 's;translate:0 0 ' + r((j - (g - 1) / 2) * c) + 'px"></i>'
          : DOT(o.sz || 11, 'translate3d(' + r((i - (g - 1) / 2) * c) + 'px,0,' + r((j - (g - 1) / 2) * c) + 'px)', (i + j) % 2 && o.duo ? 'b2 k3-wv' : 'k3-wv', ';animation-delay:-' + r(d * .28) + 's');
      }
      return { h: x, an: 'sw', rs: '--sp:12s', tx: -34 };
    },
    chain: function (o) {
      var N = o.N || 7, x = '', i;
      for (i = 0; i < N; i++) x += F(54, 32, 'translateX(' + r((i - (N - 1) / 2) * (o.gap || 29)) + 'px)' + (i % 2 ? ' rotateX(90deg)' : ''), 'st', '', i % 2 ? ';border-color:var(--b)' : '');
      return { h: x, an: 'y', tx: -18, rs: '--sp:20s' };
    },
    mobius: function (o) {
      var N = 44, R = o.R || 54, W = o.W || 36, tw = o.tw || 1, seg = 2 * Math.PI * R / N + 1.6, x = '', i, a;
      for (i = 0; i < N; i++) { a = i * 360 / N; x += F(seg, W, 'rotateY(' + r(a) + 'deg) translateX(' + R + 'px) rotateZ(' + r(a * tw / 2) + 'deg) rotateY(90deg)', 'q'); }
      return { h: x, an: 'y', tx: o.tx == null ? -50 : o.tx, rs: '--sp:18s' };
    },
    text: function (o) {
      var x = '', i, L = 11;
      for (i = 0; i < L; i++) x += F(200, 110, 'translateZ(' + r((i - (L - 1) / 2) * 2.6) + 'px)', 'tx' + (i === L - 1 ? ' fr' : ''), o.w, ';font-size:' + (o.fs || 78) + 'px');
      return { h: x, an: 'sw', rs: '--sp:7s', tx: -6 };
    },
    ui: function (o) {
      var k = o.k, x = '';
      if (k === 'windows') {
        [[-22, -26, -46], [0, 0, 0], [22, 26, 46]].forEach(function (p, i) {
          x += F(132, 90, 'translate3d(' + p[0] + 'px,' + p[1] + 'px,' + p[2] + 'px)', 'win', '<i class="h"></i><i style="left:10px;top:24px;width:46%;height:8px"></i><i style="left:10px;top:38px;width:70%;height:6px;opacity:.35"></i><i class="b" style="left:10px;bottom:10px;width:' + (40 + i * 14) + '%;height:20px"></i>');
        });
      } else if (k === 'dash') {
        [[-34, -30, 30], [34, -26, -10], [-30, 32, -30], [36, 34, 20]].forEach(function (p, i) {
          x += F(66, 52, 'translate3d(' + p[0] + 'px,' + p[1] + 'px,' + p[2] + 'px)', 'win', '<i class="h" style="height:9px"></i>' + [0, 1, 2, 3].map(function (b) { return '<i class="b" style="left:' + (8 + b * 14) + 'px;bottom:6px;width:9px;height:' + (10 + ((b + i) % 3) * 9) + 'px"></i>'; }).join(''));
        });
      } else if (k === 'phone') {
        x += F(64, 128, 'translateZ(-5px)', 'ph', '', ';background:#0b1020') + F(64, 128, 'translateZ(0)', 'ph', '<i class="n"></i><i style="left:9px;top:22px;width:46px;height:34px;background:rgba(255,255,255,.85)"></i>' + [0, 1, 2, 3].map(function (t) { return '<i style="left:' + (9 + (t % 2) * 25) + 'px;top:' + (64 + ((t / 2) | 0) * 25) + 'px;width:21px;height:21px;opacity:.5"></i>'; }).join(''));
        x += F(64, 128, 'translateZ(-10px)', 'ph', '', ';background:#0b1020');
      } else {
        x += F(128, 92, 'translateZ(-5px)', 'ph', '', ';background:#0b1020') + F(128, 92, 'translateZ(0)', 'ph', '<i style="left:10px;top:10px;width:46%;height:10px"></i>' + [0, 1, 2, 3, 4, 5].map(function (t) { return '<i style="left:' + (10 + (t % 3) * 36) + 'px;top:' + (30 + ((t / 3) | 0) * 28) + 'px;width:30px;height:22px;opacity:.5"></i>'; }).join(''));
      }
      return { h: x, an: 'sw', rs: '--sp:9s', tx: -8 };
    },
    cradle: function (o) {
      var n = o.n || 5, g = 24, x = '', i, w = n * g + 26;
      x += F(w, 5, 'translateY(-72px)', 'q', '', ';background:var(--a);border-radius:3px') + F(5, 74, 'translate3d(' + -w / 2 + 'px,-35px,0)', 'q', '', ';background:var(--a);border:0') + F(5, 74, 'translate3d(' + w / 2 + 'px,-35px,0)', 'q', '', ';background:var(--a);border:0') + F(w, 5, 'translate3d(0,2px,0)', 'q', '', ';background:var(--b);border:0;opacity:.6;transform:translateY(2px) rotateX(90deg);height:60px;margin-top:-30px');
      for (i = 0; i < n; i++) x += '<i class="k3-nc' + (i === 0 ? ' l' : i === n - 1 ? ' r' : '') + '" style="left:calc(50% + ' + r((i - (n - 1) / 2) * g) + 'px);top:calc(50% - 70px);width:0;height:0"><i style="position:absolute;left:-.7px;top:0;width:1.5px;height:84px;background:var(--a);opacity:.7"></i><i class="k3-ball" style="width:' + (g - 1) + 'px;height:' + (g - 1) + 'px;left:' + -(g - 1) / 2 + 'px;top:73px"></i></i>';
      return { h: x, an: 'no', rs: 'transform:rotateY(-26deg)', tx: -8 };
    },
    burst: function (o) {
      var n = o.n || 26, L = o.L || 78, x = '', i, th, ph, t;
      for (i = 0; i < n; i++) { th = Math.acos(1 - 2 * (i + .5) / n) / D; ph = i * GOLD / D; t = 'rotateY(' + r(ph) + 'deg) rotateX(' + r(th) + 'deg)'; x += F(2, L, t + ' translateY(' + -L / 2 + 'px)', 'ln') + DOT(o.tip || 9, t + ' translateY(' + -L + 'px)', i % 3 ? '' : 'b2'); }
      return { h: x, an: 'y' };
    },

    /* polyhedra: o.k = ico | dodeca | cubocta | geoDome | geoBall | foot | stella */
    poly: function (o) {
      var R = o.R || 66, x = '', m, i, fc = o.cls || '';
      if (o.k === 'ico') { m = ico(R); m.F.forEach(function (f) { x += FACE(f.map(function (i) { return m.V[i]; }), fc); }); }
      else if (o.k === 'dodeca') { dual(ico(R * 1.25), R).forEach(function (f) { x += FACE(f, fc); }); }
      else if (o.k === 'foot') { trunc(ico(R * 1.18), R).forEach(function (f) { x += FACE(f.pts, f.k === 'pent' ? 'pf' : fc); }); }
      else if (o.k === 'geoDome') {
        m = subdiv(ico(R), R); m.F.forEach(function (f) { var q = f.map(function (i) { return m.V[i]; }); if (cen(q)[1] <= .01) x += FACE(q.map(function (p) { return [p[0], p[1] + R * .42, p[2]]; }), fc); });
        return { h: x, an: 'y', tx: -24 };
      }
      else if (o.k === 'geoBall') {
        m = subdiv(ico(R), R); var seen = {};
        m.F.forEach(function (f) { for (i = 0; i < 3; i++) { var a = f[i], b = f[(i + 1) % 3], key = a < b ? a + '_' + b : b + '_' + a; if (!seen[key]) { seen[key] = 1; x += EDGE(m.V[a], m.V[b], 2.4, vnorm(vmid(m.V[a], m.V[b]))); } } });
        m.V.forEach(function (p, j) { if (j < 12) x += PNT(p, 10, 'b2'); });
      }
      else if (o.k === 'cubocta') {
        var s = R * .78, T = [], q;
        [-1, 1].forEach(function (a) { [-1, 1].forEach(function (b) { [-1, 1].forEach(function (c) { T.push([[a * s, b * s, 0], [a * s, 0, c * s], [0, b * s, c * s]]); }); }); });
        T.forEach(function (t) { x += FACE(t, fc); });
        [-1, 1].forEach(function (sg) {
          x += FACE([[sg * s, s, 0], [sg * s, 0, s], [sg * s, -s, 0], [sg * s, 0, -s]], fc);
          x += FACE([[s, sg * s, 0], [0, sg * s, s], [-s, sg * s, 0], [0, sg * s, -s]], fc);
          x += FACE([[s, 0, sg * s], [0, s, sg * s], [-s, 0, sg * s], [0, -s, sg * s]], fc);
        });
      }
      else if (o.k === 'stella') {
        var c = R * .66, A = [[c, c, c], [c, -c, -c], [-c, c, -c], [-c, -c, c]], B = A.map(function (p) { return vmul(p, -1); });
        [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].forEach(function (f) { x += FACE(f.map(function (i) { return A[i]; }), fc) + FACE(f.map(function (i) { return B[i]; }), 'pf'); });
      }
      return { h: x, an: o.an || 'y', tx: -20 };
    },
    hyper: function (o) {
      var R = o.R || 62, q = o.q || .46, x = '', V1 = [], V2 = [], i, j, k;
      for (i = -1; i <= 1; i += 2) for (j = -1; j <= 1; j += 2) for (k = -1; k <= 1; k += 2) { V1.push([i * R, j * R, k * R]); V2.push([i * R * q, j * R * q, k * R * q]); }
      function link(A, w, dbl) { for (i = 0; i < 8; i++) for (j = i + 1; j < 8; j++) { var d = [0, 1, 2].filter(function (t) { return A[i][t] !== A[j][t]; }).length; if (d === 1) { var m = vmid(A[i], A[j]); x += EDGE(A[i], A[j], w, vnorm(m)) + (dbl ? EDGE(A[i], A[j], w, vnorm(vcross(vnorm(vsub(A[j], A[i])), vnorm(m)))) : ''); } } }
      link(V1, 2.4, 1); link(V2, 2.4, 0);
      for (i = 0; i < 8; i++) x += EDGE(V1[i], V2[i], 2, vnorm(vcross(vnorm(V1[i]), [0, 1, .3])));
      for (i = 0; i < 8; i++) x += PNT(V1[i], 8, 'b2') + PNT(V2[i], 6, '');
      return { h: x, an: 'xy', rs: '--sp:' + (o.sp || 22) + 's' };
    },
    knot: function (o) {
      var N = o.N || 90, p = o.p || 2, q = o.q || 3, R = o.R || 70, sz = o.sz || 12, x = '', i, t, rr;
      for (i = 0; i < N; i++) { t = i / N * Math.PI * 2; rr = Math.cos(q * t) + 2; x += PNT(vmul([rr * Math.cos(p * t), -Math.sin(q * t) * 1.15, rr * Math.sin(p * t)], R / 3), sz, i % 2 ? 'b2' : ''); }
      return { h: G(x, 'transform:rotateY(32deg)'), an: 'y', tx: -30 };
    },
    lorenz: function (o) {
      var N = o.N || 130, x = '', X = 1, Y = 1, Z = 1, pts = [], i, st, dt = .0075, dx, dy, dz;
      for (st = 0; st < 4600; st++) { dx = 10 * (Y - X); dy = X * (28 - Z) - Y; dz = X * Y - 8 / 3 * Z; X += dx * dt; Y += dy * dt; Z += dz * dt; if (st >= 1600 && (st - 1600) % Math.floor(3000 / N) === 0) pts.push([X, Y, Z]); }
      pts = pts.slice(0, N);
      pts.forEach(function (p, j) { x += PNT([p[0] * 4.4, -(p[2] - 25) * 3.3, p[1] * 3.2], 6 + 7 * j / N, p[0] > 0 ? 'b2' : ''); });
      return { h: G(x, 'transform:rotateY(-24deg)'), an: 'y', tx: -12, rs: '--sp:' + (o.sp || 26) + 's' };
    },
    bloom: function (o) {
      var N = o.N || 72, c = o.c || 9.2, x = '', i, a, rr, y, sz;
      for (i = 1; i <= N; i++) { a = i * GOLD; rr = c * Math.sqrt(i); y = -Math.pow(rr / 70, 2) * 52 + 26; sz = 9 + rr * .2; x += F(sz, sz, 'translate3d(' + r(Math.cos(a) * rr) + 'px,' + r(y) + 'px,' + r(Math.sin(a) * rr) + 'px) rotateX(90deg)', 'c ' + (i % 3 ? 'bl' : 'bl b2f')); }
      return { h: x, an: 'y', tx: -30, rs: '--sp:' + (o.sp || 24) + 's' };
    },
    shell: function (o) {
      var N = o.N || 17, x = '', i, a, rr, pr, px, py, k;
      for (i = 0; i < N; i++) {
        a = i * .52; rr = 3 * Math.pow(1.15, i); pr = 5.2 * Math.pow(1.15, i);
        px = Math.cos(a) * pr - 8; py = -Math.sin(a) * pr;
        for (k = -1; k <= 1; k++) x += F(rr * 2, rr * 2, 'translate3d(' + r(px) + 'px,' + r(py) + 'px,' + (k * 7) + 'px)', 'c' + (k ? ' tf' : ''));
      }
      return { h: x, an: 'y', tx: -14, rs: '--sp:22s' };
    },
    gears: function (o) {
      function gear(Z, Rr, th, cls) {
        var pts = [], k, a0, w = 360 / Z, out = '', pitch = Rr, d = Rr * .13, pp = [];
        for (k = 0; k < Z; k++) { a0 = k * w; [[-.26, pitch - d], [-.17, pitch + d * .4], [.17, pitch + d * .4], [.26, pitch - d]].forEach(function (q) { pp.push([a0 + q[0] * w, q[1]]); }); }
        var S2 = 2 * (pitch + d) + 2, poly = pp.map(function (q) { return r(50 + 50 * q[1] * Math.sin(q[0] * D) / (S2 / 2)) + ',' + r(50 - 50 * q[1] * Math.cos(q[0] * D) / (S2 / 2)); }).join(' ');
        for (k = 0; k < 6; k++) out += P(S2, S2, 'translateZ(' + r((k - 2.5) * th / 5) + 'px)', poly, k === 5 ? '' : '');
        out += F(Rr * .5, Rr * .5, 'translateZ(' + r(th / 2 + .6) + 'px)', 'c hub');
        return out;
      }
      var A = gear(12, 46, 16), B = gear(10, 38, 16);
      return { h: G(G(A, '', 'k3-gz'), 'transform:translate3d(-40px,0,0)') + G(G(B, '', 'k3-gz rv'), 'transform:translate3d(39px,0,0) rotateZ(18deg)'), an: 'sw2', tx: -10, rs: '--sp:12s' };
    },
    armil: function (o) {
      var x = '', R = 76;
      x += F(2 * R, 2 * R, 'none', 'c gw') + F(2 * R, 2 * R, 'rotateY(90deg)', 'c gw') + F(2 * R, 2 * R, 'rotateX(90deg)', 'c gr') + G(F(2 * R * .92, 2 * R * .92, 'rotateX(90deg)', 'c ring'), 'transform:rotateZ(23deg)');
      [-1, 1].forEach(function (s) { var yy = s * R * .42, d = 2 * Math.sqrt(R * R - yy * yy); x += F(d, d, 'translateY(' + r(yy) + 'px) rotateX(90deg)', 'c ring'); });
      x += F(2.4, 2 * R + 34, 'none', 'ln') + F(2.4, 2 * R + 34, 'rotateY(90deg)', 'ln') + DOT(34, 'translate3d(0,0,0)', 'b2');
      x += '<i class="k3-arm" style="--d:7s">' + DOT(12, 'translateX(' + R + 'px)') + '</i>' + '<i class="k3-arm" style="--d:11s;animation-delay:-3s;transform:rotateZ(23deg)">' + DOT(9, 'translateX(' + R * .92 + 'px)', 'b2') + '</i>';
      return { h: x, an: 'y', tz: -23, tx: -22, rs: '--sp:30s' };
    },
    hourglass: function (o) {
      var h = 62, R = 44, x = '', pyr = FAM.pyr({ n: 10, R: R, h: h }).h, i;
      x += P(2 * R + 14, 2 * R + 14, 'translateY(' + -(h + 4) + 'px) rotateX(90deg)', ngon(10), ';') + P(2 * R + 14, 2 * R + 14, 'translateY(' + (h + 4) + 'px) rotateX(90deg)', ngon(10), ';');
      x += G(pyr, 'transform:translateY(' + (h / 2) + 'px)') + G(pyr, 'transform:translateY(' + -(h / 2) + 'px) scaleY(-1)');
      for (i = 0; i < 3; i++) x += F(4, 2 * h + 8, 'rotateY(' + (i * 120 + 30) + 'deg) translateZ(' + (R + 12) + 'px)', 'q pole') + F(4, 2 * h + 8, 'rotateY(' + (i * 120 + 120) + 'deg) translateZ(' + (R + 12) + 'px)', 'q pole');
      for (i = 0; i < 9; i++) x += PNT([Math.cos(i * 2.4) * (4 + i * 2.1), h - 5 - i * 1.4, Math.sin(i * 2.4) * (4 + i * 2.1)], 7, 'sand');
      for (i = 0; i < 4; i++) x += '<i class="k3-sf" style="animation-delay:-' + i * .45 + 's">' + DOT(5, 'translate3d(0,0,0)', 'sand') + '</i>';
      return { h: x, an: 'y', tx: -20, rs: '--sp:20s' };
    },
    mountain: function (o) {
      var n = o.n || 11, x = '', i, k, rnd = rng(o.seed || 4), R, pts, y, a;
      for (i = 0; i < n; i++) {
        R = 72 * Math.pow(1 - i / n, .85); pts = [];
        for (k = 0; k < 22; k++) { a = k / 22 * 2 * Math.PI; var q = R * (.86 + rnd() * .16) / R; pts.push(r(50 + 50 * q * Math.sin(a)) + ',' + r(50 + 50 * q * Math.cos(a))); }
        y = 60 - i * (118 / n);
        x += P(2 * R + 2, 2 * R + 2, 'translateY(' + r(y) + 'px) rotateX(90deg)', pts.join(' '), ';filter:brightness(' + r(.7 + i * .035) + ')');
      }
      return { h: x, an: 'y', tx: -34, rs: '--sp:26s' };
    },
    surface: function (o) {
      var g = o.g || 8, c = o.c || 19, x = '', i, j, X, Z, h, hx, hz, n, e1, e2, amp = o.amp || 15;
      function H(a, b) { return -amp * (Math.sin(a * .034) * Math.cos(b * .034) + .35 * Math.sin(a * .06 + b * .05)); }
      for (i = 0; i < g; i++) for (j = 0; j < g; j++) {
        X = (i - (g - 1) / 2) * c; Z = (j - (g - 1) / 2) * c; h = H(X, Z); hx = (H(X + 1, Z) - H(X - 1, Z)) / 2; hz = (H(X, Z + 1) - H(X, Z - 1)) / 2;
        e1 = vnorm([1, hx, 0]); e2 = vnorm([0, hz, 1]); n = vnorm(vcross(e1, e2));
        x += F(c * 1.14, c * 1.14, mtx(e1, e2, n, [X, h, Z]), 'q');
      }
      return { h: x, an: 'y', tx: -42, rs: '--sp:' + (o.sp || 22) + 's' };
    },
    cloud: function (o) {
      var n = o.n || 46, R = o.R || 78, rnd = rng(o.seed || 11), x = '', i, u, v, w, d;
      for (i = 0; i < n; i++) { u = rnd() * 2 - 1; v = rnd() * Math.PI * 2; w = Math.cbrt(rnd()) * R; d = Math.sqrt(1 - u * u); x += DOT(3 + rnd() * 6, 'translate3d(' + r(d * Math.cos(v) * w) + 'px,' + r(u * w) + 'px,' + r(d * Math.sin(v) * w) + 'px)', i % 3 ? '' : 'b2'); }
      return { h: x, an: o.an || 'y' };
    }
  };

  /* ---------- catalogue ---------- */
  var LIST = [], BY = {};
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function v(name, cat, fam, o, pal, mode, sp) { var e = { id: slug(name), name: name, cat: cat, fam: fam, o: o || {}, pal: pal || 'th', mode: mode || 'glass', sp: sp || 16 }; LIST.push(e); BY[e.id] = e; }
  var CL = ['#ef4444', '#f97316', '#fafafa', '#facc15', '#22c55e', '#3b82f6'];
  var PH = 'Polyhedra', MK = 'Math & Nature', MC = 'Machines', S = 'Shapes', C = 'Crystals', R_ = 'Rings & Globes', SP = 'Space & Orbits', DN = 'Science & DNA', PT = 'Particles', UI = 'Cards & UI', DM = 'Data & Motion', TY = 'Type & Coins', FN = 'Fun';
  v('Glass Cube', S, 'cube', {}, 'th', 'glass', 18); v('Wireframe Cube', S, 'cube', {}, 'th', 'wire', 18); v('Solid Cube', S, 'cube', {}, 'th', 'solid', 18); v('Neon Cube', S, 'cube', {}, 'ocean', 'neon', 16);
  v('Sunset Cube', S, 'cube', { an: 'y' }, 'sunset', 'solid', 14); v('Mint Glass Cube', S, 'cube', { S: 110, an: 'x' }, 'mint', 'glass', 12);
  v('Cube in Cube', S, 'cubeIn', {}, 'violet', 'glass', 16); v('Neon Nested Cube', S, 'cubeIn', {}, 'ocean', 'neon', 14); v('Solid Nested Cube', S, 'cubeIn', {}, 'dna', 'wire', 18);
  v('Dice Blue-red', S, 'dice', {}, 'dna', 'glass', 12); v('Dice Sunset', S, 'dice', {}, 'sunset', 'glass', 14); v('Dice Mint', S, 'dice', {}, 'mint', 'glass', 16);
  v('Puzzle Cube Classic', S, 'rubik', { cols: CL }, 'th', 'glass', 16); v('Puzzle Cube Ocean', S, 'rubik', { cols: ['#1d4ed8', '#2f7bff', '#e0f2fe', '#22d3ee', '#0ea5e9', '#312e81'] }, 'th', 'glass', 18); v('Puzzle Cube Sunset', S, 'rubik', { cols: ['#c2410c', '#ff6a3d', '#fff7ed', '#ffb703', '#e11d48', '#7c2d12'] }, 'th', 'glass', 17);
  v('Triangular Prism', S, 'prism', { n: 3, R: 62, H: 100 }, 'ocean', 'glass', 14); v('Pentagonal Prism', S, 'prism', { n: 5 }, 'violet', 'wire', 16); v('Hexagonal Prism', S, 'prism', { n: 6 }, 'mint', 'glass', 16); v('Octagonal Prism', S, 'prism', { n: 8, R: 58 }, 'rose', 'solid', 18);
  v('Cylinder Glass', S, 'prism', { n: 16, R: 50, H: 120 }, 'th', 'glass', 14); v('Cylinder Wire', S, 'prism', { n: 16, R: 50, H: 120 }, 'slate', 'wire', 14); v('Cylinder Solid', S, 'prism', { n: 16, R: 50, H: 120 }, 'ocean', 'solid', 14);
  v('Tetrahedron', C, 'pyr', { n: 3, R: 64, h: 112 }, 'sunset', 'glass', 14); v('Square Pyramid', C, 'pyr', { n: 4 }, 'th', 'glass', 14); v('Wire Pyramid', C, 'pyr', { n: 4 }, 'ocean', 'wire', 14); v('Solid Pyramid', C, 'pyr', { n: 4 }, 'gold', 'solid', 16);
  v('Pentagon Pyramid', C, 'pyr', { n: 5, R: 58 }, 'violet', 'glass', 16); v('Hexagon Pyramid', C, 'pyr', { n: 6, R: 58, h: 100 }, 'mint', 'neon', 15);
  v('Octahedron Glass', C, 'pyr', { n: 4, bi: 1, R: 58, h: 82 }, 'ice', 'glass', 14); v('Octahedron Wire', C, 'pyr', { n: 4, bi: 1, R: 58, h: 82 }, 'th', 'wire', 14); v('Octahedron Solid', C, 'pyr', { n: 4, bi: 1, R: 58, h: 82 }, 'rose', 'solid', 16);
  v('Gem Five-sided', C, 'pyr', { n: 5, bi: 1, R: 54, h: 84 }, 'violet', 'glass', 15); v('Gem Six-sided', C, 'pyr', { n: 6, bi: 1, R: 54, h: 80 }, 'dna', 'solid', 16); v('Diamond Eight-sided', C, 'pyr', { n: 8, bi: 1, R: 58, h: 70 }, 'ice', 'glass', 17); v('Crystal Needle', C, 'pyr', { n: 6, bi: 1, R: 30, h: 100 }, 'lime', 'wire', 12);
  v('Glass Torus', R_, 'torus', {}, 'th', 'glass', 14); v('Wire Torus', R_, 'torus', {}, 'ocean', 'wire', 14); v('Neon Torus', R_, 'torus', {}, 'violet', 'neon', 12); v('Solid Torus', R_, 'torus', {}, 'sunset', 'solid', 16); v('Thin Ring', R_, 'torus', { N: 30, R: 72, r: 8, tx: -58 }, 'mint', 'wire', 18);
  v('Wire Globe', R_, 'globe', { N: 8, lat: [-60, -30, 0, 30, 60] }, 'ocean', 'wire', 16); v('Meridian Globe', R_, 'globe', { N: 14 }, 'th', 'glass', 14); v('Latitude Globe', R_, 'globe', { N: 0, lat: [-75, -55, -35, -15, 0, 15, 35, 55, 75] }, 'violet', 'wire', 16); v('Neon Globe', R_, 'globe', { N: 10, lat: [-45, 0, 45] }, 'mint', 'neon', 14); v('Globe with Dots', R_, 'globe', { N: 6, lat: [0], dots: 36 }, 'dna', 'wire', 18);
  v('Gyroscope', R_, 'gyro', {}, 'th', 'glass', 10); v('Neon Gyroscope', R_, 'gyro', {}, 'violet', 'neon', 10); v('Arc Gyroscope', R_, 'gyro', { arcs: 1 }, 'ocean', 'wire', 10);
  v('Mobius Glass', R_, 'mobius', {}, 'th', 'glass', 16); v('Mobius Gradient', R_, 'mobius', {}, 'sunset', 'solid', 16); v('Mobius Wire', R_, 'mobius', {}, 'mint', 'wire', 16); v('Double Twist Band', R_, 'mobius', { tw: 2 }, 'violet', 'glass', 18);
  v('Chain Links', R_, 'chain', { N: 5, gap: 25 }, 'th', 'glass', 20); v('Long Chain', R_, 'chain', { N: 7, gap: 16 }, 'sunset', 'glass', 22);
  v('Solar System', SP, 'orbits', { sun: 32, planets: [[44, 10, 6], [70, 14, 10], [96, 12, 15]] }, 'sunset', 'wire', 10); v('Binary Stars', SP, 'orbits', { sun: 26, planets: [[40, 20, 5], [66, 9, 8]] }, 'ocean', 'wire', 10); v('Moon and Planet', SP, 'orbits', { sun: 54, planets: [[76, 14, 7]] }, 'ice', 'wire', 10);
  v('Saturn', SP, 'saturn', {}, 'gold', 'glass', 24); v('Neon Saturn', SP, 'saturn', { moon: 1 }, 'violet', 'neon', 20); v('Atom', SP, 'atom', {}, 'th', 'wire', 26); v('Neon Atom', SP, 'atom', { n: 4 }, 'ocean', 'neon', 26);
  v('Galaxy Spiral', SP, 'galaxy', {}, 'violet', 'glass', 24); v('Dense Galaxy', SP, 'galaxy', { arms: 3, n: 36, turn: 3 }, 'ice', 'glass', 28);
  v('DNA Blue-red', DN, 'helix', { rungs: 2, N: 26, turns: 2.1 }, 'dna', 'glass', 12); v('DNA Theme', DN, 'helix', { rungs: 2, N: 26, turns: 2.1 }, 'th', 'glass', 12); v('DNA Neon', DN, 'helix', { rungs: 3, N: 30, turns: 2.4, sz: 9 }, 'ocean', 'glass', 11);
  v('DNA Sunset', DN, 'helix', { rungs: 2, N: 24, turns: 1.8, sz: 13 }, 'sunset', 'glass', 13); v('Triple Helix', DN, 'helix', { off: [0, 120, 240], N: 22, turns: 2, sz: 10 }, 'violet', 'glass', 12);
  v('Spring Coil', DN, 'helix', { off: [0], N: 34, turns: 5, R: 38, sz: 9, H: 150 }, 'mint', 'glass', 10); v('Spiral Stairs', DN, 'helix', { stairs: 1, N: 20, turns: 1.5, R: 56, H: 150 }, 'ocean', 'solid', 16); v('Wide Helix', DN, 'helix', { N: 20, turns: 1.5, R: 60, H: 140, sz: 12 }, 'rose', 'glass', 14);
  v('Dot Sphere', PT, 'dots', { n: 54 }, 'th', 'glass', 16); v('Dense Dot Sphere', PT, 'dots', { n: 96, sz: 7 }, 'ocean', 'glass', 18); v('Duo Dot Sphere', PT, 'dots', { n: 70, duo: 1 }, 'dna', 'glass', 16);
  v('Particle Cloud', PT, 'cloud', {}, 'th', 'glass', 20); v('Swirling Cloud', PT, 'cloud', { an: 'xy', n: 52, seed: 5 }, 'violet', 'glass', 22); v('Sea Urchin', PT, 'burst', {}, 'ocean', 'glass', 14); v('Starburst', PT, 'burst', { n: 40, L: 70, tip: 6 }, 'sunset', 'glass', 12);
  v('Card Carousel', UI, 'carousel', { n: 6 }, 'th', 'solid', 14); v('Glass Carousel', UI, 'carousel', { n: 8, cw: 44, ch: 64 }, 'ocean', 'glass', 16); v('Poster Wheel', UI, 'carousel', { n: 7, cw: 48, ch: 90 }, 'violet', 'solid', 16);
  v('Floating Windows', UI, 'ui', { k: 'windows' }, 'th', 'glass', 9); v('Blue-red Windows', UI, 'ui', { k: 'windows' }, 'dna', 'glass', 9); v('Dashboard Cards', UI, 'ui', { k: 'dash' }, 'ocean', 'glass', 10);
  v('Phone Mockup', UI, 'ui', { k: 'phone' }, 'th', 'glass', 8); v('Sunset Phone', UI, 'ui', { k: 'phone' }, 'sunset', 'glass', 8); v('Tablet Mockup', UI, 'ui', { k: 'tablet' }, 'violet', 'glass', 9); v('Mint Tablet', UI, 'ui', { k: 'tablet' }, 'mint', 'glass', 9);
  v('Layered Plates', DM, 'stack', { n: 4 }, 'th', 'glass', 30); v('Wire Plates', DM, 'stack', { n: 6, gap: 16 }, 'ocean', 'wire', 30); v('Data Stack', DM, 'stack', { n: 5, round: 1 }, 'violet', 'solid', 26); v('Ripple Rings', DM, 'ripple', {}, 'th', 'wire', 16); v('Ripple Squares', DM, 'ripple', { sq: 1 }, 'sunset', 'wire', 16);
  v('Twist Tower', DM, 'tower', {}, 'th', 'wire', 18); v('Tapered Twist Tower', DM, 'tower', { taper: .7, n: 20, step: 11 }, 'ocean', 'glass', 18); v('Circle Tower', DM, 'tower', { shape: 'c', n: 14, step: 12 }, 'mint', 'wire', 16); v('Hex Tower', DM, 'tower', { shape: 'h', n: 16, step: 10, taper: .3 }, 'violet', 'glass', 18); v('Triangle Tower', DM, 'tower', { shape: 't', n: 16, step: 14, taper: .5 }, 'rose', 'glass', 16);
  v('Skyline Bars', DM, 'bars', {}, 'th', 'glass', 16); v('Skyline Bars Solid', DM, 'bars', { g: 3, seed: 9 }, 'ocean', 'solid', 16); v('Dot Wave Grid', DM, 'wave', {}, 'th', 'glass', 12); v('Duo Wave Grid', DM, 'wave', { duo: 1, g: 7, sz: 9 }, 'dna', 'glass', 12); v('Bar Wave', DM, 'wave', { bars: 1, g: 7, c: 19 }, 'violet', 'glass', 12);
  v('Square Tunnel', DM, 'tunnel', {}, 'th', 'wire', 9); v('Circle Tunnel', DM, 'tunnel', { shape: 'c' }, 'ocean', 'wire', 9); v('Hex Tunnel', DM, 'tunnel', { shape: 'h' }, 'violet', 'wire', 9); v('Neon Tunnel', DM, 'tunnel', { shape: 'q' }, 'mint', 'neon', 9);
  v('3D M Letter', TY, 'text', { w: 'M.', fs: 110 }, 'th', 'glass', 7); v('3D AI', TY, 'text', { w: 'AI', fs: 100 }, 'violet', 'glass', 7); v('3D SEO', TY, 'text', { w: 'SEO', fs: 78 }, 'ocean', 'glass', 7); v('3D WEB', TY, 'text', { w: 'WEB', fs: 78 }, 'mint', 'glass', 7); v('3D CODE', TY, 'text', { w: 'CODE', fs: 54 }, 'rose', 'glass', 7); v('3D DATA', TY, 'text', { w: 'DATA', fs: 54 }, 'sunset', 'glass', 7);
  v('Gold Rupee Coin', TY, 'coin', { g: '₹' }, 'gold', 'glass', 7); v('Silver Star Coin', TY, 'coin', { g: '★' }, 'slate', 'glass', 7); v('Blue M Coin', TY, 'coin', { g: 'M' }, 'ocean', 'glass', 7);
  v("Newton's Cradle", FN, 'cradle', {}, 'th', 'glass', 8); v("Newton's Cradle Seven", FN, 'cradle', { n: 7 }, 'ocean', 'glass', 8);

  v('Icosahedron Glass', PH, 'poly', { k: 'ico' }, 'ice', 'glass', 18); v('Icosahedron Wire', PH, 'poly', { k: 'ico' }, 'th', 'wire', 18); v('Icosahedron Solid', PH, 'poly', { k: 'ico' }, 'violet', 'solid', 20);
  v('Dodecahedron Glass', PH, 'poly', { k: 'dodeca' }, 'mint', 'glass', 18); v('Dodecahedron Neon', PH, 'poly', { k: 'dodeca' }, 'rose', 'neon', 18); v('Dodecahedron Wire', PH, 'poly', { k: 'dodeca' }, 'ocean', 'wire', 18);
  v('Football Ball', PH, 'poly', { k: 'foot', R: 70 }, 'slate', 'glass', 20); v('Cuboctahedron', PH, 'poly', { k: 'cubocta' }, 'sunset', 'glass', 18); v('Stella Octangula', PH, 'poly', { k: 'stella' }, 'violet', 'glass', 16);
  v('Geodesic Dome', PH, 'poly', { k: 'geoDome', R: 78 }, 'th', 'glass', 22); v('Geodesic Ball', PH, 'poly', { k: 'geoBall', R: 74 }, 'ocean', 'neon', 22);
  v('Hypercube', PH, 'hyper', {}, 'th', 'neon', 14); v('Hypercube Violet', PH, 'hyper', { q: .4 }, 'violet', 'neon', 18);
  v('Trefoil Knot', MK, 'knot', { p: 2, q: 3 }, 'th', 'glass', 16); v('Cinquefoil Knot', MK, 'knot', { p: 2, q: 5, N: 110, sz: 10 }, 'violet', 'glass', 20); v('Lissajous Knot', MK, 'knot', { p: 3, q: 4, N: 120, sz: 9 }, 'sunset', 'glass', 22);
  v('Lorenz Attractor', MK, 'lorenz', {}, 'dna', 'glass', 26); v('Fibonacci Bloom', MK, 'bloom', {}, 'rose', 'glass', 24); v('Nautilus Shell', MK, 'shell', {}, 'gold', 'glass', 18);
  v('Wave Surface', MK, 'surface', {}, 'ocean', 'glass', 22); v('Wave Surface Neon', MK, 'surface', { amp: 20 }, 'mint', 'neon', 26); v('Contour Mountain', MK, 'mountain', {}, 'mint', 'solid', 26); v('Contour Mountain Sunset', MK, 'mountain', { seed: 9, n: 13 }, 'sunset', 'solid', 28);
  v('Armillary Sphere', MC, 'armil', {}, 'gold', 'wire', 30); v('Armillary Ocean', MC, 'armil', {}, 'ocean', 'wire', 24); v('Gear Pair', MC, 'gears', {}, 'slate', 'solid', 12); v('Gear Pair Sunset', MC, 'gears', {}, 'sunset', 'solid', 12); v('Hourglass', MC, 'hourglass', {}, 'gold', 'glass', 20);

  var CATS = []; LIST.forEach(function (e) { if (CATS.indexOf(e.cat) < 0) CATS.push(e.cat); });

  /* ---------- build / mount ---------- */
  function build(id, o) {
    var e = BY[id]; if (!e) return null; o = o || {};
    var p = PAL[e.pal] || PAL.th, out = FAM[e.fam](e.o), tx = out.tx != null ? out.tx : (e.o.tx != null ? e.o.tx : -22);
    var box = document.createElement('div'); box.className = 'k3-box s' + (o.size || 2); box.setAttribute('aria-hidden', 'true');
    if (o.scale) box.style.setProperty('--s', o.scale);
    var rs = out.rs || '';
    box.innerHTML = '<div class="k3 m-' + e.mode + '" style="--a:' + p[1] + ';--b:' + p[2] + '"><div class="k3-t" style="--tx:' + tx + 'deg;--tz:' + (out.tz || 0) + 'deg"><i class="k3-r ' + (out.an || 'y') + '" style="--sp:' + e.sp + 's;' + rs + '">' + out.h + '</i></div></div>';
    box.setAttribute('data-k3', id);
    return box;
  }
  var IO = null, HOSTS = [], BOXES = [];
  function watch(box) {
    if (!('IntersectionObserver' in window)) return;
    if (!IO) IO = new IntersectionObserver(function (es) { es.forEach(function (en) { en.target.classList.toggle('k3-off', !en.isIntersecting); }); }, { rootMargin: '120px' });
    box.classList.add('k3-off'); IO.observe(box);
  }
  function unmount() { BOXES.forEach(function (b) { if (IO) IO.unobserve(b); }); HOSTS.forEach(function (h) { h.remove(); }); HOSTS = []; BOXES = []; }
  function host(kind) {
    var h;
    if (kind === 'banner') {
      var main = document.querySelector('main') || document.body, ref = main.querySelector('.inner-hero') || main.querySelector('section');
      h = document.createElement('section'); h.className = 'k3-banner'; h.setAttribute('aria-hidden', 'true');
      if (ref && ref.parentNode) ref.parentNode.insertBefore(h, ref.nextSibling); else main.insertBefore(h, main.firstChild);
    } else { h = document.createElement('div'); h.className = 'k3-corner ' + (kind === 'right' ? 'r' : 'l'); h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
    return h;
  }
  function mount(list) {
    unmount(); if (!list || !list.length) return;
    var hosts = {}, small = window.matchMedia && matchMedia('(max-width:700px)').matches, n = 0;
    list.slice(0, MAX).forEach(function (it) {
      var kind = it.p === 'left' || it.p === 'right' ? it.p : 'banner', b;
      if (small && n >= 3) return;
      b = build(it.id, { size: it.s === 1 || it.s === 3 ? it.s : 2 }); if (!b) return;
      if (!hosts[kind]) { hosts[kind] = host(kind); HOSTS.push(hosts[kind]); }
      hosts[kind].appendChild(b); BOXES.push(b); n++; watch(b);
    });
  }
  window.MK3D = { list: LIST.map(function (e) { return { id: e.id, name: e.name, cat: e.cat }; }), cats: CATS, build: build, mount: mount, unmount: unmount, max: MAX };
})();
