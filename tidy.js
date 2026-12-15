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
