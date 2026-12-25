/* marketerr tools on single pages: instant website audit (/free-audit), SEO checklist form (/seo-checklist),
   size-and-price table (/studio), one-minute summary for recruiters (/hiring). Loaded only where it is used. */
(function () {
  'use strict';
  var cfg = window.MARKETERR_SUPABASE || {}, WA = '918887831825';
  var el = function (t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  var track = function (n) { try { if (window.MKTrack) window.MKTrack(n); } catch (_) {} };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('mk-calm');

  /* ---------- instant audit ---------- */
  var form = document.getElementById('instantAudit');
  if (form && cfg.url) {
    var out = document.getElementById('iaOut'), msg = form.querySelector('[data-msg]'), btn = form.querySelector('button'), busy = false;
    var steps = ['Opening your website…', 'Reading what Google sees…', 'Checking phone and speed…', 'Checking how people can contact you…'];
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (busy) return; var url = form.elements.site.value.trim(); if (!url) { form.elements.site.focus(); return; }
      busy = true; btn.disabled = true; out.hidden = true; var i = 0; msg.textContent = steps[0]; form.classList.add('busy');
      var t = setInterval(function () { i = Math.min(i + 1, steps.length - 1); msg.textContent = steps[i]; }, 1800), ctl = new AbortController(), stop = setTimeout(function () { ctl.abort(); }, 40000);
      fetch(cfg.url.replace(/\/$/, '') + '/functions/v1/instant-audit', { method: 'POST', signal: ctl.signal, headers: { 'Content-Type': 'application/json', apikey: cfg.anonKey }, body: JSON.stringify({ url: url }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (j.error) { msg.textContent = j.error; return; } msg.textContent = ''; show(j); track('audit_used'); })
        .catch(function () { msg.textContent = 'The check did not finish. Try again, or ask for the free written review below.'; })
        .then(function () { clearInterval(t); clearTimeout(stop); busy = false; btn.disabled = false; form.classList.remove('busy'); });
    });
    var word = function (s) { return s >= 85 ? 'Strong' : s >= 65 ? 'Good, with gaps' : s >= 45 ? 'Needs work' : 'Losing visitors'; };
    var show = function (j) {
      out.replaceChildren(); var bad = j.rows.filter(function (r) { return r.ok !== true; }).sort(function (a, b) { return (b.ok === false ? b.weight : b.weight / 2) - (a.ok === false ? a.weight : a.weight / 2); });
      var host = j.url; try { host = new URL(j.url).hostname; } catch (_) {}
      var top = el('div', 'ia-top'), ring = el('div', 'ia-ring'), num = el('b', null, '0'), side = el('div'); ring.style.setProperty('--p', 0); ring.append(num, el('small', null, 'out of 100')); ring.setAttribute('role', 'img'); ring.setAttribute('aria-label', 'Score ' + j.score + ' out of 100');
      ring.dataset.level = j.score >= 85 ? 'ok' : j.score >= 55 ? 'mid' : 'low';
      var h = el('h3', null, word(j.score)); h.tabIndex = -1;
      side.append(el('p', 'ia-host', host), h, el('p', null, bad.length ? bad.length + (bad.length === 1 ? ' thing' : ' things') + ' to fix. The first three matter most.' : 'Every check passed. Ask for the written review to look deeper than an automatic check can.'));
      top.append(ring, side); out.append(top);
      if (bad.length) { var ol = el('ol', 'ia-fix'); bad.slice(0, 3).forEach(function (r) { var li = el('li'); li.append(el('b', null, r.title), el('span', null, r.found), el('p', null, r.fix)); ol.append(li); }); out.append(el('h4', null, 'Fix these first'), ol); }
      ['Google', 'Phone and speed', 'Trust', 'Enquiries'].forEach(function (g) {
        var rows = j.rows.filter(function (r) { return r.group === g; }), good = rows.filter(function (r) { return r.ok === true; }).length, d = el('details', 'ia-group'), s = el('summary'), ul = el('ul'); s.append(el('b', null, g), el('span', null, good + ' of ' + rows.length + ' passed'));
        rows.forEach(function (r) { var li = el('li', r.ok === true ? 'ok' : r.ok === 'part' ? 'part' : 'no'); li.append(el('i', null, r.ok === true ? '✓' : r.ok === 'part' ? '!' : '×'), el('b', null, r.title), el('span', null, r.found)); li.firstChild.setAttribute('aria-label', r.ok === true ? 'Passed' : r.ok === 'part' ? 'Could be better' : 'Problem'); if (r.fix) li.append(el('p', null, r.fix)); ul.append(li); });
        d.append(s, ul); out.append(d);
      });
      var act = el('div', 'ia-act'), a = el('a', 'btn primary', 'Get this fixed on WhatsApp ↗'), b = el('button', 'btn ghost', 'Ask for a free written review');
      a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('Hi marketerr, I checked ' + host + ' on your website and scored ' + j.score + '/100.' + (bad.length ? ' First thing to fix: ' + bad[0].title + '.' : '') + ' Can you help?'); a.target = '_blank'; a.rel = 'noopener';
      b.type = 'button'; b.onclick = function () { var u = document.getElementById('auUrl'), n = document.getElementById('auNotes'), nm = document.getElementById('auName'); if (u) u.value = j.url; if (n && !n.value) n.value = 'Instant audit score: ' + j.score + '/100. ' + bad.slice(0, 5).map(function (r) { return r.title + ' (' + r.found + ')'; }).join('; '); if (nm) { nm.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); nm.focus({ preventScroll: true }); } };
      act.append(a, b); out.append(act, el('p', 'brief-hint', 'An automatic check of one page. It cannot see rankings, content quality or everything a person would notice.')); out.hidden = false;
      var t0 = performance.now(); (function step(t) { var k = calm ? 1 : Math.min(1, (t - t0) / 900), v = Math.round(j.score * (1 - Math.pow(1 - k, 3))); num.textContent = v; ring.style.setProperty('--p', v); if (k < 1) requestAnimationFrame(step); })(t0);
      h.focus({ preventScroll: true }); out.scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
    };
    var pre = new URLSearchParams(location.search).get('site'); if (pre) form.elements.site.value = pre.slice(0, 200);
  }

  /* ---------- SEO checklist ---------- */
  var ck = document.getElementById('checklistForm');
  if (ck) ck.addEventListener('submit', function (e) {
    e.preventDefault(); if (ck.elements.website.value) return; var L = window.MKLeads, st = ck.querySelector('[data-status]'), done = ck.querySelector('[data-files]'), b = ck.querySelector('button'), f = new FormData(ck);
    var ready = function (t) { st.textContent = t; done.hidden = false; var a = done.querySelector('a'); a.focus(); };
    if (!L || !L.live) { ready('Here is your checklist.'); return; }
    b.disabled = true; st.textContent = 'One moment…';
    L.send({ name: L.clamp(f.get('name'), 120), email: L.clamp(f.get('email'), 200), service: 'SEO checklist', timing: 'Flexible', budget: 'Not decided', message: 'Downloaded the SEO checklist.' + (f.get('news') ? ' Wants new guides by email.' : ' Did not ask for other emails.') })
      .then(function () { L.track('lead_submitted', { form: 'SEO checklist' }); ready('Thank you. Your checklist is ready.'); })
      .catch(function (x) { ready(x && x.message === 'wait' ? 'Your checklist is ready.' : 'Your checklist is ready. (Your details could not be saved, which is fine.)'); }).then(function () { b.disabled = false; });
  });

  /* ---------- sizes and price guide: the same numbers as the cost estimator, also when they are changed in admin ---------- */
  var tb = document.querySelector('[data-sizes]');
  if (tb && cfg.url) fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=value&key=eq.estimator_rates', { headers: { apikey: cfg.anonKey } }).then(function (r) { return r.ok ? r.json() : []; }).then(function (a) {
    var r = a && a[0] && a[0].value; if (!r || !Array.isArray(r.services) || !r.services[0]) return; var s = r.services[0], x = r.extras || [], n = function (v) { v = Number(v); return isFinite(v) ? v : 0; };
    var find = function (re) { return x.filter(function (e) { return re.test(e.label || ''); })[0] || { min: 0, max: 0 }; }, form = find(/form/i), seo = find(/seo/i), adm = find(/admin/i), inr = function (v) { return '₹' + (Math.round(v / 500) * 500).toLocaleString('en-IN'); };
    [[0, 0, []], [r.pages_mid_min, r.pages_mid_max, [form, seo]], [r.pages_big_min, r.pages_big_max, [form, seo, adm]]].forEach(function (c, i) { var lo = n(s.min) + n(c[0]), hi = n(s.max) + n(c[1]); c[2].forEach(function (e) { lo += n(e.min); hi += n(e.max); }); var cell = tb.querySelector('[data-size="' + i + '"]'); if (cell) cell.textContent = inr(lo) + ' to ' + inr(hi); });
  }).catch(function () {});

  /* ---------- hiring page: copy a short summary ---------- */
  var cp = document.querySelector('[data-copy-summary]');
  if (cp) cp.addEventListener('click', function () { var t = document.getElementById('hireSummary').innerText.trim() + '\n' + location.origin + '/hiring', say = function (x) { cp.textContent = x; setTimeout(function () { cp.textContent = 'Copy summary'; }, 2200); }; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { say('Copied'); }, function () { say('Select the text to copy it'); }); });
})();
