/* marketerr: 3D element library. 34 advanced CSS-only 3D elements (no WebGL, no images, no dependencies).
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

  /* ---------- families: each returns {h: html, an: spin class, tx, tz} ---------- */
  function COL(a, b, inner) { return G(inner, '--a:' + a + ';--b:' + b + ';--ff:color-mix(in srgb,' + a + ' 20%,transparent);--sc:' + a); }
  var CL = { sun: ['#ffd23f', '#ff7b1c'], gold: ['#fbbf24', '#f59e0b'], fire: ['#ff7a18', '#ff2d6f'], rose: ['#fb7185', '#f97316'], violet: ['#a78bfa', '#ec4899'], cyan: ['#22d3ee', '#3b82f6'], blue: ['#3b82f6', '#1d4ed8'], mint: ['#34d399', '#a3e635'], ice: ['#7dd3fc', '#c4b5fd'] };
  function sph(i, n) { var y = 1 - 2 * (i + .5) / n, rr = Math.sqrt(1 - y * y), a = i * GOLD; return [rr * Math.cos(a), y, rr * Math.sin(a)]; }
  function T3(p) { return 'translate3d(' + r(p[0]) + 'px,' + r(p[1]) + 'px,' + r(p[2]) + 'px)'; }
  function RG(R, t, cls) { return F(2 * R, 2 * R, t || 'none', 'c rg' + (cls ? ' ' + cls : '')); }
  function SPIN(inner, ax, sp, rev) { return '<i class="k3-r ' + ax + (rev ? ' rev' : '') + '" style="--sp:' + sp + 's">' + inner + '</i>'; }
  function nearEdges(V, k) {
    var E = {}, i, j, d, m;
    for (i = 0; i < V.length; i++) {
      d = []; for (j = 0; j < V.length; j++) if (j !== i) d.push([vlen(vsub(V[i], V[j])), j]);
      d.sort(function (a, b) { return a[0] - b[0]; });
      for (m = 0; m < k; m++) { var a = Math.min(i, d[m][1]), b = Math.max(i, d[m][1]); E[a + '_' + b] = [a, b]; }
    }
    return Object.keys(E).map(function (q) { return E[q]; });
  }

  var FAM = {
    /* nucleus, four tilted electron orbits with comet trails, outer shell */
    atom: function () {
      var x = '', i, k, R, orb = [[76, 70, 0, 6, 0], [76, 70, 60, 8, 1], [76, 70, 120, 10, 0], [46, 28, 30, 4.5, 1]];
      for (i = 0; i < 14; i++) x += PNT(vmul(sph(i, 14), 10), 9, i % 2 ? 'b2' : '');
      for (i = 0; i < 3; i++) x += F(180, 180, 'rotateY(' + i * 60 + 'deg)', 'c rg rb');
      orb.forEach(function (o) {
        R = o[0]; var s = RG(R);
        for (k = 0; k < 2; k++) {
          var ph = k * 180;
          s += DOT(11, 'rotateZ(' + ph + 'deg) translate3d(' + R + 'px,0,0)', k ? 'b2' : '');
          for (i = 1; i < 6; i++) s += DOT(7 - i, 'rotateZ(' + (ph - i * 8) + 'deg) translate3d(' + R + 'px,0,0)', 'fl', ';opacity:' + r(.7 - i * .11));
        }
        x += G(SPIN(s, 'z', o[3], o[4]), 'transform:rotateY(' + o[2] + 'deg) rotateX(' + o[1] + 'deg)');
      });
      return { h: x, an: 'y', tx: -18 };
    },
    /* 46 nodes on a sphere, each wired to its three nearest neighbours, with a counter-rotating inner net */
    neural: function () {
      var V = [], W = [], x = '', y = '', i, R = 78;
      for (i = 0; i < 46; i++) V.push(vmul(sph(i, 46), R));
      for (i = 0; i < 14; i++) W.push(vmul(sph(i, 14), 36));
      nearEdges(V, 3).forEach(function (e) { x += EDGE(V[e[0]], V[e[1]], 1.3, vnorm(vadd(V[e[0]], V[e[1]]))); });
      V.forEach(function (p, j) { x += PNT(p, j % 6 ? 6 : 11, j % 6 ? '' : 'b2'); });
      nearEdges(W, 3).forEach(function (e) { y += EDGE(W[e[0]], W[e[1]], 1.2, vnorm(vadd(W[e[0]], W[e[1]]))); });
      W.forEach(function (p) { y += PNT(p, 7, 'b2'); });
      y += DOT(16, 'none', '');
      return { h: x + SPIN(y, 'xy', 13, 1), an: 'y', tx: -20 };
    },
    /* sun, four planets with moons and a ringed giant, asteroid belt */
    orrery: function () {
      var x = DOT(28, 'none', 'b2'), i, rnd = rng(4), P = [[28, 7, 5, 'b2', 0], [46, 9, 8, '', 1], [64, 12, 12, 'b2', 2], [88, 9, 19, '', 3]], belt = '';
      P.forEach(function (p) {
        var R = p[0], g = DOT(p[1], T3([R, 0, 0]), p[3]), c = '';
        x += F(2 * R, 2 * R, 'rotateX(90deg)', 'c rg');
        if (p[4] === 1) g += G(SPIN(DOT(4, 'translate3d(13px,0,0)', 'b2'), 'y', 2.4) + SPIN(DOT(3, 'translate3d(20px,0,0)', ''), 'y', 4, 1), 'transform:translate3d(' + R + 'px,0,0)');
        if (p[4] === 2) g += G(F(40, 40, 'rotateX(76deg) rotateY(14deg)', 'c rg') + F(30, 30, 'rotateX(76deg) rotateY(14deg)', 'c rg rb') + F(22, 22, 'rotateX(76deg) rotateY(14deg)', 'c rg'), 'transform:translate3d(' + R + 'px,0,0)');
        if (p[4] === 3) g += G(SPIN(DOT(5, 'translate3d(16px,0,0)', 'b2'), 'y', 3), 'transform:translate3d(' + R + 'px,0,0)');
        x += SPIN(g, 'y', 9 + p[2] * 2.2);
      });
      for (i = 0; i < 56; i++) { var a = rnd() * 360, rr = 74 + rnd() * 6; belt += DOT(2 + rnd() * 2.4, 'rotateY(' + r(a) + 'deg) translate3d(' + r(rr) + 'px,' + r((rnd() - .5) * 5) + 'px,0)', 'fl'); }
      return { h: x + SPIN(belt, 'y', 70), an: 'no', tx: -30 };
    },
    /* four spiral arms of 200+ stars around a bright core */
    galaxy: function () {
      var x = '', rnd = rng(7), a, i, t, th, rad, arms = 4, per = 60, sz, off;
      for (a = 0; a < arms; a++) for (i = 0; i < per; i++) {
        t = (i + rnd() * .5) / per; rad = 9 + 82 * Math.pow(t, .8); th = a * 2 * Math.PI / arms + t * 2.6 * Math.PI; off = (rnd() - .5) * (4 + 9 * t);
        sz = 3.2 + rnd() * 4 * (1 - t * .45);
        x += DOT(sz, T3([(rad + off) * Math.cos(th), (rnd() - .5) * 9 * (1 - t * .5), (rad + off) * Math.sin(th)]), (i + a) % 4 ? '' : 'b2');
      }
      for (i = 0; i < 18; i++) x += PNT(vmul(sph(i, 18), 7 + (i % 3) * 2), 5 + i % 3 * 2, i % 2 ? 'b2' : '');
      x += DOT(16, 'none', 'b2');
      return { h: x, an: 'y', tx: -58 };
    },
    /* a one-sided strip with a half-twist (set tw=3 for three), with beads gliding on its centre line */
    mobius: function (o) {
      var N = o.N || 60, R = 60, w = 25, tw = o.tw || 1, x = '', i, bd = '';
      function Pm(u, v) { var c = Math.cos(tw * u / 2), s = Math.sin(tw * u / 2), rr = R + v * c; return [rr * Math.cos(u), v * s, rr * Math.sin(u)]; }
      for (i = 0; i < N; i++) { var u0 = i * 2 * Math.PI / N, u1 = (i + 1) * 2 * Math.PI / N; x += FACE([Pm(u0, -w), Pm(u0, w), Pm(u1, w), Pm(u1, -w)], i % 2 ? 'pf' : ''); }
      for (i = 0; i < 6; i++) bd += DOT(8, 'rotateY(' + i * 60 + 'deg) translate3d(' + R + 'px,0,0)', i % 2 ? 'b2' : '');
      return { h: x + SPIN(bd, 'y', 8, 1), an: 'y', tx: -34 };
    },
    /* a ruled surface: straight struts in two families between two twisted rings, plus waist rings */
    hyperb: function () {
      var x = '', i, N = 36, Rt = 64, h = 80, dl = 112 * D, Rw = Rt * Math.cos(dl / 2), y;
      for (i = 0; i < N; i++) {
        var a = i * 2 * Math.PI / N, p = [Rt * Math.cos(a), -h, Rt * Math.sin(a)], q = [Rt * Math.cos(a + dl), h, Rt * Math.sin(a + dl)], p2 = [Rt * Math.cos(a), h, Rt * Math.sin(a)], q2 = [Rt * Math.cos(a + dl), -h, Rt * Math.sin(a + dl)];
        x += EDGE(p, q, 1.5, vnorm([(p[0] + q[0]), 0, (p[2] + q[2])])) + EDGE(p2, q2, 1.5, vnorm([(p2[0] + q2[0]), 0, (p2[2] + q2[2])]));
      }
      for (y = -h; y <= h + 1; y += h / 3) x += F(2 * Math.sqrt(Rw * Rw + (y / h) * (y / h) * (Rt * Rt - Rw * Rw)), 2 * Math.sqrt(Rw * Rw + (y / h) * (y / h) * (Rt * Rt - Rw * Rw)), 'translateY(' + r(y) + 'px) rotateX(90deg)', 'c rg' + (y === 0 ? ' rb' : ''));
      return { h: x + SPIN(DOT(10, T3([Rw, 0, 0]), 'b2') + DOT(10, T3([-Rw, 0, 0]), ''), 'y', 5), an: 'y', tx: -16 };
    },
    /* icosahedron inside a dodecahedron inside a 80-face geodesic, each turning on its own axis */
    polytope: function () {
      var c = ico(26), d = dual(ico(1), 54), g = subdiv(ico(84), 84), o = ico(98), a = '', b = '', e = '', p = '';
      c.F.forEach(function (f) { a += FACE(f.map(function (i) { return c.V[i]; }), 'pf'); });
      d.forEach(function (f) { b += FACE(f); });
      g.F.forEach(function (f) { e += FACE(f.map(function (i) { return g.V[i]; })); });
      o.V.forEach(function (q) { p += PNT(q, 7, 'b2'); });
      return { h: SPIN(a, 'x', 6, 1) + SPIN(b, 'xy', 12) + SPIN(e + p, 'y', 20, 1), an: 'no', tx: -22 };
    },
    /* five nested gimbal rings on alternating axes around a gyro rotor and a satellite */
    gimbal: function () {
      var ax = ['x', 'y', 'z', 'x', 'y'], R = [84, 70, 56, 42, 29], sp = [9, 7, 6, 4.5, 3.4], k, s = '', inner, rot = '', j;
      for (j = 0; j < 8; j++) rot += F(48, 3, 'rotateZ(' + j * 45 + 'deg) translateX(24px)', 'ln');
      rot += RG(26, 'translateZ(2px)', 'rb') + RG(26, 'translateZ(-2px)') + DOT(14, 'none', 'b2');
      inner = SPIN(rot, 'z', 1.1) + DOT(7, 'translate3d(36px,0,0)', 'b2');
      for (k = ax.length - 1; k >= 0; k--) {
        var rr = R[k], pl = ax[k] === 'z' ? 'rotateX(90deg)' : '', piv = ax[k] === 'x' ? [rr, 0, 0] : ax[k] === 'y' ? [0, rr, 0] : [0, 0, rr];
        s = SPIN(F(2 * rr, 2 * rr, pl, 'c rg') + F(2 * rr - 7, 2 * rr - 7, pl, 'c rg rb') + PNT(piv, 9, k % 2 ? 'b2' : '') + PNT(vmul(piv, -1), 9, k % 2 ? 'b2' : '') + (k === ax.length - 1 ? inner : s), ax[k], sp[k], k % 2);
      }
      return { h: s, an: 'no', tx: -20 };
    },
    /* casing with struts and three counter-rotating blade stages (sweeps round while it turns) */
    turbine: function () {
      var x = '', i, j, R = 68, L = 62, st = [[-40, 58, 20, 3.2, 0], [0, 50, 18, 2.6, 1], [40, 42, 16, 2.1, 0]];
      for (i = 0; i < 16; i++) { var a = i * 2 * Math.PI / 16, c = [Math.cos(a), Math.sin(a), 0]; x += EDGE([R * c[0], R * c[1], -L], [R * c[0], R * c[1], L], 1.6, c); }
      [-L, -L / 2, 0, L / 2, L].forEach(function (z) { x += F(2 * R, 2 * R, 'translateZ(' + z + 'px)', 'c rg' + (z === 0 ? ' rb' : '')); });
      st.forEach(function (s) {
        var b = '', n = s[2], rad = s[1], hub = 13;
        for (j = 0; j < n; j++) b += F(rad - hub, 12, 'rotateZ(' + r(j * 360 / n) + 'deg) translateX(' + r(hub + (rad - hub) / 2) + 'px) rotateX(42deg)', 'q');
        b += F(2 * hub, 2 * hub, 'none', 'c sol') + DOT(12, 'none', 'b2');
        x += G(SPIN(b, 'z', s[3], s[4]), 'transform:translateZ(' + s[0] + 'px)');
      });
      x += EDGE([0, 0, -L - 8], [0, 0, L + 8], 3.5, [1, 0, 0]) + EDGE([0, 0, -L - 8], [0, 0, L + 8], 3.5, [0, 1, 0]);
      return { h: x, an: 'y', tx: -16 };
    },
    /* hexagonal crystal columns with pointed tips radiating from a faceted core */
    geode: function () {
      var x = '', i, k, rnd = rng(5), K = 11, core = ico(16);
      core.F.forEach(function (f) { x += FACE(f.map(function (q) { return core.V[q]; }), 'pf'); });
      for (i = 0; i < K; i++) {
        var d = vnorm(vadd(sph(i, K), [(rnd() - .5) * .3, (rnd() - .5) * .3, (rnd() - .5) * .3])), big = i % 3 !== 2, L = big ? 44 + rnd() * 26 : 20 + rnd() * 12, Rc = big ? 9 + rnd() * 3 : 6, hh = Rc * 1.7, base = 16,
          ref = Math.abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0], u = vnorm(vcross(d, ref)), vv = vcross(d, u), B = [], Tp = [], body = '', A = [0, 0, base + L + hh];
        for (k = 0; k < 6; k++) { var an = k * 60 * D; B.push([Rc * Math.cos(an), Rc * Math.sin(an), base]); Tp.push([Rc * Math.cos(an), Rc * Math.sin(an), base + L]); }
        for (k = 0; k < 6; k++) { var k1 = (k + 1) % 6; body += FACE([B[k], B[k1], Tp[k1], Tp[k]], k % 2 ? 'pf' : '') + FACE([Tp[k], Tp[k1], A], k % 2 ? '' : 'pf'); }
        x += G(body, 'transform:' + mtx(u, vv, d, [0, 0, 0]));
      }
      return { h: x, an: 'y', tx: -22 };
    },
    /* 5x5 skyline on a base plate with a scanning light plane */
    city: function () {
      var x = '', rnd = rng(12), i, j, W = 15, S = 26, h, px, pz, k;
      x += F(5 * S + 8, 5 * S + 8, 'translateY(1px) rotateX(90deg)', 'q');
      for (i = -2; i <= 2; i++) for (j = -2; j <= 2; j++) {
        h = 12 + rnd() * 46 * (1 - Math.sqrt(i * i + j * j) * .14); if (i === 0 && j === 0) h = 84;
        px = i * S; pz = j * S; var b = '';
        for (k = 0; k < 4; k++) b += F(W, h, 'rotateY(' + k * 90 + 'deg) translateZ(' + W / 2 + 'px) translateY(' + r(-h / 2) + 'px)', 'q');
        b += F(W, W, 'translateY(' + r(-h) + 'px) rotateX(90deg)', 'q pn');
        x += G(b, 'transform:translate3d(' + px + 'px,0,' + pz + 'px)');
      }
      x += F(5 * S + 8, 5 * S + 8, 'rotateX(90deg)', 'q scan');
      return { h: x, an: 'y', tx: -34 };
    },
    /* a funnel of rings (catenoid profile) with beads racing round and light streaming through the throat */
    worm: function () {
      var x = '', i, y, rr, n = 0, rg = 0, mer = '', k, a;
      for (y = -72; y <= 72; y += 8) {
        rr = 18 + 60 * Math.pow(Math.abs(y) / 72, 2);
        var bd = '', b;
        for (b = 0; b < 4; b++) bd += DOT(5.5, 'rotateY(' + b * 90 + 'deg) translate3d(' + r(rr) + 'px,' + y + 'px,0)', (n + b) % 2 ? 'b2' : '');
        x += F(2 * rr, 2 * rr, 'translateY(' + y + 'px) rotateX(90deg)', 'c rg' + (n % 3 === 0 ? ' rb' : '')) + SPIN(bd, 'y', r(3 + Math.abs(y) / 18), n % 2);
        n++;
      }
      for (k = 0; k < 6; k++) { a = k * 60 * D; for (y = -72; y < 72; y += 16) { var r0 = 18 + 60 * Math.pow(Math.abs(y) / 72, 2), r1 = 18 + 60 * Math.pow(Math.abs(y + 16) / 72, 2); x += EDGE([r0 * Math.cos(a), y, r0 * Math.sin(a)], [r1 * Math.cos(a), y + 16, r1 * Math.sin(a)], 1.2, [Math.cos(a), 0, Math.sin(a)]); } }
      for (i = 0; i < 4; i++) x += DOT(6, 'none', 'th b2', ';animation-delay:' + r(-i * .8) + 's');
      return { h: x, an: 'y', tx: -36 };
    },
    /* a 3x3x3 crystal lattice: 27 atoms, body-centre atoms and double-ribbon bonds */
    lattice: function () {
      var x = '', g = [-50, 0, 50], i, j, k, P = {};
      g.forEach(function (a, ia) { g.forEach(function (b, ib) { g.forEach(function (c, ic) { P[ia + '' + ib + ic] = [a, b, c]; x += PNT([a, b, c], 13, (ia + ib + ic) % 2 ? 'b2' : ''); }); }); });
      for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 2; k++) {
        var A = P[k + '' + i + j], B = P[(k + 1) + '' + i + j]; x += EDGE(A, B, 1.7, [0, 1, 0]) + EDGE(A, B, 1.7, [0, 0, 1]);
        A = P[i + '' + k + j]; B = P[i + '' + (k + 1) + j]; x += EDGE(A, B, 1.7, [1, 0, 0]) + EDGE(A, B, 1.7, [0, 0, 1]);
        A = P[i + '' + j + k]; B = P[i + '' + j + (k + 1)]; x += EDGE(A, B, 1.7, [1, 0, 0]) + EDGE(A, B, 1.7, [0, 1, 0]);
      }
      [-25, 25].forEach(function (a) { [-25, 25].forEach(function (b) { [-25, 25].forEach(function (c) { x += PNT([a, b, c], 8, 'b2'); }); }); });
      return { h: x, an: 'xy', tx: -24 };
    },
    /* fractal: 64 small tetrahedra (three levels of subdivision) */
    sierp: function () {
      var R = 92, x = '', n = 0, V0 = [[0, -1, 0], [.9428, .3333, 0], [-.4714, .3333, .8165], [-.4714, .3333, -.8165]].map(function (q) { return vmul(q, R); });
      function rec(V, lv) {
        if (!lv) { [[0, 1, 2], [0, 3, 1], [0, 2, 3], [1, 3, 2]].forEach(function (f, k) { x += FACE(f.map(function (i) { return V[i]; }), (n + k) % 3 === 0 ? 'pf' : ''); }); n++; return; }
        for (var i = 0; i < 4; i++) { var W = []; for (var j = 0; j < 4; j++) W.push(j === i ? V[i] : vmid(V[i], V[j])); rec(W, lv - 1); }
      }
      rec(V0, 3);
      return { h: x, an: 'y', tx: -14 };
    },
    /* habitat ring on spokes turning against a hub with solar wings */
    station: function () {
      var x = '', ring = '', hub = '', n = 24, R = 70, Rin = 58, i, a, L = 2 * R * Math.sin(Math.PI / n) + .8, Li = 2 * Rin * Math.sin(Math.PI / n) + .8;
      for (i = 0; i < n; i++) { a = i * 360 / n; ring += F(L, 20, 'rotateY(' + a + 'deg) translateZ(' + R + 'px)', 'q') + F(Li, 20, 'rotateY(' + a + 'deg) translateZ(' + Rin + 'px)', 'q'); if (i % 3 === 0) ring += F(30, 9, 'rotateY(' + a + 'deg) translate3d(0,-10px,' + (R + 8) + 'px)', 'q pn'); }
      ring += RG(R, 'translateY(-10px) rotateX(90deg)') + RG(R, 'translateY(10px) rotateX(90deg)') + RG(Rin, 'translateY(-10px) rotateX(90deg)', 'rb') + RG(Rin, 'translateY(10px) rotateX(90deg)', 'rb');
      for (i = 0; i < 6; i++) { a = i * 60 * D; ring += EDGE([0, 0, 0], [Rin * Math.cos(a), 0, Rin * Math.sin(a)], 2.2, [0, 1, 0]); }
      for (i = 0; i < 8; i++) hub += F(2 * 13 * Math.sin(Math.PI / 8) + .6, 76, 'rotateY(' + i * 45 + 'deg) translateZ(' + r(13 * Math.cos(Math.PI / 8)) + 'px)', 'q');
      hub += P(26, 26, 'translateY(-38px) rotateX(90deg)', ngon(8)) + P(26, 26, 'translateY(38px) rotateX(90deg)', ngon(8));
      hub += EDGE([-60, -48, 0], [60, -48, 0], 2, [0, 0, 1]) + F(50, 22, 'translate3d(-36px,-48px,0) rotateX(90deg)', 'q pn') + F(50, 22, 'translate3d(36px,-48px,0) rotateX(90deg)', 'q pn');
      hub += EDGE([-44, 48, 0], [44, 48, 0], 2, [0, 0, 1]) + F(36, 16, 'translate3d(-30px,48px,0) rotateX(90deg)', 'q pn') + F(36, 16, 'translate3d(30px,48px,0) rotateX(90deg)', 'q pn');
      x = SPIN(ring, 'y', 14) + SPIN(hub, 'y', 22, 1);
      return { h: x, an: 'no', tx: -30 };
    },
    /* wire globe with city nodes and lifted data arcs, plus a tilted satellite orbit */
    dataglobe: function () {
      var x = '', R = 68, i, k, lat, N = 26, V = [], pairs = [[0, 9], [3, 17], [5, 21], [8, 14], [11, 24], [2, 19], [6, 23], [12, 1], [15, 25]];
      [-60, -30, 0, 30, 60].forEach(function (L) { var rr = R * Math.cos(L * D); x += F(2 * rr, 2 * rr, 'translateY(' + r(-R * Math.sin(L * D)) + 'px) rotateX(90deg)', 'c rg' + (L === 0 ? ' rb' : '')); });
      for (i = 0; i < 6; i++) x += F(2 * R, 2 * R, 'rotateY(' + i * 30 + 'deg)', 'c rg');
      for (i = 0; i < N; i++) { V.push(vnorm(sph(i, N))); x += PNT(vmul(V[i], R), i % 5 ? 5 : 8, i % 5 ? '' : 'b2'); }
      pairs.forEach(function (pr) {
        var a = V[pr[0]], b = V[pr[1]], prev = null, S = 9;
        for (k = 0; k <= S; k++) { var tt = k / S, q = vmul(vnorm(vadd(vmul(a, 1 - tt), vmul(b, tt))), R + 24 * Math.sin(Math.PI * tt)); if (prev) x += EDGE(prev, q, 1.6, vnorm(vadd(prev, q))); prev = q; }
      });
      var orb = RG(90) + DOT(9, 'translate3d(90px,0,0)', 'b2') + DOT(7, 'translate3d(-90px,0,0)', '');
      return { h: x + G(SPIN(orb, 'z', 9), 'transform:rotateX(76deg) rotateY(18deg)'), an: 'y', tx: -22 };
    },
    /* three meshing gears (14, 10 and 8 teeth) turning at their true tooth ratios */
    gears: function () {
      function outline(n) {
        var pts = [], k, pitch = 360 / n, Rt = 1, Rr = .8;
        for (k = 0; k < n; k++) { var a = k * pitch; [[-.3, Rr], [-.17, Rt], [.17, Rt], [.3, Rr]].forEach(function (q) { var an = (a + q[0] * pitch) * D; pts.push(r(50 + 50 * q[1] * Math.cos(an)) + ',' + r(50 + 50 * q[1] * Math.sin(an))); }); }
        return pts.join(' ');
      }
      function gear(n, R, off, sp, rev, pos) {
        var s = '', z, k;
        for (z = -6; z <= 6; z += 3) s += P(2 * R, 2 * R, 'translateZ(' + z + 'px)', outline(n));
        for (k = 0; k < 4; k++) s += F(R * .62, 4, 'rotateZ(' + k * 90 + 'deg) translateX(' + r(R * .31) + 'px) translateZ(7px)', 'ln');
        s += RG(R * .66, 'translateZ(7px)', 'rb') + F(2 * R * .2, 2 * R * .2, 'translateZ(8px)', 'c sol') + F(2 * R * .2, 2 * R * .2, 'translateZ(-8px)', 'c sol');
        return G(G(SPIN(s, 'z', sp, rev), 'transform:rotateZ(' + off + 'deg)'), 'transform:translate3d(' + pos[0] + 'px,' + pos[1] + 'px,0)');
      }
      var x = gear(14, 44, 0, 14, 1, [-40, 8]) + gear(10, 31, 18, 10, 0, [32, 8]) + gear(8, 25, 7.5, 8, 1, [32 + Math.cos(-60 * D) * 54, 8 + Math.sin(-60 * D) * 54]);
      x += EDGE([-40, 8, -14], [-40, 8, -9], 6, [1, 0, 0]);
      return { h: x, an: 'sw', tx: -10 };
    },
    /* fourteen pendulums whose periods drift apart and back into step, forming travelling waves */
    pendulum: function () {
      var x = '', i, N = 16, M = 14, top = -84, L0 = 150;
      x += EDGE([-92, top, 0], [92, top, 0], 3.4, [0, 0, 1]) + EDGE([-92, top, 0], [92, top, 0], 3.4, [0, 1, 0]);
      x += EDGE([-92, top, -26], [-92, top, 26], 3, [0, 1, 0]) + EDGE([92, top, -26], [92, top, 26], 3, [0, 1, 0]);
      x += EDGE([-92, top, -26], [-92, 92, -26], 3, [1, 0, 0]) + EDGE([-92, top, 26], [-92, 92, 26], 3, [1, 0, 0]) + EDGE([92, top, -26], [92, 92, -26], 3, [1, 0, 0]) + EDGE([92, top, 26], [92, 92, 26], 3, [1, 0, 0]);
      for (i = 0; i < M; i++) {
        var L = L0 * Math.pow(N / (N + i), 2), px = -78 + i * 156 / (M - 1), dur = r(45 / (N + i) * 1.8);
        x += G(F(1.6, L, 'translateY(' + r(L / 2) + 'px)', 'ln') + DOT(12, 'translate3d(0,' + r(L) + 'px,0)', i % 2 ? 'b2' : ''), '--px:' + r(px) + 'px;--py:' + top + 'px;animation-duration:' + dur + 's', 'k3-pw');
      }
      return { h: x, an: 'sw2', tx: -8 };
    },
    /* a three-way branching tree, four levels deep, with 81 leaves */
    fractree: function () {
      var x = '', lv = [58, 40, 28, 19];
      function perp(d) { var h = Math.abs(d[1]) < .9 ? [0, 1, 0] : [1, 0, 0], u = vnorm(vcross(d, h)); return [u, vcross(d, u)]; }
      function grow(p, d, depth, lvl, seed) {
        var q = vadd(p, vmul(d, lv[lvl])), w = [4.4, 3, 2, 1.4][lvl], pe = perp(d);
        x += EDGE(p, q, w, pe[0]) + (lvl < 2 ? EDGE(p, q, w, pe[1]) : '');
        if (depth === 0) { x += PNT(q, 6, seed % 2 ? 'b2' : ''); return; }
        for (var k = 0; k < 3; k++) {
          var ph = (k * 120 + lvl * 47) * D, th = 34 * D, dir = vnorm(vadd(vmul(d, Math.cos(th)), vmul(vadd(vmul(pe[0], Math.cos(ph)), vmul(pe[1], Math.sin(ph))), Math.sin(th))));
          grow(q, dir, depth - 1, lvl + 1, seed * 3 + k);
        }
      }
      grow([0, 92, 0], [0, -1, 0], 3, 0, 1);
      x += RG(48, 'translateY(92px) rotateX(90deg)', 'rb') + RG(30, 'translateY(92px) rotateX(90deg)');
      return { h: x, an: 'y', tx: -14 };
    },
    /* two counter-rotating rings of linked blocks around a core, with data packets */
    blocks: function () {
      function cube(s, cls) { var o = '', k; for (k = 0; k < 4; k++) o += F(s, s, 'rotateY(' + k * 90 + 'deg) translateZ(' + s / 2 + 'px)', cls || 'q'); return o + F(s, s, 'rotateX(90deg) translateZ(' + s / 2 + 'px)', cls || 'q') + F(s, s, 'rotateX(-90deg) translateZ(' + s / 2 + 'px)', cls || 'q'); }
      function ring(n, R, s, d0) {
        var o = RG(R, 'rotateX(90deg)'), i, a0, a1;
        for (i = 0; i < n; i++) {
          a0 = i * 2 * Math.PI / n; a1 = (i + 1) * 2 * Math.PI / n;
          o += G(G(cube(s) + DOT(s * .4, 'none', i % 2 ? 'b2' : ''), 'transform:rotateY(' + r(-a0 / D) + 'deg)'), 'transform:translate3d(' + r(R * Math.cos(a0)) + 'px,0,' + r(R * Math.sin(a0)) + 'px);animation-delay:' + r(-i * d0) + 's', 'k3-lift');
          o += EDGE([R * Math.cos(a0), 0, R * Math.sin(a0)], [R * Math.cos(a1), 0, R * Math.sin(a1)], 2.4, [0, 1, 0]) + EDGE([R * Math.cos(a0), 0, R * Math.sin(a0)], [R * Math.cos(a1), 0, R * Math.sin(a1)], 2.4, [Math.cos(a0), 0, Math.sin(a0)]);
        }
        return o;
      }
      var x = SPIN(ring(8, 70, 24, .4) + DOT(11, 'translate3d(70px,0,0)', 'b2') + DOT(11, 'translate3d(-70px,0,0)', ''), 'y', 26) + SPIN(ring(6, 40, 16, .5) + DOT(8, 'translate3d(40px,0,0)', 'b2'), 'y', 16, 1) + SPIN(cube(24, 'q pn') + DOT(12, 'none', 'b2'), 'xy', 10);
      return { h: x, an: 'no', tx: -26 };
    },
    /* ===== megastructures: every part carries its own colours (COL) ===== */
    /* a star wrapped in four nested computing shells, hot gold inside to cool blue outside */
    matrioshka: function () {
      var c = ico(28), d = dual(ico(1), 46), g = subdiv(ico(64), 64), o = ico(86), a = '', b = '', e = '', f = '', i;
      c.F.forEach(function (q) { a += FACE(q.map(function (k) { return c.V[k]; }), 'pf'); });
      d.forEach(function (q, k) { b += FACE(q, k % 2 ? 'pf' : ''); });
      g.F.forEach(function (q, k) { e += FACE(q.map(function (m) { return g.V[m]; }), k % 7 ? '' : 'pf'); });
      for (i = 0; i < 8; i++) f += F(172, 172, 'rotateY(' + i * 22.5 + 'deg)', 'c rg');
      o.V.forEach(function (q) { f += PNT(q, 6, 'b2'); });
      return { h: COL(CL.sun[0], CL.sun[1], DOT(46, 'none', '', ';opacity:.28') + DOT(22, 'none', 'b2')) + COL(CL.gold[0], CL.fire[1], SPIN(a, 'xy', 7, 1)) + COL(CL.fire[0], CL.fire[1], SPIN(b, 'y', 11)) + COL(CL.violet[0], CL.violet[1], SPIN(e, 'xy', 17, 1)) + COL(CL.cyan[0], CL.cyan[1], SPIN(f, 'y', 26)), an: 'no', tx: -22 };
    },
    /* a living world lifted inside a pylon-held shell, with a habitat belt round its equator */
    birch: function () {
      var rnd = rng(21), i, pl = '', L = '', pyl = '', sh = '', belt = '', ic = ico(1), g = subdiv(ico(86), 86), n = 40, Rb = 58;
      pl += DOT(78, 'none', '', ';opacity:.2') + DOT(62, 'none', '');
      [-40, 0, 40].forEach(function (la) { var rr = 31 * Math.cos(la * D); pl += F(2 * rr, 2 * rr, 'translateY(' + r(-31 * Math.sin(la * D)) + 'px) rotateX(90deg)', 'c rg'); });
      for (i = 0; i < 4; i++) pl += F(62, 62, 'rotateY(' + i * 45 + 'deg)', 'c rg');
      for (i = 0; i < 26; i++) L += PNT(vmul(sph(i, 26), 32.5), 3.4, i % 3 ? '' : 'b2');
      ic.V.forEach(function (v) { var u = vnorm(v); pyl += EDGE(vmul(u, 32), vmul(u, 86), 2.6, vnorm(vcross(u, [0, 1, .3]))) + PNT(vmul(u, 33), 7, 'b2'); });
      g.F.forEach(function (q, k) { sh += FACE(q.map(function (m) { return g.V[m]; }), k % 9 ? '' : 'pf'); });
      for (i = 0; i < n; i++) belt += F(2 * Rb * Math.sin(Math.PI / n) + .6, 9, 'rotateY(' + i * 360 / n + 'deg) translateZ(' + Rb + 'px)', i % 4 ? 'q' : 'q pn');
      belt += RG(Rb, 'translateY(-4.5px) rotateX(90deg)') + RG(Rb, 'translateY(4.5px) rotateX(90deg)', 'rb');
      return { h: COL(CL.cyan[0], CL.blue[1], SPIN(pl, 'y', 34)) + COL(CL.gold[0], CL.gold[1], SPIN(L, 'y', 34)) + COL(CL.ice[0], CL.ice[1], pyl) + COL(CL.violet[0], CL.violet[1], SPIN(sh, 'y', 60, 1)) + COL(CL.gold[0], CL.fire[1], SPIN(belt, 'y', 20)), an: 'no', tx: -20 };
    },
    /* a dish of mirror sails around a star focusing its light into a beam aimed at a distant world */
    ndbeam: function () {
      var R = 58, th = [20, 40, 60, 80, 100, 120], seg = [7, 10, 13, 16, 19], pal = [CL.sun, CL.gold, CL.fire, CL.rose, CL.violet], x = '', i, j, k;
      function Pt(a, f) { a *= D; f *= D; return [-R * Math.cos(a), R * Math.sin(a) * Math.cos(f), R * Math.sin(a) * Math.sin(f)]; }
      for (i = 0; i < 5; i++) {
        var q = '';
        for (j = 0; j < seg[i]; j++) {
          var f0 = j * 360 / seg[i], f1 = (j + 1) * 360 / seg[i], P4 = [Pt(th[i], f0), Pt(th[i], f1), Pt(th[i + 1], f1), Pt(th[i + 1], f0)], c = cen(P4);
          q += FACE(P4.map(function (p) { return vadd(c, vmul(vsub(p, c), .84)); }), j % 2 ? 'pf' : '');
        }
        x += COL(pal[i][0], pal[i][1], q);
      }
      x += COL(CL.sun[0], CL.sun[1], DOT(28, 'none', 'b2') + DOT(50, 'none', '', ';opacity:.22'));
      var bm = '';
      for (k = 0; k < 9; k++) { var xx = 32 + k * 7, dd = 44 - k * 4.2; bm += F(dd, dd, 'translateX(' + xx + 'px) rotateY(90deg)', 'c rg t2'); }
      bm += EDGE([30, 0, 0], [96, 0, 0], 4, [0, 1, 0]) + EDGE([30, 0, 0], [96, 0, 0], 4, [0, 0, 1]);
      for (k = 0; k < 5; k++) bm += DOT(7, 'translate3d(30px,0,0)', 'b2 bm', ';animation-delay:' + r(-k * .36) + 's');
      x += COL('#e0f2fe', CL.cyan[0], bm) + COL(CL.mint[0], CL.blue[1], DOT(20, T3([102, 0, 0]), '') + F(34, 34, 'translateX(102px) rotateX(70deg)', 'c rg'));
      return { h: G(x, 'transform:translate3d(-22px,0,0)'), an: 'sw', tx: -12 };
    },
    /* a black hole with a fiery accretion disc, blue jets, a lensing halo and a civilisation of habitats */
    blackhole: function () {
      var x = '', i, k, s, rn = rng(9);
      x += DOT(34, 'none', 'bh');
      x += COL(CL.sun[0], CL.fire[1], SPIN(F(120, 120, 'rotateX(90deg)', 'c dk', '', ';--h:30%'), 'y', 5)) + COL(CL.fire[0], CL.violet[1], SPIN(F(168, 168, 'rotateX(90deg)', 'c dk', '', ';--h:52%;opacity:.5'), 'y', 9, 1));
      [[36, CL.sun], [44, CL.gold], [52, CL.fire], [60, CL.rose], [68, CL.violet]].forEach(function (q) { x += COL(q[1][0], q[1][1], F(2 * q[0], 2 * q[0], 'rotateX(90deg)', 'c rg t2')); });
      [[40, 3.5, CL.sun, 0], [54, 5.5, CL.fire, 1], [68, 8, CL.violet, 0]].forEach(function (q) { var d = ''; for (i = 0; i < 14; i++) d += DOT(3.4, 'rotateY(' + r(i * 360 / 14 + rn() * 12) + 'deg) translate3d(' + q[0] + 'px,' + r((rn() - .5) * 3) + 'px,0)', i % 2 ? 'b2' : ''); x += COL(q[2][0], q[2][1], SPIN(d, 'y', q[1], q[3])); });
      var jet = '';
      for (s = -1; s <= 1; s += 2) {
        for (k = 0; k < 8; k++) jet += F(8 + k * 3.2, 8 + k * 3.2, 'translateY(' + s * (24 + k * 9) + 'px) rotateX(90deg)', 'c rg');
        jet += EDGE([0, s * 24, 0], [0, s * 96, 0], 2.6, [1, 0, 0]) + EDGE([0, s * 24, 0], [0, s * 96, 0], 2.6, [0, 0, 1]);
        for (k = 0; k < 4; k++) jet += DOT(4.5, 'translate3d(0,' + s * 24 + 'px,0)', 'b2 ' + (s < 0 ? 'jt' : 'jd'), ';animation-delay:' + r(-k * .55) + 's');
      }
      x += COL('#e0f2fe', CL.cyan[1], jet);
      x += COL(CL.gold[0], CL.gold[1], F(86, 86, 'none', 'c rg t2') + F(86, 86, 'rotateY(90deg)', 'c rg'));
      var hab = '', cb = function (sz, tt) { var o = '', m; for (m = 0; m < 4; m++) o += F(sz, sz, 'rotateY(' + m * 90 + 'deg) translateZ(' + sz / 2 + 'px)', 'q'); return G(o + F(sz, sz, 'rotateX(90deg) translateZ(' + sz / 2 + 'px)', 'q') + F(sz, sz, 'rotateX(-90deg) translateZ(' + sz / 2 + 'px)', 'q'), 'transform:' + tt); };
      for (i = 0; i < 10; i++) hab += cb(7, 'rotateY(' + i * 36 + 'deg) translateX(84px)') + (i % 2 ? '' : DOT(3.4, 'rotateY(' + (i * 36 + 18) + 'deg) translate3d(84px,0,0)', 'b2'));
      hab += F(168, 168, 'rotateX(90deg)', 'c rg');
      x += G(COL(CL.mint[0], CL.cyan[0], SPIN(hab, 'y', 24)), 'transform:rotateX(-16deg) rotateZ(8deg)');
      var sw = ''; for (k = 0; k < 3; k++) { var dd = ''; for (i = 0; i < 6; i++) dd += DOT(3.6, 'rotateY(' + i * 60 + 'deg) translate3d(' + (76 + k * 4) + 'px,0,0)', 'b2'); sw += G(SPIN(dd, 'y', 14 + k * 5, k % 2), 'transform:rotateX(' + (k * 55 + 20) + 'deg) rotateZ(' + k * 40 + 'deg)'); }
      x += COL(CL.mint[0], CL.gold[0], sw);
      return { h: x, an: 'no', tx: -24 };
    },
    /* a planet with a spinning ring habitat above the equator, space-elevator tethers and a crossing ring */
    oring: function () {
      var Rp = 33, Rr = 64, n = 48, i, pl = '', tet = '', rg = '', cr = '', lights = '';
      pl += DOT(2 * Rp + 12, 'none', '', ';opacity:.2') + DOT(2 * Rp, 'none', '');
      for (i = 0; i < 5; i++) pl += F(2 * Rp, 2 * Rp, 'rotateY(' + i * 36 + 'deg)', 'c rg');
      [-45, -20, 20, 45].forEach(function (la) { var q = Rp * Math.cos(la * D); pl += F(2 * q, 2 * q, 'translateY(' + r(-Rp * Math.sin(la * D)) + 'px) rotateX(90deg)', 'c rg'); });
      for (i = 0; i < 22; i++) pl += PNT(vmul(sph(i, 22), Rp + .6), 3.4, i % 3 ? '' : 'b2');
      for (i = 0; i < 4; i++) { var a = i * 90 * D, c = [Math.cos(a), 0, Math.sin(a)]; tet += EDGE(vmul(c, Rp), vmul(c, Rr), 2, [0, 1, 0]) + EDGE(vmul(c, Rp), vmul(c, Rr), 2, [-c[2], 0, c[0]]) + G(DOT(7, T3([Rp + 4, 0, 0]), 'b2 el', ';animation-delay:' + r(-i * 1.1) + 's'), 'transform:rotateY(' + -i * 90 + 'deg)'); }
      for (i = 0; i < n; i++) rg += F(2 * Rr * Math.sin(Math.PI / n) + .6, 9, 'rotateY(' + i * 360 / n + 'deg) translateZ(' + Rr + 'px)', i % 8 ? 'q' : 'q pn');
      rg += RG(Rr, 'translateY(-4.5px) rotateX(90deg)') + RG(Rr, 'translateY(4.5px) rotateX(90deg)', 'rb');
      for (i = 0; i < 16; i++) lights += DOT(3.4, 'rotateY(' + i * 22.5 + 'deg) translate3d(' + (Rr + 2) + 'px,0,0)', i % 2 ? 'b2' : '');
      var Rc = 80, cn = 36, cp = '';
      for (i = 0; i < cn; i++) cp += F(2 * Rc * Math.sin(Math.PI / cn) + .5, 6, 'rotateY(' + i * 360 / cn + 'deg) translateZ(' + Rc + 'px)', i % 6 ? 'q' : 'q pn');
      for (i = 0; i < 4; i++) cp += DOT(6, 'rotateY(' + i * 90 + 'deg) translate3d(' + Rc + 'px,0,0)', 'b2');
      return { h: COL(CL.cyan[0], CL.blue[1], SPIN(pl + tet, 'y', 36)) + COL(CL.gold[0], CL.fire[0], SPIN(rg + lights, 'y', 16, 1)) + G(COL(CL.violet[0], CL.violet[1], SPIN(cp, 'y', 22)), 'transform:rotateZ(62deg) rotateX(8deg)'), an: 'no', tx: -24 };
    },
    /* a ring gate holding a swirling portal, with a tunnel receding behind it */
    gate: function () {
      var n = 24, Rm = 64, i, k, gt = '', pt = '', tu = '', sw = '', x = '', discs = [[108, CL.violet, 7, 0], [88, CL.cyan, 6, 1], [68, CL.rose, 5, 0], [50, CL.gold, 4, 1], [34, CL.mint, 3.2, 0], [20, CL.sun, 2.4, 1]];
      for (i = 0; i < n; i++) { var a = i * 360 / n, L = 2 * Math.PI * Rm / n + .4; gt += F(14, L, 'rotateZ(' + a + 'deg) translateX(' + Rm + 'px) translateZ(6px)', i % 3 ? 'q' : 'q pn') + F(14, L, 'rotateZ(' + a + 'deg) translateX(' + Rm + 'px) translateZ(-6px)', i % 3 ? 'q' : 'q pn'); }
      gt += RG(71, 'translateZ(6px)') + RG(71, 'translateZ(-6px)', 'rb') + RG(57, 'translateZ(6px)', 'rb') + RG(57, 'translateZ(-6px)');
      for (i = 0; i < 9; i++) { var b = i * 40 * D; gt += DOT(9, T3([78 * Math.cos(b), 78 * Math.sin(b), 0]), 'b2'); }
      discs.forEach(function (q, j) { pt += COL(q[1][0], q[1][1], G(SPIN(F(q[0], q[0], 'none', 'c vx'), 'z', q[2], q[3]), 'transform:translateZ(' + r(-j * .6) + 'px)')); });
      for (k = 1; k <= 8; k++) { var dd = 112 - k * 12; tu += F(dd, dd, 'translateZ(' + -k * 11 + 'px)', 'c rg' + (k % 2 ? '' : ' rb')); }
      for (i = 0; i < 8; i++) { var an = i * 45 * D; tu += EDGE([54 * Math.cos(an), 54 * Math.sin(an), -8], [10 * Math.cos(an), 10 * Math.sin(an), -96], 1.6, [Math.cos(an), Math.sin(an), 0]); }
      for (i = 0; i < 12; i++) sw += DOT(3.8, 'rotateZ(' + i * 30 + 'deg) translate3d(' + (22 + (i % 3) * 11) + 'px,0,-4px)', i % 2 ? 'b2' : '');
      x = COL(CL.gold[0], CL.fire[1], gt) + pt + COL(CL.violet[0], CL.cyan[0], tu) + COL(CL.sun[0], CL.violet[1], SPIN(sw, 'z', 5, 1)) + COL('#ffffff', CL.cyan[0], DOT(16, 'translate3d(0,0,-2px)', 'b2'));
      return { h: G(x, 'transform:translateZ(44px)'), an: 'sw', tx: -10 };
    },
    /* a rocket with nose cone, fins, portholes, a flickering flame and an orbiting moon */
    rocket: function () {
      var n = 10, R = 22, Rv = R / Math.cos(Math.PI / n), i, a, a1, a2, s, c, body = '', nose = '', fins = '', fl = '', sm = '', st = '';
      for (i = 0; i < n; i++) {
        a = i * 360 / n; a1 = (a - 18) * D; a2 = (a + 18) * D;
        body += F(2 * R * Math.sin(Math.PI / n) + .6, 92, 'translateY(-4px) rotateY(' + a + 'deg) translateZ(' + R + 'px)', i % 5 ? 'q' : 'q pn');
        nose += FACE([[0, -98, 0], [Rv * Math.sin(a1), -50, Rv * Math.cos(a1)], [Rv * Math.sin(a2), -50, Rv * Math.cos(a2)]]);
      }
      st = RG(R + .8, 'translateY(-34px) rotateX(90deg)', 't2') + RG(R + .8, 'translateY(22px) rotateX(90deg)', 't2 rb') + DOT(11, T3([0, -20, R + 1])) + DOT(11, T3([0, -20, -R - 1]));
      for (i = 0; i < 4; i++) {
        a = (45 + i * 90) * D; s = Math.sin(a); c = Math.cos(a);
        fins += FACE([[R * s, 8, R * c], [R * s, 42, R * c], [(R + 28) * s, 56, (R + 28) * c], [(R + 28) * s, 26, (R + 28) * c]]);
      }
      for (i = 0; i < 6; i++) fl += RG(15 - i * 2.3, 'translateY(' + (46 + i * 10) + 'px) rotateX(90deg)', i % 2 ? 'rb' : '');
      fl += DOT(10, T3([0, 52, 0]), 'b2') + DOT(7, T3([0, 70, 0]));
      for (i = 0; i < 7; i++) sm += DOT(5 + i % 3, 'translate3d(' + r(Math.cos(i * 2.4) * 9) + 'px,52px,' + r(Math.sin(i * 2.4) * 9) + 'px)', (i % 2 ? 'b2 ' : '') + 'jd', ';animation-delay:' + r(-i * .31) + 's');
      return {
        h: G(COL(CL.cyan[0], CL.blue[0], body) + COL(CL.fire[0], CL.fire[1], nose + fins) + COL(CL.gold[0], CL.sun[0], st) + G(COL(CL.sun[0], CL.fire[0], fl + sm), '', 'fk') +
          COL(CL.violet[0], CL.cyan[0], G(SPIN(RG(88, 'rotateX(90deg)') + DOT(9, T3([88, 0, 0]), 'b2'), 'y', 8), 'transform:rotateZ(-24deg)')), 'transform:scale3d(.8,.8,.8)'), an: 'y', tx: -14
      };
    },
    /* radar scope: range rings, a rotating sweep, fading contacts and a dome */
    radar: function () {
      var R = 92, i, x = '', tk = '', bl = '', dm = '', bp = [[24, 40], [70, 62], [118, 30], [162, 78], [205, 52], [248, 84], [292, 36], [330, 66]];
      [30, 60, R].forEach(function (q, j) { x += RG(q, 'rotateX(90deg)', j % 2 ? 'rb' : ''); });
      x += RG(R + 7, 'rotateX(90deg)', 't2');
      for (i = 0; i < 4; i++) { var a = i * 45 * D; x += EDGE([-R * Math.cos(a), 0, -R * Math.sin(a)], [R * Math.cos(a), 0, R * Math.sin(a)], 1.4, [0, 1, 0]); }
      for (i = 0; i < 48; i++) tk += DOT(i % 4 ? 2 : 3.6, 'rotateY(' + i * 7.5 + 'deg) translate3d(' + (R + 7) + 'px,0,0)', 'fl');
      bp.forEach(function (q, j) { var an = q[0] * D; bl += DOT(7, T3([q[1] * Math.cos(an), -1, q[1] * Math.sin(an)]), (j % 2 ? 'b2 ' : '') + 'pg', ';animation-delay:' + r(-q[0] / 360 * 4) + 's'); });
      [28, 52, 72].forEach(function (la) { var q = 58 * Math.cos(la * D); dm += RG(q, 'translateY(' + r(-58 * Math.sin(la * D)) + 'px) rotateX(90deg)', 'rb'); });
      for (i = 0; i < 4; i++) dm += F(116, 116, 'rotateY(' + i * 45 + 'deg)', 'c rg');
      return {
        h: COL(CL.mint[0], CL.cyan[0], x + tk) + COL(CL.mint[0], CL.sun[0], SPIN(F(2 * R, 2 * R, 'rotateX(90deg)', 'c sw') + EDGE([0, 0, 0], [0, 0, -R], 2.2, [0, 1, 0]), 'y', 4, 1)) + COL(CL.sun[0], CL.fire[0], bl) + COL(CL.cyan[0], CL.blue[0], dm), an: 'sw2', tx: -30
      };
    },
    /* double pendulum with a ghost trail of earlier positions */
    dpend: function () {
      var top = -78, L1 = 62, L2 = 54, x = '', j;
      function arm(ghost, d) {
        var s = 'animation-delay:' + r(d) + 's', op = ghost ? ';opacity:' + r(.5 - ghost * .07) : '';
        var seg2 = (ghost ? '' : EDGE([0, 0, 0], [0, L2, 0], 3, [0, 0, 1]) + EDGE([0, 0, 0], [0, L2, 0], 3, [1, 0, 0])) + DOT(ghost ? 11 : 15, T3([0, L2, 0]), 'b2', op);
        var seg1 = (ghost ? '' : EDGE([0, 0, 0], [0, L1, 0], 3.4, [0, 0, 1]) + EDGE([0, 0, 0], [0, L1, 0], 3.4, [1, 0, 0])) + DOT(ghost ? 8 : 12, T3([0, L1, 0]), '', op);
        return G(seg1 + G(G(seg2, s, 'db'), 'transform:translateY(' + L1 + 'px)'), s, 'da');
      }
      for (j = 6; j >= 1; j--) x += arm(j, -1.7 + j * .1);
      x += arm(0, -1.7);
      var fr = EDGE([-46, top, 0], [46, top, 0], 4, [0, 0, 1]) + EDGE([-46, top, 0], [46, top, 0], 4, [0, 1, 0]) +
        EDGE([-46, top, 0], [-46, 100, 0], 3.4, [0, 0, 1]) + EDGE([46, top, 0], [46, 100, 0], 3.4, [0, 0, 1]) + EDGE([-46, top, 0], [-46, 100, 0], 3.4, [1, 0, 0]) + EDGE([46, top, 0], [46, 100, 0], 3.4, [1, 0, 0]) +
        F(120, 60, 'translateY(100px) rotateX(90deg)', 'q pn') + DOT(9, T3([0, top, 0]), 'b2');
      var tr = G(RG(L2 + 6, 'none', 'rb'), 'transform:translateY(' + top + 'px)');
      return { h: G(COL(CL.violet[0], CL.violet[1], fr) + COL(CL.cyan[0], CL.blue[0], tr) + G(COL(CL.fire[0], CL.gold[0], x), 'transform:translateY(' + top + 'px)'), 'transform:scale3d(.82,.82,.82)'), an: 'sw', tx: -8, tz: 0 };
    },
    /* Menger sponge: carpet faces at two depths, a core cross layer and the tunnel walls */
    menger: function () {
      var S = 116, h = S / 2, t = S / 3, i, j, d = '', x = '', w = '', mid = '', svg, mv;
      for (i = 0; i < 9; i++) for (j = 0; j < 9; j++) { if ((Math.floor(i / 3) % 3 === 1 && Math.floor(j / 3) % 3 === 1) || (i % 3 === 1 && j % 3 === 1)) continue; d += 'M' + j * 9 + ' ' + i * 9 + 'h9v9h-9z'; }
      svg = '<svg viewBox="0 0 81 81" preserveAspectRatio="none"><path class="mg" d="' + d + '"/></svg>';
      mv = '<svg viewBox="0 0 81 81" preserveAspectRatio="none"><path class="mg" d="M0 0h27v27h-27zM54 0h27v27h-27zM0 54h27v27h-27zM54 54h27v27h-27z"/></svg>';
      ['', 'rotateY(180deg) ', 'rotateY(90deg) ', 'rotateY(-90deg) ', 'rotateX(90deg) ', 'rotateX(-90deg) '].forEach(function (o) {
        x += F(S, S, o + 'translateZ(' + h + 'px)', 'p', svg) + F(S, S, o + 'translateZ(' + r(h - t) + 'px)', 'p', svg);
      });
      mid = F(S, S, 'none', 'p', mv) + F(S, S, 'rotateY(90deg)', 'p', mv) + F(S, S, 'rotateX(90deg)', 'p', mv);
      [-1, 1].forEach(function (k) {
        var o = k * t / 2;
        w += F(S, t, 'translateX(' + o + 'px) rotateY(90deg)', 'q pn') + F(t, S, 'translateY(' + o + 'px) rotateX(90deg)', 'q pn') +
          F(S, t, 'translateY(' + o + 'px) rotateX(90deg)', 'q pn') + F(S, t, 'translateZ(' + o + 'px)', 'q pn') +
          F(t, S, 'translateX(' + o + 'px) rotateY(90deg)', 'q pn') + F(t, S, 'translateZ(' + o + 'px)', 'q pn');
      });
      return { h: COL(CL.gold[0], CL.fire[0], x) + COL(CL.violet[0], CL.cyan[0], mid) + COL(CL.fire[0], CL.violet[1], w), an: 'y', tx: -24, tz: 10 };
    },
    /* a pulsar with lighthouse beams and polar jets, wrapped in tilted rings of Dyson swarm panels */
    dysonp: function () {
      var rings = [[54, 14, 0, 12, CL.gold], [72, 18, 90, 16, CL.sun], [88, 22, 38, 20, CL.fire], [100, 24, -52, 26, CL.rose]], x = '', i, k, pa, bm, jets = '';
      rings.forEach(function (q, j) {
        pa = '';
        for (k = 0; k < q[1]; k++) pa += F(11, 8, 'rotateY(' + k * 360 / q[1] + 'deg) translateZ(' + q[0] + 'px)', k % 4 ? 'q' : 'q pn');
        x += COL(q[4][0], q[4][1], G(SPIN(pa, 'y', q[3], j % 2), 'transform:rotateZ(' + q[2] + 'deg) rotateX(' + (j * 17 - 20) + 'deg)'));
      });
      bm = F(100, 18, 'translateX(50px) rotateX(90deg)', 'p', SVG('0,50 100,0 100,100')) + F(100, 18, 'translateX(-50px) rotateX(90deg)', 'p', SVG('100,50 0,0 0,100'));
      jets = EDGE([0, -8, 0], [0, -98, 0], 2.4, [0, 0, 1]) + EDGE([0, -8, 0], [0, -98, 0], 2.4, [1, 0, 0]) + EDGE([0, 8, 0], [0, 98, 0], 2.4, [0, 0, 1]) + EDGE([0, 8, 0], [0, 98, 0], 2.4, [1, 0, 0]);
      for (i = 0; i < 4; i++) jets += DOT(5, T3([0, 0, 0]), (i % 2 ? 'b2 ' : '') + 'jt', ';animation-delay:' + r(-i * .55) + 's') + DOT(5, T3([0, 0, 0]), (i % 2 ? '' : 'b2 ') + 'jd', ';animation-delay:' + r(-i * .55) + 's');
      x += G(COL(CL.cyan[0], CL.blue[0], SPIN(bm, 'y', 2.6)) + COL(CL.ice[0], CL.cyan[0], jets), 'transform:rotateZ(30deg)') +
        COL('#ffffff', CL.cyan[0], DOT(16, T3([0, 0, 0]), 'b2') + F(34, 34, 'rotateX(90deg)', 'c rg pu') + F(34, 34, 'rotateX(90deg)', 'c rg pu', '', ';animation-delay:-1.5s'));
      return { h: x, an: 'sw2', tx: -20 };
    },
    /* DNA double helix with two coloured strands and base-pair rungs */
    helix: function () {
      var N = 20, H = 164, Rr = 32, i, pa = [], pb = [], A = '', B = '', r1 = '', r2 = '', bb = '';
      for (i = 0; i < N; i++) {
        var y = -H / 2 + i * H / (N - 1), a = i * 34 * D;
        pa.push([Rr * Math.cos(a), y, Rr * Math.sin(a)]); pb.push([-Rr * Math.cos(a), y, -Rr * Math.sin(a)]);
      }
      for (i = 0; i < N; i++) {
        var m = vmid(pa[i], pb[i]);
        A += PNT(pa[i], 10); B += PNT(pb[i], 10, 'b2');
        r1 += EDGE(pa[i], m, 2.6, [0, 1, 0]); r2 += EDGE(m, pb[i], 2.6, [0, 1, 0]);
        if (i < N - 1) { bb += EDGE(pa[i], pa[i + 1], 3.2, pa[i]) ; bb += EDGE(pb[i], pb[i + 1], 3.2, pb[i]); }
      }
      return { h: COL(CL.blue[0], CL.cyan[0], A + r1) + COL(CL.fire[0], CL.gold[0], B + r2) + COL(CL.ice[0], CL.violet[0], bb), an: 'y', tx: -10, tz: 14 };
    },
    /* a space elevator: Earth, a tether, climbers and a counterweight station */
    elevator: function () {
      var Re = 38, ey = 62, i, e = '', ln = '', tw = '', cl = '', st = '', sat;
      for (i = 0; i < 3; i++) e += F(2 * Re, 2 * Re, 'translateY(' + ey + 'px) rotateY(' + i * 60 + 'deg)', 'c rg');
      [-50, -25, 0, 25, 50].forEach(function (la) { e += RG(Re * Math.cos(la * D), 'translateY(' + r(ey - Re * Math.sin(la * D)) + 'px) rotateX(90deg)', la === 0 ? 't2 rb' : ''); });
      for (i = 0; i < 12; i++) { var q = sph(i, 12); ln += PNT([q[0] * (Re + 1), q[1] * (Re + 1) + ey, q[2] * (Re + 1)], 6, 'fl'); }
      tw = EDGE([0, ey - Re, 0], [0, -80, 0], 2.6, [0, 0, 1]) + EDGE([0, ey - Re, 0], [0, -80, 0], 2.6, [1, 0, 0]);
      for (i = 0; i < 3; i++) cl += DOT(8, T3([0, ey - Re, 0]), (i % 2 ? 'b2 ' : '') + 'rs', ';animation-delay:' + r(-i * 2.2) + 's');
      st = RG(13, 'translateY(-82px) rotateX(90deg)', 't2') + EDGE([-30, -82, 0], [30, -82, 0], 8, [0, 1, 0]) + EDGE([0, -82, -30], [0, -82, 30], 8, [0, 1, 0]) + DOT(11, T3([0, -82, 0]), 'b2');
      sat = G(SPIN(RG(56, 'rotateX(90deg)') + DOT(7, T3([56, 0, 0]), 'b2'), 'y', 7), 'transform:translateY(' + ey + 'px) rotateZ(28deg)');
      return { h: COL(CL.cyan[0], CL.blue[0], e) + COL(CL.mint[0], CL.mint[1], ln) + COL(CL.gold[0], CL.sun[0], tw) + COL(CL.fire[0], CL.rose[0], cl) + COL(CL.violet[0], CL.cyan[0], st + sat), an: 'y', tx: -10 };
    },
    /* neutron star: bright core, dipole magnetic field loops, pulsing shock rings and twin jets */
    neutron: function () {
      var Ls = [32, 54, 78], x = '', jets = '', i, k;
      Ls.forEach(function (L, li) {
        [0, 90, 180, 270].forEach(function (A, ai) {
          for (k = 1; k < 12; k++) {
            var th = k * Math.PI / 12, rr = L * Math.pow(Math.sin(th), 2), px = rr * Math.sin(th), py = rr * Math.cos(th), ar = A * D;
            x += PNT([px * Math.cos(ar), -py, px * Math.sin(ar)], li === 2 ? 4 : 4.8, (li + ai) % 2 ? 'b2' : '');
          }
        });
      });
      jets = EDGE([0, -10, 0], [0, -98, 0], 2.2, [0, 0, 1]) + EDGE([0, -10, 0], [0, -98, 0], 2.2, [1, 0, 0]) + EDGE([0, 10, 0], [0, 98, 0], 2.2, [0, 0, 1]) + EDGE([0, 10, 0], [0, 98, 0], 2.2, [1, 0, 0]);
      for (i = 0; i < 5; i++) jets += DOT(5, T3([0, 0, 0]), (i % 2 ? 'b2 ' : '') + 'jt', ';animation-delay:' + r(-i * .44) + 's') + DOT(5, T3([0, 0, 0]), (i % 2 ? '' : 'b2 ') + 'jd', ';animation-delay:' + r(-i * .44) + 's');
      var core = DOT(20, T3([0, 0, 0]), 'b2') + DOT(9, T3([0, -15, 0])) + DOT(9, T3([0, 15, 0]));
      var pr = F(180, 180, 'rotateX(90deg)', 'c rg pu') + F(180, 180, 'rotateX(90deg)', 'c rg rb pu', '', ';animation-delay:-1.3s') + F(180, 180, 'rotateX(90deg)', 'c rg pu', '', ';animation-delay:-2.6s');
      return { h: COL(CL.violet[0], CL.cyan[0], pr) + G(COL(CL.ice[0], CL.violet[1], SPIN(x, 'y', 7)) + COL(CL.cyan[0], CL.ice[0], jets) + COL('#ffffff', CL.cyan[0], core), 'transform:rotateZ(28deg)'), an: 'sw2', tx: -16 };
    }
  };

  /* ---------- catalogue (advanced pieces only) ---------- */
  var LIST = [], BY = {};
  function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function v(name, cat, fam, o, pal, mode, sp) { var e = { id: slug(name), name: name, cat: cat, fam: fam, o: o || {}, pal: pal || 'th', mode: mode || 'glass', sp: sp || 16 }; LIST.push(e); BY[e.id] = e; }
  var SC = 'Science', SPC = 'Space', GE = 'Geometry', MA = 'Machines', NE = 'Networks & Cities';
  v('Quantum Atom', SC, 'atom', {}, 'violet', 'neon', 40);
  v('Spiral Galaxy', SPC, 'galaxy', {}, 'ice', 'glass', 60);
  v('Solar System Orrery', SPC, 'orrery', {}, 'sunset', 'glass', 40);
  v('Wormhole Funnel', SPC, 'worm', {}, 'violet', 'neon', 36);
  v('Orbital Station', SPC, 'station', {}, 'slate', 'glass', 40);
  v('Crystal Geode', SC, 'geode', {}, 'violet', 'glass', 30);
  v('Diamond Lattice', SC, 'lattice', {}, 'gold', 'glass', 26);
  v('Mobius Ribbon', GE, 'mobius', {}, 'rose', 'glass', 24);
  v('Hyperboloid Tower', GE, 'hyperb', {}, 'mint', 'neon', 30);
  v('Nested Polytope Core', GE, 'polytope', {}, 'ice', 'glass', 40);
  v('Sierpinski Pyramid', GE, 'sierp', {}, 'sunset', 'glass', 30);
  v('Gimbal Engine', MA, 'gimbal', {}, 'ocean', 'neon', 40);
  v('Turbine Core', MA, 'turbine', {}, 'lime', 'glass', 36);
  v('Neural Network Sphere', NE, 'neural', {}, 'ice', 'glass', 36);
  v('Holo City', NE, 'city', {}, 'ocean', 'neon', 34);
  v('Data Globe', NE, 'dataglobe', {}, 'ocean', 'neon', 40);
  v('Blockchain Ring', NE, 'blocks', {}, 'violet', 'glass', 30);
  v('Gear Train', MA, 'gears', {}, 'sunset', 'solid', 20);
  v('Pendulum Wave', MA, 'pendulum', {}, 'rose', 'glass', 30);
  v('Fractal Tree', 'Nature', 'fractree', {}, 'mint', 'glass', 30);
  var MG = 'Megastructures';
  v('Matrioshka Brain', MG, 'matrioshka', {}, 'sunset', 'glass', 40);
  v('Birch Planet', MG, 'birch', {}, 'ocean', 'glass', 40);
  v('Nicoll-Dyson Beam', MG, 'ndbeam', {}, 'sunset', 'glass', 40);
  v('Black Hole Civilization', MG, 'blackhole', {}, 'violet', 'glass', 40);
  v('Orbital Ring', MG, 'oring', {}, 'ocean', 'glass', 40);
  v('Wormhole Gate', MG, 'gate', {}, 'violet', 'glass', 40);
  v('Rocket Launch', SPC, 'rocket', {}, 'sunset', 'glass', 24);
  v('Neutron Star', SPC, 'neutron', {}, 'ice', 'glass', 30);
  v('Radar Sweep', MA, 'radar', {}, 'mint', 'glass', 40);
  v('Double Pendulum', MA, 'dpend', {}, 'rose', 'glass', 30);
  v('Menger Sponge', GE, 'menger', {}, 'sunset', 'glass', 36);
  v('DNA Double Helix', SC, 'helix', {}, 'dna', 'glass', 16);
  v('Dyson Swarm Pulsar', MG, 'dysonp', {}, 'sunset', 'glass', 40);
  v('Space Elevator', MG, 'elevator', {}, 'ocean', 'glass', 30);

  var DESC = {"quantum-atom": "A stylised atom: a dense nucleus ringed by electron shells. Real electrons sit in probability clouds, so tidy orbits are a simplification.", "spiral-galaxy": "Billions of stars arranged in spiral arms around a bright central bulge, the shape of galaxies like our Milky Way.", "solar-system-orrery": "An orrery is a mechanical model of the planets circling the Sun, each moving at its own speed.", "wormhole-funnel": "A theoretical tunnel through spacetime joining two distant points, drawn as a funnel. No wormhole has ever been observed.", "orbital-station": "A space station concept with a rotating habitat ring and solar panels, circling a planet.", "crystal-geode": "Crystals grow in clusters from mineral-rich water. A geode is a hollow rock lined with them.", "diamond-lattice": "The repeating crystal structure of diamond: every carbon atom bonds to four neighbours, which makes it extremely hard.", "mobius-ribbon": "A surface with only one side and one edge, made by giving a strip a half twist and joining its ends.", "hyperboloid-tower": "A curved tower built entirely from straight lines. The shape is strong and is used in cooling towers and some landmark buildings.", "nested-polytope-core": "Regular solid shapes nested inside one another, a classic picture of how shapes relate in geometry.", "sierpinski-pyramid": "A fractal made by removing the middle of a tetrahedron again and again, leaving smaller copies of itself.", "gimbal-engine": "Rings on pivots that keep an object level however the frame turns. Used in gyroscopes, compasses and camera stabilisers.", "turbine-core": "A bladed rotor that spins as air or fluid flows through it. It is the heart of jet engines and power plants.", "neural-network-sphere": "Layers of connected nodes: the structure behind artificial neural networks that learn patterns from data.", "holo-city": "A glowing city model with towers on a grid, a stylised picture of a connected smart city.", "data-globe": "A globe with data points and links across it, a way to picture worldwide connections and traffic.", "blockchain-ring": "Blocks linked in a ring, each pointing to the one before it, as in a blockchain ledger.", "gear-train": "Meshing gears pass motion and force along while changing speed and torque. The basis of clocks, cars and machines.", "pendulum-wave": "A row of pendulums with slightly different lengths drift in and out of step, making flowing wave patterns.", "fractal-tree": "A tree made from one repeating rule: every branch splits into smaller branches, so the parts resemble the whole.", "matrioshka-brain": "A hypothetical set of nested shells around a star that would use nearly all its energy for computing. Theoretical only.", "birch-planet": "A hypothetical engineered world: a shell built over a planet to multiply the living area. Theoretical only.", "nicoll-dyson-beam": "A hypothetical beam in which a swarm of solar collectors focuses the power of a whole star into one narrow stream. Theoretical only.", "black-hole-civilization": "A speculative idea of a civilization living around a black hole and drawing energy from the glowing disk of matter falling in.", "orbital-ring": "A hypothetical ring built in orbit around a planet that could carry structures and cables down to the ground. Theoretical only.", "wormhole-gate": "A speculative gateway where a wormhole would link two places in space. Purely theoretical.", "rocket-launch": "A rocket lifts off by burning fuel and throwing exhaust downward. The curve shows its path toward orbit.", "neutron-star": "The ultra-dense core left when a massive star collapses. A teaspoon of it would weigh billions of tonnes.", "radar-sweep": "A rotating beam that finds objects by bouncing radio waves off them, used in aviation, shipping and weather.", "double-pendulum": "A pendulum hung from another pendulum. Its motion is chaotic and never settles into a simple repeating pattern.", "menger-sponge": "A fractal cube with holes cut at every scale. In the limit it has infinite surface area but no volume.", "dna-double-helix": "Two strands twisting around each other, joined by base pairs: the shape of DNA, which carries genetic information.", "dyson-swarm-pulsar": "A hypothetical swarm of energy collectors orbiting a pulsar, a fast-spinning neutron star. Theoretical only.", "space-elevator": "A theoretical cable from the ground to a station in orbit, with climbers carrying cargo up. Not yet buildable."};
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
      var kept = main.querySelector('.k3-wait'); if (kept) kept.remove();
      h = document.createElement('section'); h.className = 'k3-banner'; h.setAttribute('aria-label', '3D models');
      if (ref && ref.parentNode) ref.parentNode.insertBefore(h, ref.nextSibling); else main.insertBefore(h, main.firstChild);
    } else { h = document.createElement('div'); h.className = 'k3-corner ' + (kind === 'right' ? 'r' : 'l'); h.setAttribute('aria-hidden', 'true'); document.body.appendChild(h); }
    return h;
  }
  function card(it, b) {
    var e = BY[it.id], c = document.createElement('article'), st = document.createElement('div'), inf = document.createElement('div'), h = document.createElement('h2'), t = document.createElement('span'), d = document.createElement('p');
    c.className = 'k3-card c' + (it.s >= 1 && it.s <= 4 ? Math.round(it.s) : 3); st.className = 'k3-stage'; inf.className = 'k3-info';
    h.textContent = e.name; t.className = 'k3-tag'; t.textContent = e.cat; d.textContent = DESC[e.id] || '';
    st.appendChild(b); inf.appendChild(t); inf.appendChild(h); inf.appendChild(d); c.appendChild(st); c.appendChild(inf); return c;
  }
  function mount(list) {
    unmount(); if (!list || !list.length) { var gap = document.querySelector('.k3-wait'); if (gap) gap.remove(); return; }
    var hosts = {}, small = window.matchMedia && matchMedia('(max-width:700px)').matches, n = 0;
    list.slice(0, MAX).forEach(function (it) {
      var kind = it.p === 'left' || it.p === 'right' ? it.p : 'banner', b;
      b = build(it.id, { size: it.s >= 1 && it.s <= 4 ? Math.round(it.s) : 3 }); if (!b) return;
      if (!hosts[kind]) { hosts[kind] = host(kind); HOSTS.push(hosts[kind]); }
      if (kind === 'banner') hosts[kind].appendChild(card(it, b)); else hosts[kind].appendChild(b); BOXES.push(b); n++; watch(b);
    });
  }
  window.MK3D = { list: LIST.map(function (e) { return { id: e.id, name: e.name, cat: e.cat, desc: DESC[e.id] || '' }; }), cats: CATS, build: build, mount: mount, unmount: unmount, max: MAX };
})();
