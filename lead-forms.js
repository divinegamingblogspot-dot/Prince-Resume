/* marketerr: shared lead forms (quote estimator, free audit, newsletter).
   Every form posts to the same Supabase `leads` table the project enquiry uses, so nothing new needs setting up
   and every submission shows up in /admin. The kind of form is written into `service` (e.g. "Free audit"). */
(function () {
  'use strict';
  var cfg = window.MARKETERR_SUPABASE || {};
  var live = !!(cfg.url && cfg.anonKey);
  var MAIL = 'demonicspirit888@gmail.com';

  function ss(k) { try { return sessionStorage.getItem(k) || ''; } catch (_) { return ''; } }
  function track(name, detail) {
    try { if (window.MKTrack) window.MKTrack(name, detail); } catch (_) {}
    try { if (typeof window.gtag === 'function') window.gtag('event', name, detail || {}); } catch (_) {}
    try { if (typeof window.fbq === 'function') window.fbq('trackCustom', name, detail || {}); } catch (_) {}
  }

  function send(payload) {
    var last = 0; try { last = +localStorage.getItem('mk:lead-ts') || 0; } catch (_) {}
    if (Date.now() - last < 30000) return Promise.reject(new Error('wait'));
    var headers = { 'Content-Type': 'application/json', apikey: cfg.anonKey, Prefer: 'return=minimal' };
    if (/^eyJ/.test(cfg.anonKey)) headers.Authorization = 'Bearer ' + cfg.anonKey;
    payload.page = ss('mk:land').slice(0, 120);
    payload.source = (ss('mk:src') || 'direct').slice(0, 150);
    return fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/leads', { method: 'POST', headers: headers, body: JSON.stringify(payload) })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        try { localStorage.setItem('mk:lead-ts', String(Date.now())); } catch (_) {}
      });
  }

  function mailto(subject, body) {
    window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  function clamp(s, n) { return String(s == null ? '' : s).trim().slice(0, n); }

  /* ---------- quote estimator ---------- */
  /* EDIT THESE: ranges in INR. They are a starting guide shown to the visitor, not a fixed quote.
     base = typical range for the service; each extra adds to both ends. */
  var RATES = {
    services: {
      'Website or landing page':              { min: 5000,  max: 25000, note: 'Static or lightly dynamic site, mobile-first, with on-page SEO basics.' },
      'Technical SEO and discoverability':    { min: 5000,  max: 20000, note: 'Audit, fixes, structured data, sitemap and indexing set-up.' },
      'Workflow / spreadsheet automation':    { min: 5000,  max: 30000, note: 'Google Sheets and Apps Script flows around your existing process.' },
      'E-commerce or product-data workflow':  { min: 8000,  max: 35000, note: 'SKU, inventory and listing data systems.' },
      'Performance / UX review':              { min: 3000,  max: 12000, note: 'Written review with a prioritised fix list.' }
    },
    pages: { '1-3': [0, 0], '4-8': [3000, 8000], '9+': [8000, 18000] },
    extras: {
      admin:   { label: 'Admin panel to edit content', add: [4000, 10000] },
      forms:   { label: 'Lead forms and database',     add: [2000, 6000] },
      seo:     { label: 'Full on-page SEO set-up',     add: [2000, 6000] },
      content: { label: 'Content writing help',        add: [2000, 8000] },
      ongoing: { label: 'Monthly maintenance',         add: [1500, 4000] }
    },
    rush: [1.15, 1.3]
  };
  function inr(n) { return '₹' + (Math.round(n / 500) * 500).toLocaleString('en-IN'); }

  function initEstimator(form) {
    var out = form.querySelector('[data-est-out]'), note = form.querySelector('[data-est-note]'), sum = form.querySelector('[data-est-sum]');
    function calc() {
      var svc = RATES.services[form.elements.service.value];
      if (!svc) { out.textContent = 'Choose a service'; note.textContent = 'Pick what you need to see an estimated range.'; sum.value = ''; return null; }
      var lo = svc.min, hi = svc.max, pg = RATES.pages[form.elements.pages.value] || [0, 0];
      lo += pg[0]; hi += pg[1];
      var picked = [];
      form.querySelectorAll('input[name=extra]:checked').forEach(function (c) { var e = RATES.extras[c.value]; if (e) { lo += e.add[0]; hi += e.add[1]; picked.push(e.label); } });
      var rush = form.elements.timing.value === 'Within 1–2 weeks';
      if (rush) { lo *= RATES.rush[0]; hi *= RATES.rush[1]; }
      out.textContent = inr(lo) + ' – ' + inr(hi);
      note.textContent = svc.note + ' This is a guide, not a fixed quote; the final price depends on the details.';
      var text = 'Estimator result: ' + out.textContent + ' | Service: ' + form.elements.service.value + ' | Pages: ' + form.elements.pages.value + ' | Extras: ' + (picked.join(', ') || 'none') + ' | Timing: ' + form.elements.timing.value;
      sum.value = text; return text;
    }
    form.addEventListener('input', calc); form.addEventListener('change', calc); calc();
    var used = false; form.addEventListener('change', function () { if (!used) { used = true; track('estimator_used'); } });
  }

  /* ---------- generic submit ---------- */
  function bind(form, build, okMsg) {
    var status = form.querySelector('[data-status]'), btn = form.querySelector('button[type=submit]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements.website && form.elements.website.value) return; /* honeypot */
      var p = build(new FormData(form)); if (!p) return;
      if (!live) { status.textContent = 'Opening your email app. Review the message before sending.'; mailto(p.service + ' — ' + p.name, p.message + '\n\nFrom: ' + p.name + ' <' + p.email + '>'); return; }
      btn.disabled = true; status.textContent = 'Sending…';
      send(p).then(function () {
        track('lead_submitted', { form: p.service });
        status.textContent = okMsg;
        form.reset(); if (form.querySelector('[data-est-out]')) form.dispatchEvent(new Event('change'));
        if (form.hasAttribute('data-redirect')) setTimeout(function () { location.href = 'thank-you.html'; }, 900);
      }).catch(function (err) {
        if (err && err.message === 'wait') { status.textContent = 'Please wait a few seconds before sending again.'; return; }
        status.textContent = 'Could not send right now. Opening your email app instead.';
        mailto(p.service + ' — ' + p.name, p.message + '\n\nFrom: ' + p.name + ' <' + p.email + '>');
      }).then(function () { btn.disabled = false; });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var est = document.getElementById('estimatorForm');
    if (est) {
      initEstimator(est);
      bind(est, function (f) {
        return {
          name: clamp(f.get('name'), 120), email: clamp(f.get('email'), 200),
          service: 'Estimator: ' + clamp(f.get('service'), 150), timing: clamp(f.get('timing'), 100), budget: clamp(f.get('budget'), 100),
          message: clamp((est.querySelector('[data-est-sum]').value || '') + '\n\n' + (f.get('details') || ''), 4000)
        };
      }, 'Thank you. Your estimate and details are in, and you will get a reply by email.');
    }
    var audit = document.getElementById('auditForm');
    if (audit) {
      bind(audit, function (f) {
        var url = clamp(f.get('url'), 300);
        if (!/^(https?:\/\/)?[^\s.]+\.[^\s]{2,}$/i.test(url)) { audit.querySelector('[data-status]').textContent = 'Please enter a valid website address.'; return null; }
        return {
          name: clamp(f.get('name'), 120), email: clamp(f.get('email'), 200), service: 'Free audit', timing: 'Flexible', budget: 'Not decided',
          message: clamp('Free website audit request\nWebsite: ' + url + '\nMain concern: ' + (f.get('focus') || 'General') + '\n\n' + (f.get('notes') || ''), 4000)
        };
      }, 'Thank you. Your audit request is in. You will get a reply by email.');
    }
    document.querySelectorAll('form[data-newsletter]').forEach(function (nf) {
      bind(nf, function (f) {
        return { name: 'Newsletter subscriber', email: clamp(f.get('email'), 200), service: 'Newsletter', timing: 'Flexible', budget: 'Not decided', message: 'Newsletter signup from ' + location.pathname };
      }, 'Subscribed. Thank you!');
    });
  });
})();
