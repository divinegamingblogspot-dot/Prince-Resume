/* marketerr analytics: Google Analytics 4 (G-RTMJSHCSL8) loads ONLY after the visitor accepts.
   Consent Mode defaults are "denied"; browsers sending Do Not Track are never asked and never tracked.
   Events sent to dataLayer (no personal data): generate_lead, book_click, nova_book_click, cta_start_project.
   Events are sent straight to GA4 with gtag(); no Tag Manager setup is needed. */
(function () {
  'use strict';
  if (document.documentElement.classList.contains('hx-embed') || /[?&]mkpreview=1/.test(location.search)) return; // Helix inside the Home box and the admin preview are not visits
  var GA = 'G-RTMJSHCSL8', KEY = 'mkConsent', OFF = false;
  try { var cf = JSON.parse(localStorage.getItem('mk:ga') || 'null'); if (cf) { if (/^G-[A-Z0-9]{6,14}$/.test(cf.ga_id || '')) GA = cf.ga_id; if (cf.enabled === false) OFF = true; } } catch (_) {}
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
  var dnt = navigator.doNotTrack === '1' || window.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  function get() { try { return localStorage.getItem(KEY); } catch (_) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (_) {} }
  var loaded = false;
  function load() {
    if (loaded || dnt || OFF) return; loaded = true;
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date()); gtag('config', GA, { anonymize_ip: true });
    var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.appendChild(s);
  }
  function ev(name, extra) { if (loaded) gtag('event', name, extra || {}); }
  function banner() {
    if (document.getElementById('mkConsent')) return;
    var b = document.createElement('div'); b.id = 'mkConsent'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Analytics choice');
    b.innerHTML = '<p>Can I use Google Analytics to see which pages help visitors? It sets cookies and is off unless you accept. <a href="/privacy">Privacy</a></p><div><button type="button" data-v="granted">Accept</button><button type="button" data-v="denied" class="alt">No thanks</button></div>';
    b.addEventListener('click', function (e) { var v = e.target.getAttribute && e.target.getAttribute('data-v'); if (!v) return; set(v); b.remove(); if (v === 'granted') load(); });
    document.body.appendChild(b);
  }
  function footerLink() {
    var f = document.querySelector('footer'); if (!f || dnt || document.getElementById('mkConsentLink')) return;
    var a = document.createElement('button'); a.type = 'button'; a.id = 'mkConsentLink'; a.className = 'mk-consent-link'; a.textContent = 'Analytics settings';
    a.onclick = function () { try { localStorage.removeItem(KEY); } catch (_) {} banner(); };
    f.appendChild(a);
  }
  /* called by site-data.js with the admin 'Analytics' setting; applies on the next page load */
  window.MKAnalytics = { configure: function (c) { if (!c || typeof c !== 'object') return; try { localStorage.setItem('mk:ga', JSON.stringify({ ga_id: String(c.ga_id || ''), enabled: c.enabled !== false })); } catch (_) {} } };
  function init() {
    footerLink();
    var c = get();
    if (c === 'granted') load(); else if (!c && !dnt) setTimeout(banner, 1200);
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a'); if (!a) return;
      var h = a.getAttribute('href') || '';
      if (a.closest('.bot-links') && /\/book/.test(h)) ev('nova_book_click');
      else if (/(^|\/)book(\.html)?($|[?#])/.test(h)) ev('book_click');
      else if (a.classList.contains('nav-cta')) ev('cta_start_project');
    }, true);
    window.addEventListener('load', function () {
      if (window.MKLeads && typeof window.MKLeads.send === 'function' && !window.MKLeads.__a) {
        var orig = window.MKLeads.send; window.MKLeads.__a = 1;
        window.MKLeads.send = function (p) { return orig.apply(this, arguments).then(function (r) { ev('generate_lead', { lead_page: String((p && p.page) || '').slice(0, 60) }); return r; }); };
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
