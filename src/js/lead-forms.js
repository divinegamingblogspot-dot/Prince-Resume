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

  window.MKLeads = { send: send, clamp: clamp, live: live, track: track };

  /* ---------- quote estimator ---------- */
  /* Prices are edited in /admin > Site content > "Cost estimator prices". The numbers below are only the
     fallback shown if the saved prices cannot be loaded. Ranges are in INR and are a guide, not a quote. */
  var RATES = {
    services: [
      { name: 'Website or landing page', min: 5000, max: 25000, note: 'A fast site that works on phones, with basic SEO.' },
      { name: 'Technical SEO and discoverability', min: 5000, max: 20000, note: 'A check, the fixes, and Google set up.' },
      { name: 'Workflow / spreadsheet automation', min: 5000, max: 30000, note: 'Sheets built around how you work today.' },
      { name: 'E-commerce or product-data workflow', min: 8000, max: 35000, note: 'Products, stock and listings in order.' },
      { name: 'Performance / UX review', min: 3000, max: 12000, note: 'A written check with a list of what to fix first.' }
    ],
    pages: { '1-3': [0, 0], '4-8': [3000, 8000], '9+': [8000, 18000] },
    extras: [
      { label: 'Admin panel to edit content', min: 4000, max: 10000 }, { label: 'Lead forms and database', min: 2000, max: 6000 },
      { label: 'Full on-page SEO set-up', min: 2000, max: 6000 }, { label: 'Content writing help', min: 2000, max: 8000 }, { label: 'Monthly maintenance', min: 1500, max: 4000 }
    ],
    rush: [15, 30]
  };
  function num(v, d) { v = Number(v); return isFinite(v) && v >= 0 ? v : d; }
  function inr(n) { return '₹' + (Math.round(n / 500) * 500).toLocaleString('en-IN'); }
  function shown(n) { return window.MKCur ? window.MKCur.fmt(n) : inr(n); }
  function applyRemote(r) {
    if (!r || typeof r !== 'object') return;
    if (Array.isArray(r.services) && r.services.length) {
      RATES.services = r.services.filter(function (x) { return x && x.name; }).slice(0, 8).map(function (x) {
        var lo = num(x.min, 0), hi = Math.max(lo, num(x.max, lo));
        return { name: String(x.name).slice(0, 80), min: lo, max: hi, note: String(x.note || '').slice(0, 200) };
      });
    }
    RATES.pages = { '1-3': [0, 0], '4-8': [num(r.pages_mid_min, 3000), num(r.pages_mid_max, 8000)], '9+': [num(r.pages_big_min, 8000), num(r.pages_big_max, 18000)] };
    if (Array.isArray(r.extras)) {
      RATES.extras = r.extras.filter(function (x) { return x && x.label; }).slice(0, 8).map(function (x) {
        var lo = num(x.min, 0); return { label: String(x.label).slice(0, 80), min: lo, max: Math.max(lo, num(x.max, lo)) };
      });
    }
    RATES.rush = [num(r.rush_low, 15), Math.max(num(r.rush_low, 15), num(r.rush_high, 30))];
  }
  /* shorter words on the page; what is sent (and what the admin panel lists) keeps the full name */
  var SHOW = { 'Technical SEO and discoverability': 'SEO', 'Workflow / spreadsheet automation': 'Google Sheets automation', 'E-commerce or product-data workflow': 'Online shop or product data', 'Performance / UX review': 'Make my site faster and easier to use', 'Admin panel to edit content': 'Admin panel to change things yourself', 'Lead forms and database': 'Enquiry form with a saved list', 'Full on-page SEO set-up': 'Full on-page SEO', 'Content writing help': 'Help with writing', 'Monthly maintenance': 'Monthly care' };
  function say(t) { return SHOW[t] || t; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function drawControls(form) {
    var sel = form.elements.service, cur = sel.value;
    sel.innerHTML = '<option value="">Choose a service</option>' + RATES.services.map(function (x) { return '<option value="' + esc(x.name) + '">' + esc(say(x.name)) + '</option>'; }).join('');
    if (cur) sel.value = cur;
    var box = form.querySelector('.est-checks'); if (!box) return;
    var on = {}; box.querySelectorAll('input:checked').forEach(function (c) { on[c.value] = 1; });
    box.innerHTML = RATES.extras.map(function (x, i) { return '<label class="est-check"><input type="checkbox" name="extra" value="' + i + '"' + (on[i] ? ' checked' : '') + '> ' + esc(say(x.label)) + '</label>'; }).join('');
  }
  function loadRemote() {
    if (!live) return Promise.resolve();
    var headers = { apikey: cfg.anonKey }; if (/^eyJ/.test(cfg.anonKey)) headers.Authorization = 'Bearer ' + cfg.anonKey;
    return fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=value&key=eq.estimator_rates', { headers: headers })
      .then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { if (a && a[0]) applyRemote(a[0].value); }).catch(function () {});
  }

  function initEstimator(form) {
    var out = form.querySelector('[data-est-out]'), note = form.querySelector('[data-est-note]'), sum = form.querySelector('[data-est-sum]');
    function calc() {
      var svc = RATES.services.filter(function (x) { return x.name === form.elements.service.value; })[0];
      if (!svc) { out.textContent = 'Choose a service'; note.textContent = 'Pick something to see a price.'; sum.value = ''; return null; }
      var lo = svc.min, hi = svc.max, pg = RATES.pages[form.elements.pages.value] || [0, 0];
      lo += pg[0]; hi += pg[1];
      var picked = [];
      form.querySelectorAll('input[name=extra]:checked').forEach(function (c) { var e = RATES.extras[+c.value]; if (e) { lo += e.min; hi += e.max; picked.push(e.label); } });
      if (form.elements.timing.value === 'Within 1–2 weeks') { lo *= 1 + RATES.rush[0] / 100; hi *= 1 + RATES.rush[1] / 100; }
      out.textContent = shown(lo) + ' – ' + shown(hi); var inrText = inr(lo) + ' – ' + inr(hi);
      note.textContent = (svc.note ? svc.note + ' ' : '') + 'This is a guide, not a fixed price.';
      var text = 'Estimator result: ' + inrText + (inrText !== out.textContent ? ' (shown to visitor as ' + out.textContent + ')' : '') + ' | Service: ' + svc.name + ' | Pages: ' + form.elements.pages.value + ' | Extras: ' + (picked.join(', ') || 'none') + ' | Timing: ' + form.elements.timing.value;
      sum.value = text; return text;
    }
    drawControls(form); calc(); if (window.MKCur) window.MKCur.onChange(calc);
    form.addEventListener('input', calc); form.addEventListener('change', calc);
    loadRemote().then(function () { drawControls(form); calc(); });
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
        if (form.hasAttribute('data-redirect')) setTimeout(function () { location.href = '/thank-you'; }, 900);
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
    var fb = document.getElementById('feedbackForm');
    if (fb) {
      bind(fb, function (f) {
        var q = clamp(f.get('quote'), 1000), st = fb.querySelector('[data-status]');
        if (q.length < 10) { st.textContent = 'Please write a little more (at least 10 characters).'; return null; }
        return {
          name: clamp(f.get('name'), 120), email: clamp(f.get('email'), 200), service: 'Testimonial submission', timing: 'Flexible', budget: 'Not decided',
          message: clamp('Testimonial submission\nPermission to publish with name and role: ' + (f.get('consent') === 'yes' ? 'YES' : 'NO (do not publish)') + '\nRole and company: ' + clamp(f.get('role'), 160) + '\n\n' + q, 4000)
        };
      }, 'Thank you. Your feedback has been received.');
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
    /* free templates: the download links appear as soon as the form is sent (and still appear if sending fails, so nobody is stuck) */
    var tp = document.getElementById('templatesForm');
    if (tp) {
      tp.addEventListener('submit', function (e) {
        e.preventDefault(); if (tp.elements.website && tp.elements.website.value) return;
        var f = new FormData(tp), picks = f.getAll('pick').filter(function (x) { return /^[a-z-]+\.xlsx$/.test(x); }), st = tp.querySelector('[data-status]'), box = tp.querySelector('[data-files]'), btn = tp.querySelector('button[type=submit]');
        if (!picks.length) { st.textContent = 'Tick at least one sheet.'; return; }
        var show = function (msg) {
          st.textContent = ''; box.hidden = false; box.textContent = ''; var b = document.createElement('b'); b.textContent = msg; box.appendChild(b); box.appendChild(document.createElement('br'));
          picks.forEach(function (x) { var a = document.createElement('a'); a.className = 'btn primary'; a.href = '/files/' + x; a.setAttribute('download', x); a.textContent = 'Download ' + x.replace('-marketerr.xlsx', '').replace(/-/g, ' ') + ' ↓'; a.onclick = function () { track('template_download', { file: x }); }; box.appendChild(a); });
          btn.disabled = false; box.scrollIntoView({ block: 'nearest' });
        };
        btn.disabled = true; st.textContent = 'Sending…';
        (live ? send({ name: clamp(f.get('name'), 120), email: clamp(f.get('email'), 200), service: 'Free templates', timing: 'Flexible', budget: 'Not decided', message: 'Free templates: ' + picks.join(', ') + '\nNew guides by email: ' + (f.get('news') === 'yes' ? 'YES' : 'no') }) : Promise.resolve())
          .then(function () { track('lead_submitted', { form: 'Free templates' }); show('Thank you. Your sheets are ready:'); }, function () { show('Your sheets are ready:'); });
      });
    }
    document.querySelectorAll('form[data-newsletter]').forEach(function (nf) {
      bind(nf, function (f) {
        return { name: 'Newsletter subscriber', email: clamp(f.get('email'), 200), service: 'Newsletter', timing: 'Flexible', budget: 'Not decided', message: 'Newsletter signup from ' + location.pathname };
      }, 'Subscribed. Thank you!');
    });
  });
})();
