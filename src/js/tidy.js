/* marketerr: adds a "Start a project" button to the header on every page (the home header is rebuilt by another script, so this re-checks briefly). */
(function () {
  'use strict';
  function add() {
    document.querySelectorAll('header .inner-nav, header nav').forEach(function (nav) {
      if (nav.querySelector('.nav-cta')) return;
      var contact = nav.querySelector('a[href$="contact.html"]'); if (!contact) return;
      var a = document.createElement('a'); a.className = 'nav-cta'; a.textContent = 'Start a project';
      a.href = contact.getAttribute('href').replace('contact.html', 'start-a-project.html');
      nav.appendChild(a);
    });
  }
  /* pages that do not load the pro layer (book, case, portal) still need a working mobile menu */
  (function () {
    if (window.__princeProLayer) return;
    var h = document.querySelector('body > header'), m = h && h.querySelector('.inner-menu'), n = h && h.querySelector('nav');
    if (!m || !n) return;
    function set(o) { n.classList.toggle('open', o); m.classList.toggle('open', o); m.setAttribute('aria-expanded', String(o)); m.setAttribute('aria-label', o ? 'Close navigation' : 'Open navigation'); }
    m.addEventListener('click', function () { set(!n.classList.contains('open')); });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('click', function (e) { if (!h.contains(e.target)) set(false); });
  })();
  /* instant navigation: fetch the pages a visitor is about to open, ahead of the click */
  (function () {
    try {
      var c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
      if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
        var sp = document.createElement('script'); sp.type = 'speculationrules';
        sp.textContent = JSON.stringify({ prefetch: [{ where: { and: [{ href_matches: '/*' }, { not: { href_matches: ['/admin*', '/portal*', '/sw.js', '/*.pdf', '/*.xml', '/*.txt'] } }] }, eagerness: 'moderate' }] });
        document.head.appendChild(sp); return;
      }
      var seen = {}, n = 0;
      var pf = function (e) {
        var a = e.target.closest && e.target.closest('a[href]');
        if (!a || a.origin !== location.origin || a.target === '_blank' || /^\/(admin|portal)/.test(a.pathname)) return;
        if (/\.[a-z0-9]+$/i.test(a.pathname) && !/\.html$/i.test(a.pathname)) return;
        var u = a.pathname + a.search; if (seen[u] || n >= 10 || u === location.pathname + location.search) return;
        seen[u] = 1; n++; var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l);
      };
      document.addEventListener('pointerover', pf, { passive: true }); document.addEventListener('touchstart', pf, { passive: true });
    } catch (_) {}
  })();
  add(); document.addEventListener('DOMContentLoaded', add); window.addEventListener('load', add);
  var n = 0, t = setInterval(function () { add(); if (++n > 8) clearInterval(t); }, 400);
  /* decorative hero animations only run while the hero is on screen */
  try {
    var hero = document.querySelector('.hero, .inner-hero');
    if (hero && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { document.documentElement.classList.toggle('mk-paused', !es[0].isIntersecting); }).observe(hero);
  } catch (_) {}
  /* calm mode: visitors can switch all motion off (remembered); also respects the OS setting */
  try {
    var calm = localStorage.getItem('mkCalm') === '1';
    if (calm) document.documentElement.classList.add('mk-calm');
    var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'mk-calm-btn';
    cb.setAttribute('aria-pressed', String(calm)); cb.textContent = calm ? 'Motion: off' : 'Motion: on'; cb.setAttribute('aria-label', 'Turn page animations ' + (calm ? 'on' : 'off'));
    cb.onclick = function () { try { localStorage.setItem('mkCalm', calm ? '0' : '1'); } catch (_) {} location.reload(); };
    document.body.appendChild(cb);
  } catch (_) {}
})();

/* header "More" menu: open/close (click, Escape, click outside); delegated so it survives header rebuilds */
(function () {
  function closeAll(except) { document.querySelectorAll('.nav-more.open').forEach(function (m) { if (m === except) return; m.classList.remove('open'); var b = m.querySelector('.nav-more-btn'); if (b) b.setAttribute('aria-expanded', 'false'); }); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.nav-more-btn');
    if (!b) { if (!(e.target.closest && e.target.closest('.nav-more'))) closeAll(); return; }
    var m = b.closest('.nav-more'), o = !m.classList.contains('open'); closeAll(m); m.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o));
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = document.querySelector('.nav-more.open .nav-more-btn'); closeAll(); if (o) o.focus(); } });
})();

/* hero tabs: Hire me / Start a project / Ask Nova */
(function () {
  var box = document.querySelector('[data-tabs]'); if (!box) return;
  var tabs = Array.prototype.slice.call(box.querySelectorAll('[role=tab]'));
  function pick(t, focus) { tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; }); if (focus) t.focus(); }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { pick(t); });
    t.addEventListener('keydown', function (e) { var k = e.key, n = k === 'ArrowRight' ? i + 1 : k === 'ArrowLeft' ? i - 1 : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : null; if (n === null) return; e.preventDefault(); pick(tabs[(n + tabs.length) % tabs.length], true); });
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ask-nova]'); if (!b) return;
    var orb = document.getElementById('botOrb'); if (orb) orb.click();
    setTimeout(function () { var i = document.getElementById('botInput'), f = document.getElementById('botForm'); if (i && f) { i.value = b.dataset.askNova; f.requestSubmit(); } }, 260);
  });
})();
