/* Adds the hierarchy and motion layer (uplift.css). Nothing is left hidden if scripts or motion are off. */
(function () {
  'use strict';
  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  ready(function () {
    var main = document.querySelector('main');
    if (!main || /^(play)$/.test(document.body.dataset.page || '')) return;
    var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('mk-calm');
    try { calm = calm || localStorage.getItem('mkCalm') === '1'; } catch (e) {}
    var CARDS = '.inner-card,.blog-card,.studio-card,.tidy-card,.pb-card,.mx-card,.case-grid>*,.mk-start-card';
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (list) {
      var n = 0;
      list.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target); var t = en.target; t.classList.add('mk-in');
        if (calm || !t.animate || t.dataset.mkFirst) return;
        t.animate([{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: Math.min(n++ * 90, 450), easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
        if (t.dataset.mkCount) count(t);
      });
    }, { rootMargin: '0px 0px -6% 0px' }) : null;
    function count(el) {
      var end = el.dataset.mkCount, dec = (end.split('.')[1] || '').length, t0 = performance.now();
      (function step(t) { var k = Math.min(1, (t - t0) / 1100); el.textContent = k < 1 ? (Number(end) * (1 - Math.pow(1 - k, 3))).toFixed(dec) : end; if (k < 1) requestAnimationFrame(step); })(t0);
    }
    function watch(el) {
      if (el.dataset.mkSeen) return; el.dataset.mkSeen = '1';
      if (el.getBoundingClientRect().top < innerHeight) el.dataset.mkFirst = '1';
      if (io) io.observe(el); else el.classList.add('mk-in');
    }
    function scan() {
      main.querySelectorAll(CARDS).forEach(function (c) { c.classList.add('mk-lift'); watch(c); });
      main.querySelectorAll('h2').forEach(function (h) {
        if (h.closest(CARDS) || h.closest('.hero,.bot-chat,dialog,.resume-document') || getComputedStyle(h).textAlign === 'center') return;
        h.classList.add('mk-h'); watch(h);
      });
      main.querySelectorAll('.proof-strip strong,.proof-strip b').forEach(function (s) { var v = s.textContent.trim(); if (/^\d+(\.\d+)?$/.test(v)) { s.dataset.mkCount = v; watch(s); } });
    }
    scan(); setTimeout(scan, 1200); setTimeout(scan, 3500);
    var head = main.querySelector('h1');
    if (head && !calm && head.animate && scrollY < 50) {
      [head.previousElementSibling, head, head.nextElementSibling, head.nextElementSibling && head.nextElementSibling.nextElementSibling].forEach(function (el, i) {
        if (el) el.animate([{ opacity: 0, translate: '0 18px' }, { opacity: 1, translate: '0 0' }], { duration: 650, delay: i * 110, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      });
    }
  });
})();
