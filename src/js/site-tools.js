/* marketerr tools on single pages: instant website audit (/free-audit), SEO checklist form (/seo-checklist),
   size-and-price table (/studio), one-minute summary for recruiters (/hiring). Loaded only where it is used. */
(function () {
  'use strict';
  var cfg = window.MARKETERR_SUPABASE || {}, WA = '918887831825';
  var el = function (t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; };
  var track = function (n) { try { if (window.MKTrack) window.MKTrack(n); } catch (_) {} };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('mk-calm');

  /* ---------- website report card: the score as a square picture, made in the browser. It holds the address and the score only. ---------- */
  function reportCard(j, host, verdict, btn) {
    var cv = document.createElement('canvas'), S = 1080, c = cv.getContext('2d'); cv.width = S; cv.height = 1350;
    var ink = '#181510', soft = '#6b6153', acc = '#9a4b24', col = j.score >= 85 ? '#1f8a4c' : j.score >= 55 ? '#c97a08' : '#c23b32', HD = 'Fraunces,Georgia,serif', TX = 'Inter,system-ui,sans-serif';
    var bar = function (x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); c.fill(); };
    var fit = function (t, size, font, max, weight) { do { c.font = weight + ' ' + size + 'px ' + font; size -= 2; } while (c.measureText(t).width > max && size > 20); };
    var draw = function (im) {
      var g = c.createRadialGradient(760, 260, 60, 540, 600, 1200); g.addColorStop(0, '#fffaf2'); g.addColorStop(1, '#efe2d3'); c.fillStyle = g; c.fillRect(0, 0, S, 1350);
      c.textBaseline = 'alphabetic'; c.textAlign = 'left'; c.fillStyle = ink; c.font = '700 46px ' + HD; c.fillText('marketerr', 72, 112); c.fillStyle = acc; c.fillText('.', 72 + c.measureText('marketerr').width, 112);
      c.fillStyle = soft; c.font = '600 28px ' + TX; c.fillText('WEBSITE REPORT CARD', 72, 196); c.fillStyle = ink; fit(host, 74, HD, 930, 700); c.fillText(host, 72, 276);
      var X = 300, Y = 540, R = 178; c.lineWidth = 38; c.lineCap = 'round'; c.strokeStyle = '#e2d3c1'; c.beginPath(); c.arc(X, Y, R, 0, 7); c.stroke(); c.strokeStyle = col; c.beginPath(); c.arc(X, Y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(.01, j.score / 100)); c.stroke();
      c.textAlign = 'center'; c.fillStyle = ink; c.font = '700 132px ' + HD; c.fillText(String(j.score), X, Y + 36); c.fillStyle = soft; c.font = '500 28px ' + TX; c.fillText('out of 100', X, Y + 88);
      c.textAlign = 'left'; c.fillStyle = col; fit(verdict, 62, HD, 480, 700); c.fillText(verdict, 548, 540); if (im) c.drawImage(im, 760, 560, 230, 230);
      ['Google', 'Phone and speed', 'Trust', 'Enquiries'].forEach(function (n, i) { var rows = j.rows.filter(function (r) { return r.group === n; }), ok = rows.filter(function (r) { return r.ok === true; }).length, y = 850 + i * 84, k = rows.length ? ok / rows.length : 0; c.fillStyle = ink; c.font = '600 32px ' + TX; c.textAlign = 'left'; c.fillText(n, 72, y); c.textAlign = 'right'; c.fillStyle = soft; c.fillText(ok + ' of ' + rows.length, 1008, y); c.fillStyle = '#e2d3c1'; bar(72, y + 16, 936, 14, 7); c.fillStyle = k >= .85 ? '#1f8a4c' : k >= .5 ? '#c97a08' : '#c23b32'; if (k) bar(72, y + 16, 936 * k, 14, 7); });
      c.fillStyle = ink; c.fillRect(0, 1216, S, 134); c.textAlign = 'left'; c.fillStyle = '#f7f4ee'; c.font = '600 32px ' + TX; c.fillText('Check yours free. Made by Prince Dixit', 72, 1272); c.fillStyle = '#e0b48f'; c.font = '500 26px ' + TX; c.fillText('marketerr.divinegamingblogspot.workers.dev/free-audit', 72, 1314);
      cv.toBlob(function (b) {
        btn.disabled = false; if (!b) return; var name = 'website-report-card.png', f = null; try { f = new File([b], name, { type: 'image/png' }); } catch (_) {}
        if (f && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) navigator.share({ files: [f], title: 'My website report card', text: 'My website scored ' + j.score + ' out of 100. Check yours: ' + location.origin + '/free-audit' }).catch(function () {});
        else { var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); btn.textContent = 'Saved. Save again'; }
        track('report_card_used');
      }, 'image/png');
    };
    btn.disabled = true; var im = new Image(), go = function (x) { (document.fonts ? Promise.all([document.fonts.load('700 60px Fraunces'), document.fonts.load('600 30px Inter')]).catch(function () {}) : Promise.resolve()).then(function () { draw(x); }); }; im.onload = function () { go(im); }; im.onerror = function () { go(null); }; im.src = '/images/3d/' + (j.score >= 85 ? 'rocket-launch' : j.score >= 55 ? 'gear-train' : 'wormhole-gate') + '.webp';
  }

  /* ---------- refer and earn: makes a personal link. The name and email are sent to me, so I know whom to thank. ---------- */
  var rf = document.getElementById('referForm');
  if (rf) {
    var box = document.getElementById('referOut'), rs = rf.querySelector('[data-status]'), gift = document.querySelector('[data-reward]');
    if (gift && cfg.url) fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=value&key=eq.refer', { headers: { apikey: cfg.anonKey } }).then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { var t = a && a[0] && a[0].value && a[0].value.reward; if (t) { gift.textContent = String(t).slice(0, 240); gift.hidden = false; } }).catch(function () {});
    rf.addEventListener('submit', function (e) {
      e.preventDefault(); if (rf.elements.website.value) return; var L = window.MKLeads, f = new FormData(rf), b = rf.querySelector('button'), name = String(f.get('name') || '').trim(), saved = null; try { saved = JSON.parse(localStorage.getItem('mk:mylink') || 'null'); } catch (_) {}
      var code = saved && saved.n === name ? saved.c : (name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 20) || 'friend') + '-' + Math.random().toString(36).slice(2, 5);
      var show = function () { try { localStorage.setItem('mk:mylink', JSON.stringify({ n: name, c: code })); } catch (_) {} var url = location.origin + '/r/' + code, t = 'Need a website, SEO or automation? Prince can help. See his work: ' + url; box.querySelector('input').value = url; box.querySelector('[data-wa]').href = 'https://wa.me/?text=' + encodeURIComponent(t); box.querySelector('[data-copy]').onclick = function (x) { box.querySelector('input').select(); if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { x.target.textContent = 'Copied'; }, function () {}); }; box.hidden = false; rs.textContent = ''; box.querySelector('input').focus(); };
      if (saved && saved.c === code) return show(); if (!L || !L.live) { rs.textContent = 'This does not work right now. Please message me on WhatsApp.'; return; }
      b.disabled = true; rs.textContent = 'One moment…';
      L.send({ name: L.clamp(name, 120), email: L.clamp(f.get('email'), 200), service: 'Refer and earn', timing: 'Flexible', budget: 'Not decided', message: 'Wants to send clients. Link code: ' + code }).then(show).catch(function (x) { rs.textContent = x && x.message === 'wait' ? 'Please wait half a minute and try again.' : 'Not saved. Please try again, or message me on WhatsApp.'; }).then(function () { b.disabled = false; });
    });
  }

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
      var c = el('button', 'btn ghost', 'Share my score (picture)'); c.type = 'button'; c.onclick = function () { reportCard(j, host, word(j.score), c); };
      act.append(a, b, c); out.append(act, el('p', 'brief-hint', 'An automatic check of one page. It cannot see rankings, content quality or everything a person would notice.')); out.hidden = false;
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
