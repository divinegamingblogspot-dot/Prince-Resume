/* marketerr: real 3D double helix (blue + red). Spins around its own vertical axis, perspective-projected, depth-sorted.
   Drag to spin it, release and it carries on. Pauses off-screen; static under prefers-reduced-motion. */
(function () {
  'use strict';
  try { var c3 = JSON.parse(localStorage.getItem('mk:3d') || 'null'); if (c3 && (c3.off || []).indexOf('dna') > -1) return; } catch (_) {}
  var anchor = document.querySelector('.work-subnav') || document.querySelector('#projects'); if (!anchor) return;
  var stage = document.createElement('section'); stage.className = 'dna-stage'; stage.setAttribute('aria-label', 'Rotating 3D double helix model');
  stage.innerHTML = '<div class="dna-cap"><small>DOUBLE HELIX · 3D</small><b>Structure behind every build.</b><span>Two strands, one system: operations and code, connected rung by rung.</span></div><div class="dna-hint">Drag to spin</div><div class="dna-key"><span><i class="b"></i>Strand A</span><span><i class="r"></i>Strand B</span></div>';
  anchor.parentNode.insertBefore(stage, anchor);
  function run2d() {
  stage.classList.add('dna-2d');
  var cv = document.createElement('canvas'); cv.setAttribute('role','img'); cv.setAttribute('aria-label','A blue and red DNA double helix rotating in 3D'); stage.insertBefore(cv, stage.firstChild); var cx = cv.getContext('2d');
  var reduce = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || (function () { try { return localStorage.getItem('mkCalm') === '1'; } catch (_) { return false; } })();
  var BLUE = [47, 123, 255], RED = [255, 59, 78];
  var W = 0, H = 0, DPR = 1, sprites = {};

  function sprite(c, key) {
    if (sprites[key]) return sprites[key];
    var s = 64, o = document.createElement('canvas'); o.width = o.height = s; var g = o.getContext('2d');
    var r = g.createRadialGradient(s * .36, s * .34, 2, s / 2, s / 2, s / 2);
    r.addColorStop(0, 'rgb(255,255,255)'); r.addColorStop(.22, 'rgb(' + Math.min(255, c[0] + 90) + ',' + Math.min(255, c[1] + 90) + ',' + Math.min(255, c[2] + 90) + ')');
    r.addColorStop(.6, 'rgb(' + c.join(',') + ')'); r.addColorStop(1, 'rgb(' + (c[0] * .35 | 0) + ',' + (c[1] * .35 | 0) + ',' + (c[2] * .35 | 0) + ')');
    g.fillStyle = r; g.beginPath(); g.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); g.fill();
    return (sprites[key] = o);
  }
  var SB = sprite(BLUE, 'b'), SR = sprite(RED, 'r');

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.75); var r = stage.getBoundingClientRect();
    W = r.width; H = r.height; cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  var N = window.innerWidth < 700 ? 84 : 120, TURNS = 3.2, RUNG = 4;           // points per strand, turns, rung every N points
  var rot = 0, vel = 0.012, dragging = false, lastX = 0, boost = 0;
  var TILT = 0.2, cT = Math.cos(TILT), sT = Math.sin(TILT);

  function frame() {
    cx.clearRect(0, 0, W, H);
    var HH = H * 0.80, R = Math.min(H * 0.25, W * 0.3), F = R * 5.2, items = [], i;
    function pt(k, off) {            // 3D point on strand
      var t = k / (N - 1), a = t * TURNS * 6.2832 + rot + off;
      return { x: Math.cos(a) * R, y: (t - .5) * HH, z: Math.sin(a) * R };
    }
    function proj(p) {
      var x = p.x * cT - p.y * sT, y = p.x * sT + p.y * cT, k = F / (F - p.z);
      return { x: W / 2 + x * k, y: H / 2 + y * k, k: k, z: p.z };
    }
    var A = [], B = [];
    for (i = 0; i < N; i++) { A.push(proj(pt(i, 0))); B.push(proj(pt(i, Math.PI))); }
    for (i = 0; i < N - 1; i++) {    // backbones
      items.push({ z: (A[i].z + A[i + 1].z) / 2, t: 'L', a: A[i], b: A[i + 1], c: BLUE });
      items.push({ z: (B[i].z + B[i + 1].z) / 2, t: 'L', a: B[i], b: B[i + 1], c: RED });
    }
    for (i = 0; i < N; i++) {
      items.push({ z: A[i].z, t: 'S', p: A[i], s: SB }); items.push({ z: B[i].z, t: 'S', p: B[i], s: SR });
      if (i % RUNG === 2) {          // base pair: each half takes its own strand's colour
        var m = { x: (A[i].x + B[i].x) / 2, y: (A[i].y + B[i].y) / 2, k: (A[i].k + B[i].k) / 2, z: (A[i].z + B[i].z) / 2 };
        items.push({ z: (A[i].z + m.z) / 2, t: 'R', a: A[i], b: m, c: BLUE });
        items.push({ z: (B[i].z + m.z) / 2, t: 'R', a: B[i], b: m, c: RED });
        items.push({ z: m.z, t: 'D', p: m });
      }
    }
    items.sort(function (p, q) { return p.z - q.z; });
    cx.lineCap = 'round';
    for (i = 0; i < items.length; i++) {
      var it = items[i], d = (it.z / R + 1) / 2;        // 0 far .. 1 near
      d = d < 0 ? 0 : d > 1 ? 1 : d;
      if (it.t === 'S') {
        var sz = R * .075 * it.p.k * (.8 + d * .4) * 2; cx.globalAlpha = .45 + d * .55;
        cx.drawImage(it.s, it.p.x - sz / 2, it.p.y - sz / 2, sz, sz);
      } else if (it.t === 'L' || it.t === 'R') {
        cx.globalAlpha = (it.t === 'L' ? .35 : .3) + d * .6; var c = it.c;
        cx.strokeStyle = 'rgb(' + c.join(',') + ')'; cx.lineWidth = (it.t === 'L' ? R * .085 : R * .06) * it.a.k * (.7 + d * .5);
        cx.beginPath(); cx.moveTo(it.a.x, it.a.y); cx.lineTo(it.b.x, it.b.y); cx.stroke();
      } else {
        cx.globalAlpha = .3 + d * .6; var s2 = R * .06 * it.p.k * (.8 + d * .4); cx.fillStyle = '#e7edff';
        cx.beginPath(); cx.arc(it.p.x, it.p.y, s2, 0, 6.2832); cx.fill();
      }
    }
    cx.globalAlpha = 1;
  }

  var raf = 0, visible = true, last = 0;
  function loop(t) {
    raf = 0; if (!visible || document.hidden) return;
    if (window.innerWidth < 700 && t - last < 30) { raf = requestAnimationFrame(loop); return; }   /* about 30 fps on phones */
    var dt = Math.min(48, t - last || 16); last = t;
    if (!dragging) { boost *= 0.94; rot += (vel + boost) * dt / 16; }
    frame(); raf = requestAnimationFrame(loop);
  }
  function start() { if (!raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  cv.addEventListener('pointerdown', function (e) { dragging = true; lastX = e.clientX; cv.classList.add('drag'); try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', function (e) { if (!dragging) return; var dx = e.clientX - lastX; lastX = e.clientX; rot += dx * 0.012; boost = Math.max(-.12, Math.min(.12, dx * 0.0016)); if (reduce) frame(); });
  function up() { dragging = false; cv.classList.remove('drag'); }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('keydown', function () {});
  window.addEventListener('resize', function () { resize(); frame(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }, { threshold: .12 }).observe(stage);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) start(); });
  resize(); rot = 0.6; frame(); start();
  }
  var ok = false; try { var t = document.createElement('canvas'); ok = !!(window.WebGLRenderingContext && (t.getContext('webgl2') || t.getContext('webgl'))); } catch (e) {}
  /* the 140 KB 3D engine is only fetched when the model is about to scroll into view */
  function boot() { var go = function () { start3d(); }; if (document.readyState === 'complete') (window.requestIdleCallback || setTimeout)(go, { timeout: 1200 }); else window.addEventListener('load', function () { (window.requestIdleCallback || setTimeout)(go, { timeout: 1200 }); }); }
  function start3d() {
    if (!ok) { run2d(); return; }
    // new high-detail scene first; if it fails to load or init, fall back to the previous scene, then to the 2D canvas
    function legacy() { import('./vendor/dna-three.js?v=5').then(function (m) { m.init(stage, run2d); }).catch(run2d); }
    import('./vendor/dna-pro.js?v=1').then(function (m) {
      try { m.init(stage, run2d); } catch (e) { var c = stage.querySelector('canvas'); if (c) c.remove(); legacy(); }
    }).catch(legacy);
  }
  if ('IntersectionObserver' in window) { var once = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { once.disconnect(); boot(); } }, { rootMargin: '400px' }); once.observe(stage); } else boot();
})();
