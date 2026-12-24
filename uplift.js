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
    function watch(list) {
      list = list.filter(function (el) { return !el.dataset.mkSeen; });
      /* measure everything first, then change it, so the browser lays the page out once instead of once per card */
      var first = list.map(function (el) { return el.getBoundingClientRect().top < innerHeight; });
      list.forEach(function (el, i) { el.dataset.mkSeen = '1'; if (first[i]) el.dataset.mkFirst = '1'; if (io) io.observe(el); else el.classList.add('mk-in'); });
    }
    function scan() {
      var all = function (q) { return Array.prototype.slice.call(main.querySelectorAll(q)); }, cards = all(CARDS), heads = all('h2').filter(function (h) {
        return !(h.closest(CARDS) || h.closest('.hero,.bot-chat,dialog,.resume-document') || getComputedStyle(h).textAlign === 'center');
      }), nums = all('.proof-strip strong,.proof-strip b').filter(function (s) { return /^\d+(\.\d+)?$/.test(s.textContent.trim()); });
      nums.forEach(function (s) { if (!s.dataset.mkSeen) s.dataset.mkCount = s.textContent.trim(); });
      watch(cards.concat(heads, nums)); cards.forEach(function (c) { c.classList.add('mk-lift'); }); heads.forEach(function (h) { h.classList.add('mk-h'); });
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
