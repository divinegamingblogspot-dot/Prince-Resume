/* marketerr: live content from Supabase (managed in /admin) + privacy-friendly page views.
   Progressive enhancement only: every page works fully without this file. Reads use the public key and
   are limited by Row Level Security to published content. No cookies, no IP addresses stored. */
(function () {
  'use strict';
  var cfg = window.MARKETERR_SUPABASE || {};
  if (!cfg.url || !cfg.anonKey) return;
  var base = cfg.url.replace(/\/$/, '') + '/rest/v1/';
  var H = { apikey: cfg.anonKey, Accept: 'application/json' };
  if (/^eyJ/.test(cfg.anonKey)) H.Authorization = 'Bearer ' + cfg.anonKey;
  var root = (function () { var s = document.currentScript; if (!s) return ''; var m = (s.getAttribute('src') || '').match(/^((?:\.\.\/)*)site-data\.js/); return m ? m[1] : ''; })();
  var onAdmin = /\/admin(\.html)?\/?$/.test(location.pathname);
  if (onAdmin) return;

  function safeUrl(u) { u = String(u || '').trim(); if (!u || /^\s*(javascript|data|vbscript):/i.test(u)) return ''; return /^(https?:\/\/|mailto:|tel:|\/|[A-Za-z0-9_\-./#?=&%]+$)/.test(u) ? u : ''; }
  function pageHref(u) { u = safeUrl(u); return (u && !/^(https?:|mailto:|tel:|\/|#)/.test(u)) ? root + u : u; }
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  function get(path) { return fetch(base + path, { headers: H }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }

  /* ---------- where the visit came from (kept in this tab only, sent only if an enquiry is submitted) ---------- */
  try {
    if (!sessionStorage.getItem('mk:src')) {
      var q = new URLSearchParams(location.search), src = (q.get('utm_source') || '').slice(0, 60);
      if (!src) { try { var ru = new URL(document.referrer); if (ru.hostname && ru.hostname !== location.hostname) src = ru.hostname.replace(/^www\./, '').slice(0, 80); } catch (_) {} }
      sessionStorage.setItem('mk:src', src || 'direct');
    }
    /* came through a friend's link (/r/name): remembered on this device for 30 days, so that the friend gets the credit */
    var CODE = /^[a-z0-9][a-z0-9-]{1,29}$/, rf = (new URLSearchParams(location.search).get('ref') || '').toLowerCase(), was = null;
    if (CODE.test(rf)) localStorage.setItem('mk:ref', JSON.stringify({ c: rf, t: Date.now() }));
    try { was = JSON.parse(localStorage.getItem('mk:ref') || 'null'); } catch (_) {}
    if (was && CODE.test(was.c) && Date.now() - was.t < 2592e6) sessionStorage.setItem('mk:src', 'ref-' + was.c); else if (was) localStorage.removeItem('mk:ref');
    if (!sessionStorage.getItem('mk:land')) sessionStorage.setItem('mk:land', location.pathname.slice(0, 120));
  } catch (_) {}

  /* ---------- page views ---------- */
  function track() {
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
      if (localStorage.getItem('mk:noTrack')) return;
      if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
      if (/bot|crawl|spider|headless|lighthouse|preview/i.test(navigator.userAgent)) return;
      var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/';
      var key = 'mk:pv:' + path; if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1');
      var ref = ''; try { var u = new URL(document.referrer); if (u.hostname && u.hostname !== location.hostname) ref = u.hostname.replace(/^www\./, '').slice(0, 120); } catch (_) {}
      var w = window.innerWidth, device = w < 700 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop';
      fetch(base + 'page_views', { method: 'POST', keepalive: true, headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, H), body: JSON.stringify({ path: path.slice(0, 200), referrer: ref || null, device: device }) }).catch(function () {});
    } catch (_) {}
  }

  /* ---------- cached reads (5 min, per tab) ---------- */
  function cached(name, path) {
    try { var c = JSON.parse(sessionStorage.getItem('mk:c:' + name) || 'null'); if (c && Date.now() - c.t < 300000) return Promise.resolve(c.d); } catch (_) {}
    return get(path).then(function (d) { try { sessionStorage.setItem('mk:c:' + name, JSON.stringify({ t: Date.now(), d: d })); } catch (_) {} return d; });
  }

  /* ---------- apply content ---------- */
  function announce(a) {
    if (!a || !a.enabled || !a.text) return;
    try { if (sessionStorage.getItem('mk:ann:' + a.text)) return; } catch (_) {}
    var bar = el('div', 'mk-announce'); bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Announcement');
    var link = safeUrl(a.link);
    var msg = link ? el('a', null, a.text) : el('span', null, a.text); if (link) msg.href = pageHref(a.link);
    var close = el('button', 'mk-x', '×'); close.type = 'button'; close.setAttribute('aria-label', 'Dismiss announcement');
    close.onclick = function () { bar.remove(); try { sessionStorage.setItem('mk:ann:' + a.text, '1'); } catch (_) {} };
    bar.append(msg, close); document.body.insertBefore(bar, document.body.firstChild);
  }
  function availability(a) {
    if (!a || !a.text) return;
    document.querySelectorAll('[data-mk="availability"]').forEach(function (n) { n.textContent = a.text; });
    /* optional small badge under the main heading of the home, studio, contact and start-a-project pages */
    if (a.badge && !document.querySelector('.mk-avail') && /^(index|studio|contact|start-a-project|how-i-work|book)$/.test(pageKey())) {
      var h = document.querySelector('main h1'); if (!h) return;
      var b = el('p', 'mk-avail', a.text); b.setAttribute('role', 'status'); h.parentNode.insertBefore(b, h);
    }
  }
  function featured(f) {
    var card = document.querySelector('.hero-feature'); if (!card || card.hasAttribute('data-tabs') || !f || !f.enabled || !f.title) return;
    var set = function (sel, v) { var n = card.querySelector(sel); if (n && v) n.textContent = v; };
    set('.hf-tag', f.label); set('h2', f.title);
    var p = card.querySelector('p'); if (p) { if (f.desc) p.textContent = f.desc; else p.remove(); }
    var ul = card.querySelector('ul'); if (ul) { var items = (f.bullets || []).slice(0, 5); if (items.length) { ul.replaceChildren.apply(ul, items.map(function (t) { return el('li', null, t); })); } else ul.remove(); }
    var a = card.querySelector('.hf-link'); var href = pageHref(f.link);
    if (a) { if (href) { a.href = href; a.textContent = (f.link_label || 'Learn more') + ' →'; } else a.remove(); }
  }
  function booking(b) {
    var url = b && safeUrl(b.url); if (!url) return;
    var label = (b.label || 'Book a call').slice(0, 30);
    var hero = document.querySelector('.hero-actions');
    if (hero) { var a = el('a', 'btn ghost', label + ' ↗'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; hero.append(a); }
    var nav = document.querySelector('.site-footer nav[aria-label="Connect"], .site-footer nav[aria-label="जुड़ें"]');
    if (nav) { var f = el('a', null, label); f.href = url; f.target = '_blank'; f.rel = 'noopener'; nav.append(f); }
  }
  function socials(s) {
    var nav = document.querySelector('.site-footer nav[aria-label="Connect"], .site-footer nav[aria-label="जुड़ें"]'); if (!nav || !s) return;
    var add = function (label, href) { if (!href) return; var a = el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'me noopener'; nav.append(a); };
    add('LinkedIn', safeUrl(s.linkedin)); add('Instagram', safeUrl(s.instagram)); add('X', safeUrl(s.x));
    var w = String(s.whatsapp || '').trim();
    if (w) { var digits = w.replace(/[^\d]/g, ''); add('WhatsApp', /^https?:\/\//i.test(w) ? safeUrl(w) : (digits.length >= 8 ? 'https://wa.me/' + digits : '')); }
  }
  function section(slot, id, title, sub, body) {
    var s = el('section', 'mk-sec'); s.setAttribute('aria-labelledby', id);
    var inner = el('div', 'mk-inner'); var h = el('h2', null, title); h.id = id;
    inner.append(h); if (sub) inner.append(el('p', 'mk-sub', sub)); inner.append(body); s.append(inner); slot.replaceChildren(s);
  }
  function testimonials(rows) {
    var slots = document.querySelectorAll('[data-mk-slot="testimonials"]'); if (!slots.length || !rows || !rows.length) return;
    slots.forEach(function (slot, i) {
      var grid = el('div', 'mk-grid');
      rows.slice(0, 6).forEach(function (t) {
        var fig = el('figure', 'mk-card'); var q = el('blockquote', null, t.quote); fig.append(q);
        var cap = el('figcaption'); var img = safeUrl(t.image_url);
        if (img) { var im = el('img', 'mk-avatar'); im.src = img; im.alt = ''; im.loading = 'lazy'; im.width = 44; im.height = 44; cap.append(im); }
        var who = el('div'); who.append(el('b', null, t.name)); var line = [t.role, t.company].filter(Boolean).join(', '); if (line) who.append(el('span', null, line)); cap.append(who);
        fig.append(cap); grid.append(fig);
      });
      section(slot, 'mk-t-' + i, 'What people say', 'Feedback from people I have worked with.', grid);
    });
  }
  function updates(rows) {
    var slots = document.querySelectorAll('[data-mk-slot="updates"]'); if (!slots.length || !rows || !rows.length) return;
    slots.forEach(function (slot, i) {
      var list = el('ul', 'mk-updates');
      rows.slice(0, 5).forEach(function (u) {
        var li = el('li'); var d = el('time', 'mk-date', new Date(u.happened_on + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })); d.dateTime = u.happened_on;
        var box = el('div'); var link = safeUrl(u.link);
        var t = link ? el('a', 'mk-ut', u.title) : el('b', 'mk-ut', u.title); if (link) { t.href = pageHref(u.link); if (/^https?:/.test(link)) { t.target = '_blank'; t.rel = 'noopener'; } }
        box.append(t); if (u.body) box.append(el('p', null, u.body)); li.append(d, box); list.append(li);
      });
      section(slot, 'mk-u-' + i, 'Latest updates', null, list);
    });
  }

  function pricing(p) {
    var slot = document.querySelector('[data-mk-slot="pricing"]'); if (!slot || !p || !p.enabled || !p.items || !p.items.length) return;
    var grid = el('div', 'mk-grid');
    p.items.slice(0, 4).forEach(function (it) {
      var card = el('article', 'mk-card mk-price'); card.append(el('h3', null, it.name || ''));
      if (it.price) { var am = el('div', 'mk-amt', window.MKCur ? window.MKCur.text(it.price) : it.price); if (/₹/.test(it.price)) am.setAttribute('data-inr', it.price); card.append(am); }
      if (it.desc) card.append(el('p', null, it.desc));
      if (it.bullets && it.bullets.length) { var ul = el('ul'); it.bullets.slice(0, 6).forEach(function (b) { ul.append(el('li', null, b)); }); card.append(ul); }
      var href = pageHref(it.link) || root + 'start-a-project.html'; var a = el('a', 'btn primary', (it.cta || 'Start a project') + ' ↗'); a.href = href; card.append(a);
      grid.append(card);
    });
    section(slot, 'mk-p', p.heading || 'Simple packages', p.note || '', grid);
    if (window.MKCur && slot.querySelector('[data-inr]')) window.MKCur.mount();
  }
  function faq(f) {
    var slot = document.querySelector('[data-mk-slot="faq"]'); if (!slot || !f || !f.enabled || !f.items || !f.items.length) return;
    var wrap = el('div', 'mk-faq'), ld = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] };
    f.items.slice(0, 10).forEach(function (it) {
      if (!it.q || !it.a) return;
      var d = el('details'); d.append(el('summary', null, it.q), el('p', null, it.a)); wrap.append(d);
      ld.mainEntity.push({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } });
    });
    if (!ld.mainEntity.length) return;
    section(slot, 'mk-f', 'Questions before you hire', '', wrap);
    var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.textContent = JSON.stringify(ld); document.head.append(sc);
  }
  function whatsappFloat(s) {
    if (!s || !s.wa_float) return; var w = String(s.whatsapp || '').trim(); if (!w) return;
    var digits = w.replace(/[^\d]/g, ''); var href = /^https?:\/\//i.test(w) ? safeUrl(w) : (digits.length >= 8 ? 'https://wa.me/' + digits : '');
    if (!href) return; var a = el('a', 'mk-wa', 'Chat on WhatsApp'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'Chat on WhatsApp'); document.body.append(a);
  }

  /* ---------- 3D elements (chosen in admin -> 3D elements). Nothing is downloaded unless the page has some. ---------- */
  var threeSig = null, threeLoading = false;
  function pageKey() { var p = location.pathname.replace(/^\/+/, '').replace(/\.html$/, '').replace(/\/+$/, ''); return p || 'index'; }
  function threeFor(cfg) {
    /* 3D pieces exist only on the 3D Elements page */
    if (pageKey() !== '3d-elements') return [];
    var l = (((cfg && cfg.pages) || {})['3d-elements'] || []).map(function (x) { return { id: x.id, p: 'banner', s: x.s }; });
    return l.slice(0, 6);
  }
  /* ?k3=id:placement:size,... shows a chosen set on this page for a preview from admin (nothing is saved) */
  var k3p = null;
  try { var k3q = new URLSearchParams(location.search).get('k3'); if (k3q) k3p = k3q.split(',').slice(0, 6).map(function (t) { var a = t.split(':'); return { id: String(a[0]).replace(/[^a-z0-9-]/g, ''), p: ['banner', 'left', 'right'].indexOf(a[1]) > -1 ? a[1] : 'banner', s: Math.min(4, Math.max(1, +a[2] || 3)) }; }).filter(function (x) { return x.id; }); } catch (_) {}
  function three(cfg) {
    if (k3p) cfg = { v: 1, off: [], pages: { '3d-elements': k3p } };
    if (!cfg || typeof cfg !== 'object') return;
    var off = (cfg.off || []).join(' '), list = threeFor(cfg), sig = off + '|' + JSON.stringify(list);
    if (sig === threeSig) return; threeSig = sig;
    document.documentElement.setAttribute('data-3d-off', off);
    if (!list.length) { if (window.MK3D) window.MK3D.mount([]); return; }
    if (window.MK3D) { window.MK3D.mount(list); return; }
    if (threeLoading) return; threeLoading = true;
    var go = function () {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = root + '3d-lib.css?v=11'; document.head.append(l);
      var sc = document.createElement('script'); sc.src = root + '3d-lib.js?v=11'; sc.async = true;
      sc.onload = function () { if (window.MK3D) window.MK3D.mount(threeFor(k3p ? cfg : (JSON.parse(localStorage.getItem('mk:3d') || 'null') || cfg))); };
      document.head.append(sc);
    };
    if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 1500 }); else setTimeout(go, 400);
  }
  function threeCached() { try { var c = JSON.parse(localStorage.getItem('mk:3d') || 'null'); if (c) three(c); } catch (_) {} }
  function threeFresh(v) { if (!v) return; try { localStorage.setItem('mk:3d', JSON.stringify(v)); } catch (_) {} three(v); }

  /* ---------- counts what visitors do (kind, page, where the visit came from; nothing about the person) ---------- */
  function goal(kind) {
    try {
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || localStorage.getItem('mk:noTrack') || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /bot|crawl|spider|headless/i.test(navigator.userAgent)) return;
      var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/', key = 'mk:g:' + kind + path; if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1');
      fetch(base + 'rpc/log_event', { method: 'POST', keepalive: true, headers: Object.assign({ 'Content-Type': 'application/json' }, H), body: JSON.stringify({ p_kind: kind, p_page: path.slice(0, 120), p_source: (sessionStorage.getItem('mk:src') || 'direct').slice(0, 60) }) }).catch(function () {});
    } catch (_) {}
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href],[data-goal]'); if (!a) return; var h = a.getAttribute('href') || '';
    if (/wa\.me|api\.whatsapp/.test(h)) goal('whatsapp'); else if (/^tel:/.test(h)) goal('call'); else if (/^mailto:/.test(h)) goal('email'); else if (/^https:\/\/github\.com/.test(h)) goal('github'); else if (a.hasAttribute('download') || /\.(pdf|xlsx|apk)$/.test(h)) goal('download');
  }, true);
  document.addEventListener('submit', function (e) { if (e.target && /^(estimatorForm|auditForm|projectBrief)$/.test(e.target.id)) goal('form'); else if (e.target && e.target.id === 'bkForm') goal('booking'); else if (e.target && e.target.id === 'demoForm') goal('tool'); }, true);
  var prevTrack = window.MKTrack; window.MKTrack = function (n, d) { if (/used$|^demo/.test(n)) goal('tool'); if (/^book/.test(n)) goal('booking'); if (prevTrack) prevTrack(n, d); };

  /* ---------- where people click: page, part of the page and place inside it. Totals only, nothing about the person.
     Runs only when the owner switched it on in admin, and never for people who asked not to be tracked. ---------- */
  function clicks(rows) {
    try {
      var on = (rows || []).filter(function (r) { return r.key === 'clickmap'; })[0]; if (!on || !on.value || !on.value.on || clicks.on) return;
      if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || localStorage.getItem('mk:noTrack') || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !window.MK_TEST_CLICKS) || /bot|crawl|spider|headless/i.test(navigator.userAgent) && !window.MK_TEST_CLICKS || /mkpreview/.test(location.search)) return; clicks.on = true;
      var path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/', left = 25, dev = innerWidth < 900 ? 'm' : 'd';
      document.addEventListener('click', function (e) {
        var t = e.target; if (!left || !t || !t.closest || !t.closest('main,header,footer') || t.closest('input,textarea,select')) return; var x = t.closest('a,button,summary,img,h1,h2,h3,p,li') || t, bits = [], n = x;
        while (n && n.nodeType === 1 && n !== document.body && bits.length < 9) { var tag = n.tagName.toLowerCase(), k = 1, b = n; if (n.id && /^[A-Za-z][\w-]{0,30}$/.test(n.id)) { bits.unshift('#' + n.id); break; } while ((b = b.previousElementSibling)) if (b.tagName === n.tagName) k++; bits.unshift(tag + ':nth-of-type(' + k + ')'); n = n.parentElement; }
        var r = x.getBoundingClientRect(), sel = bits.join('>'); if (!r.width || !r.height || sel.length > 220) return; left--;
        var pc = function (a, z) { return Math.max(0, Math.min(100, Math.round(a / z * 10) * 10)); };
        fetch(base + 'rpc/log_click', { method: 'POST', keepalive: true, headers: Object.assign({ 'Content-Type': 'application/json' }, H), body: JSON.stringify({ p_page: path.slice(0, 120), p_dev: dev, p_el: sel, p_x: pc(e.clientX - r.left, r.width), p_y: pc(e.clientY - r.top, r.height) }) }).catch(function () {});
      }, true);
    } catch (_) {}
  }

  /* ---------- how fast pages feel for real visitors: loading, reaction and jumping. Only totals are stored, nothing about the person. ---------- */
  function vitals() {
    try {
      if (!window.PerformanceObserver || navigator.doNotTrack === '1' || localStorage.getItem('mk:noTrack') || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || /bot|crawl|spider|headless|lighthouse/i.test(navigator.userAgent)) return;
      var lcp = 0, cls = 0, inp = 0, sent = false, seen = function (type, fn, more) { try { new PerformanceObserver(function (l) { l.getEntries().forEach(fn); }).observe(Object.assign({ type: type, buffered: true }, more || {})); } catch (_) {} };
      seen('largest-contentful-paint', function (e) { lcp = e.startTime; }); seen('layout-shift', function (e) { if (!e.hadRecentInput) cls += e.value; }); seen('event', function (e) { if (e.interactionId) inp = Math.max(inp, e.duration); }, { durationThreshold: 16 });
      var hid = document.visibilityState === 'hidden', path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1') || '/', dev = innerWidth < 900 ? 'mobile' : 'desktop';
      var post = function (m, v) { fetch(base + 'rpc/log_vital', { method: 'POST', keepalive: true, headers: Object.assign({ 'Content-Type': 'application/json' }, H), body: JSON.stringify({ p_page: path.slice(0, 120), p_metric: m, p_value: v, p_device: dev }) }).catch(function () {}); };
      addEventListener('visibilitychange', function () { if (document.visibilityState !== 'hidden' || sent || hid) return; sent = true; if (lcp) post('lcp', Math.round(lcp)); post('cls', Math.round(cls * 1000) / 1000); if (inp) post('inp', Math.round(inp)); });
    } catch (_) {}
  }

  /* ---------- headline test (Website > Headline test in admin): half the visitors see wording B; views and clicks are counted, not people ---------- */
  var abDone = false;
  function headline(t) {
    if (!abDone && t && t.keep === 'b' && t.b && document.documentElement.lang !== 'hi' && pageKey() === (t.page || 'index')) { var hk = document.querySelector('main h1'); abDone = true; if (hk && hk.textContent.replace(/\s+/g, ' ').trim() !== t.b) hk.textContent = String(t.b).slice(0, 160); return; }
    if (abDone || !t || !t.on || !t.b || document.documentElement.lang === 'hi' || pageKey() !== (t.page || 'index')) return;
    var h = document.querySelector('main h1'), who = ''; if (!h) return; abDone = true;
    try { who = localStorage.getItem('mk:ab:' + t.id) || (Math.random() < .5 ? 'a' : 'b'); localStorage.setItem('mk:ab:' + t.id, who); } catch (_) { return; }
    if (who === 'b') h.textContent = String(t.b).slice(0, 160); goal('seen-' + who);
    document.addEventListener('click', function (e) { var a = e.target && e.target.closest && e.target.closest('main a[href],main button'); if (a && (h.closest('section') || document.body).contains(a)) goal('click-' + who); }, true);
  }
  function headlineEarly() { try { headline(JSON.parse(localStorage.getItem('mk:abtest') || 'null')); } catch (_) {} }

  /* ---------- wording changed in admin (Website > Page text); also written into the page itself every hour ---------- */
  function pageText(all) {
    var k = pageKey(), t = all && all[k]; if (!t || !Object.keys(t).length || document.documentElement.lang === 'hi') return; var done = {}, norm = function (x) { return String(x).replace(/\s+/g, ' ').trim(); };
    try { done = JSON.parse((document.getElementById('mk-baked') || {}).textContent || '{}'); } catch (_) {}
    var map = {}; Object.keys(t).forEach(function (o) { map[o] = t[o]; if (done[o]) map[done[o]] = t[o]; });
    if (map[norm(document.title)]) document.title = map[norm(document.title)];
    var m = document.querySelector('main') || document.body, w = document.createTreeWalker(m, 4), n, hits = []; while ((n = w.nextNode())) if (!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) { var v = map[norm(n.data)]; if (v && v !== norm(n.data)) hits.push([n, v]); }
    hits.forEach(function (x) { x[0].data = (/^\s/.test(x[0].data) ? ' ' : '') + x[1] + (/\s$/.test(x[0].data) ? ' ' : ''); });
  }
  function googleLinks(g) {
    if (!g || g.show === false) return; var nav = document.querySelector('.site-footer nav[aria-label="Connect"], .site-footer nav[aria-label="जुड़ें"]'); if (!nav) return;
    [['Google Maps', g.map], ['Review on Google', g.review]].forEach(function (x) { var h = safeUrl(x[1]); if (!/^https:/.test(h)) return; var a = el('a', null, x[0]); a.href = h; a.target = '_blank'; a.rel = 'noopener'; nav.append(a); });
  }

  function run() {
    track(); vitals(); headlineEarly(); threeCached(); if (k3p) { three({}); var pv = el('p', 'mk-prev', 'Preview only: nothing here is saved'); pv.style.cssText = 'position:fixed;left:12px;top:12px;z-index:99999;margin:0;padding:7px 14px;border-radius:999px;background:#111;color:#fff;font:600 13px system-ui,sans-serif'; document.body.append(pv); }
    get('site_settings?select=value&key=eq.three_d').then(function (r) { threeFresh(r && r[0] && r[0].value ? r[0].value : { v: 1, off: [], pages: {} }); }).catch(function () {});
    cached('settings', 'site_settings?select=key,value').then(function (rows) { clicks(rows);
      var s = {}; rows.forEach(function (r) { s[r.key] = r.value; });
      try { localStorage.setItem('mk:abtest', JSON.stringify(s.headline_test || null)); } catch (_) {} /* first visit: only while the opening screen still covers the page, so nobody sees the heading change */ var ld = document.getElementById('loader'); if (ld && !document.documentElement.classList.contains('intro-seen') && getComputedStyle(ld).visibility !== 'hidden' && +getComputedStyle(ld).opacity > .9) headline(s.headline_test); pageText(s.page_text); googleLinks(s.google_profile); announce(s.announcement); availability(s.availability); featured(s.featured); booking(s.booking); socials(s.socials); pricing(s.pricing); faq(s.faq); whatsappFloat(s.socials); try { if (s.analytics && typeof s.analytics === 'object') localStorage.setItem('mk:ga', JSON.stringify({ ga_id: String(s.analytics.ga_id || ''), enabled: s.analytics.enabled !== false })); } catch (_) {}
    }).catch(function () {});
    if (document.querySelector('[data-mk-slot="testimonials"]')) cached('testimonials', 'testimonials?select=name,role,company,quote,image_url&published=eq.true&order=sort.asc,created_at.desc&limit=6').then(testimonials).catch(function () {});
    if (document.querySelector('[data-mk-slot="updates"]')) cached('updates', 'updates?select=title,body,link,happened_on&published=eq.true&order=pinned.desc,happened_on.desc&limit=5').then(updates).catch(function () {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
