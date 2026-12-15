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
  add(); document.addEventListener('DOMContentLoaded', add); window.addEventListener('load', add);
  var n = 0, t = setInterval(function () { add(); if (++n > 8) clearInterval(t); }, 400);
})();
