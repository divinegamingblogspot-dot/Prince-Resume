/* marketerr navigation: dropdowns, mobile menu, "Find a page" search, "On this page" list, reading progress and back-to-top.
   The menu itself is already in the page (written by scripts/add_nav_plus.py from src/nav-menu.json, styles in nav-plus.css).
   This script only adds behaviour. It must never rebuild the header: that is what made visitors see two different headers. */
(function () {
  'use strict';
  if (window.__mkNavPlus) return; window.__mkNavPlus = true;

  var scriptEl = document.currentScript;
  var BASE = new URL('.', scriptEl && scriptEl.src ? scriptEl.src : location.href).href;
  /* clean address: the server answers "/studio.html" with a redirect to "/studio", which loads everything twice */
  var url = function (p) { return new URL(p.replace(/(^|\/)index\.html(?=$|[?#])/, '$1').replace(/\.html(?=$|[?#])/, '') || '.', BASE).href; };
  var norm = function (p) { return p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/'; };
  var here = norm(location.pathname);
  var isHome = here === '/' || here === '' || here === '/hi';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var header = $('body > header') || $('header.inner-top');
  var nav = header && $('nav', header);
  if (!header || !nav) return;
  var menuBtn = $('.inner-menu', header);

  /* a group opens on click/tap, closes on outside click, Escape or navigation */
  var closeGroups = function (except) { $$('.mk-group.open', nav).forEach(function (g) { if (g !== except) { g.classList.remove('open'); $('.mk-gbtn', g).setAttribute('aria-expanded', 'false'); } }); };
  var hoverOK = matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)');
  nav.addEventListener('click', function (e) {
    var b = e.target.closest('.mk-gbtn'); if (!b) return;
    var g = b.parentNode, open = g.classList.contains('open'), o;
    if (open && !g._pin && hoverOK.matches) { g._pin = true; return; }   /* opened by hover: a click pins it open */
    o = !open; g._pin = o; closeGroups(g); g.classList.toggle('open', o); b.setAttribute('aria-expanded', String(o));
  });
  $$('.mk-group', nav).forEach(function (g) {
    var t; g.addEventListener('pointerenter', function (e) { if (!hoverOK.matches || e.pointerType !== 'mouse') return; clearTimeout(t); closeGroups(g); if (!g.classList.contains('open')) g._pin = false; g.classList.add('open'); $('.mk-gbtn', g).setAttribute('aria-expanded', 'true'); });
    g.addEventListener('pointerleave', function (e) { if (!hoverOK.matches || e.pointerType !== 'mouse' || g._pin) return; t = setTimeout(function () { g.classList.remove('open'); $('.mk-gbtn', g).setAttribute('aria-expanded', 'false'); }, 160); });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.mk-group')) closeGroups(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = $('.mk-group.open .mk-gbtn', nav); closeGroups(); if (o) o.focus(); } });
  /* on phones, open the group that holds the current page so people see where they are */
  if (matchMedia('(max-width:900px)').matches) { var cg = $('.mk-gbtn.active', nav); if (cg) { cg.parentNode.classList.add('open'); cg.setAttribute('aria-expanded', 'true'); } }
  /* keep the mobile menu behaviour of the shared header, but also lock page scroll while it is open */
  var syncLock = function () { document.documentElement.style.overflow = (nav.classList.contains('open') && matchMedia('(max-width:900px)').matches) ? 'hidden' : ''; };
  new MutationObserver(syncLock).observe(nav, { attributes: true, attributeFilter: ['class'] });
  if (menuBtn) menuBtn.addEventListener('click', function () { setTimeout(function () { setHH(); syncLock(); }, 0); });

  /* header height drives the sticky sub bar and the mobile panel */
  function setHH() { document.documentElement.style.setProperty('--mk-hh', Math.round(header.getBoundingClientRect().height) + 'px'); }
  setHH(); addEventListener('resize', setHH); addEventListener('load', setHH);
  if (window.ResizeObserver) new ResizeObserver(setHH).observe(header);

  /* ---------- sub bar: breadcrumbs + On this page ---------- */
  var main = document.body;
  var heads = [];
  function collectHeads() {
    main = $('main') || $('#main-content') || document.body;
    heads = $$('h2', main).filter(function (h) { return h.offsetParent !== null && !h.closest('header,footer,nav,[aria-hidden=true],dialog') && h.textContent.trim().length > 2; });
    heads.forEach(function (h, i) { if (!h.id) h.id = 'sec-' + (i + 1) + '-' + h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32).replace(/-$/, ''); });
  }
  var SECTION = { blog: ['Blog', 'blog.html'], hire: ['Services', 'hire/'], 'landing-pages': ['Services', 'studio.html'], experience: ['Career', 'experience.html'], work: ['Work', 'work.html'], systems: ['Work', 'work.html'] };
  function pageTitle() {
    var h1 = $('h1'); var t = (h1 ? h1.textContent : document.title) || '';
    t = t.replace(/\s+/g, ' ').trim(); if (t.length > 60) t = document.title.split(/\s[|\u2013\u2014-]\s/)[0].trim(); if (t.length > 60) t = t.slice(0, 57) + '\u2026';
    return t;
  }
  function buildSub() {
    collectHeads();
    var parts = location.pathname.split('/').filter(Boolean);
    var hasCrumb = !!$('.portfolio-breadcrumb, [aria-label="Breadcrumb" i], .breadcrumb');
    var crumbs = '';
    if (!isHome && !hasCrumb) {
      crumbs = '<li><a href="' + url('index.html') + '">Home</a></li>';
      var sec = parts.length > 1 ? SECTION[parts[parts.length - 2]] : null;
      if (sec) crumbs += '<li><a href="' + url(sec[1]) + '">' + sec[0] + '</a></li>';
      crumbs += '<li aria-current="page">' + esc(pageTitle()) + '</li>';
    }
    var showJump = heads.length >= 3;
    if (!crumbs && !showJump) return;
    var sub = document.createElement('div'); sub.className = 'mk-sub' + (getComputedStyle(header).position === 'fixed' && scrollY < innerHeight * .6 ? ' late' : ''); sub.setAttribute('role', 'navigation'); sub.setAttribute('aria-label', 'Page navigation');
    sub.innerHTML = (crumbs ? '<ol aria-label="Breadcrumb">' + crumbs + '</ol>' : '<span class="mk-here" aria-live="polite"></span>') +
      (showJump ? '<div class="mk-jump"><button type="button" aria-expanded="false" aria-haspopup="true">On this page<i style="width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translate(-2px,-2px)" aria-hidden="true"></i></button><ul class="mk-jl">' +
        heads.map(function (h) { return '<li><a href="#' + h.id + '" data-id="' + h.id + '">' + esc(h.textContent.replace(/\s+/g, ' ').trim()) + '</a></li>'; }).join('') + '<li><a href="#" data-top>Back to top \u2191</a></li></ul></div>' : '') +
      '<span class="mk-bar" aria-hidden="true"></span>';
    var wrap = document.createElement('div'); wrap.className = 'mk-subwrap'; wrap.appendChild(sub); header.insertAdjacentElement('afterend', wrap);
    /* pages whose header is fixed (the homepage) already reserve space for it, so the bar only appears after the hero */
    var fixedHdr = function () { return getComputedStyle(header).position === 'fixed'; }, high = '';
    var fit = function () { var f = fixedHdr(), h = f ? '0' : sub.offsetHeight + 'px'; if (h !== high) wrap.style.height = high = h; sub.classList.toggle('late', f && scrollY < innerHeight * 0.6); };
    var fitR = 0, fitSoon = function () { if (!fitR) fitR = requestAnimationFrame(function () { fitR = 0; fit(); }); };
    fit(); addEventListener('resize', fitSoon); addEventListener('scroll', fitSoon, { passive: true });
    var jump = $('.mk-jump', sub), jb = jump && $('button', jump), links = jump ? $$('.mk-jl a[data-id]', jump) : [], here_ = $('.mk-here', sub);
    if (jb) {
      jb.addEventListener('click', function () { var o = !jump.classList.contains('open'); jump.classList.toggle('open', o); jb.setAttribute('aria-expanded', String(o)); });
      document.addEventListener('click', function (e) { if (!jump.contains(e.target)) { jump.classList.remove('open'); jb.setAttribute('aria-expanded', 'false'); } });
      jump.addEventListener('click', function (e) {
        var a = e.target.closest('a'); if (!a) return;
        jump.classList.remove('open'); jb.setAttribute('aria-expanded', 'false');
        if (a.hasAttribute('data-top')) { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); }
        else { var t = document.getElementById(a.dataset.id); if (t) { e.preventDefault(); t.style.scrollMarginTop = (header.offsetHeight + sub.offsetHeight + 14) + 'px'; t.scrollIntoView({ behavior: 'smooth', block: 'start' }); history.replaceState(null, '', '#' + a.dataset.id); } }
      });
    }
    var bar = $('.mk-bar', sub), ticking = false, was = 0;
    function onScroll() {
      ticking = false;
      var max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0).toFixed(4) + ')';
      if (!links.length) return;
      var cur = null, line = header.offsetHeight + sub.offsetHeight + 40;
      heads.forEach(function (h) { if (h.getBoundingClientRect().top <= line) cur = h; });
      if (cur === was) return; was = cur;
      links.forEach(function (a) { a.classList.toggle('on', !!cur && a.dataset.id === cur.id); });
      if (here_) here_.textContent = cur ? cur.textContent.replace(/\s+/g, ' ').trim() : '';
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  }

  /* ---------- back to top ---------- */
  var topBtn = document.createElement('button'); topBtn.type = 'button'; topBtn.className = 'mk-top'; topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 16V4M4.5 9.5L10 4l5.5 5.5"/></svg>';
  topBtn.addEventListener('click', function () { scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(topBtn);
  addEventListener('scroll', function () { topBtn.classList.toggle('show', scrollY > innerHeight * 1.2); }, { passive: true });

  /* ---------- Find a page (palette) ---------- */
  var pal, input, list, index = null, sel = 0, shown = [], lastFocus;
  var QUICK = ['studio.html', 'landing-pages/meta-ads-ecommerce.html', 'landing-pages/ecommerce-seo.html', 'work.html', 'blog.html', 'resume.html', 'contact.html', 'free-audit.html'];
  function buildPal() {
    pal = document.createElement('div'); pal.className = 'mk-pal'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-modal', 'true'); pal.setAttribute('aria-label', 'Search all pages');
    pal.innerHTML = '<div class="mk-pbox"><input type="search" placeholder="Search pages, services, articles\u2026" autocomplete="off" aria-label="Search pages"><ul class="mk-plist" role="listbox"></ul><div class="mk-phint">Arrow keys to move, Enter to open, Esc to close</div></div>';
    document.body.appendChild(pal); input = $('input', pal); list = $('.mk-plist', pal);
    pal.addEventListener('click', function (e) { if (e.target === pal) closePal(); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); } else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); var s = shown[sel]; if (s) location.href = url(s.u); }
      else if (e.key === 'Escape') { e.preventDefault(); closePal(); }
    });
    list.addEventListener('mousemove', function (e) { var li = e.target.closest('li'); if (li) { sel = +li.dataset.i; mark(); } });
  }
  function score(p, q) {
    var t = p.t.toLowerCase(), d = (p.d || '').toLowerCase(), u = p.u.toLowerCase(), s = 0;
    var words = q.split(/\s+/).filter(Boolean);
    for (var i = 0; i < words.length; i++) { var w = words[i], hit = 0;
      if (t.indexOf(w) === 0) hit = 6; else if (t.indexOf(' ' + w) > -1) hit = 5; else if (t.indexOf(w) > -1) hit = 4; else if (u.indexOf(w) > -1) hit = 3; else if (d.indexOf(w) > -1) hit = 2;
      if (!hit) return 0; s += hit; }
    return s;
  }
  function render() {
    var q = input.value.trim().toLowerCase();
    if (!index) { list.innerHTML = '<li class="mk-pnone">Loading pages\u2026</li>'; shown = []; return; }
    if (!q) shown = QUICK.map(function (u) { return index.filter(function (p) { return p.u === u; })[0]; }).filter(Boolean);
    else shown = index.map(function (p) { return { p: p, s: score(p, q) }; }).filter(function (x) { return x.s; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 12).map(function (x) { return x.p; });
    sel = 0;
    list.innerHTML = shown.length ? shown.map(function (p, i) { return '<li data-i="' + i + '" role="option"><a href="' + url(p.u) + '"><em>' + esc(p.g) + '</em><b>' + esc(p.t) + '</b>' + (p.d ? '<span>' + esc(p.d) + '</span>' : '') + '</a></li>'; }).join('') : '<li class="mk-pnone">No page found. Try \u201caudit\u201d, \u201cSEO\u201d, \u201cMeta Ads\u201d or \u201cresume\u201d.</li>';
    mark();
  }
  function mark() { $$('li', list).forEach(function (li) { var on = +li.dataset.i === sel; li.classList.toggle('on', on); if (on && li.scrollIntoView) li.scrollIntoView({ block: 'nearest' }); }); }
  function move(d) { if (!shown.length) return; sel = (sel + d + shown.length) % shown.length; mark(); }
  function openPal() {
    if (!pal) buildPal(); lastFocus = document.activeElement; nav.classList.remove('open'); if (menuBtn) { menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); } syncLock();
    pal.classList.add('open'); input.value = ''; render(); setTimeout(function () { input.focus(); }, 30);
    document.documentElement.style.overflow = 'hidden';
    if (!index) fetch(url('nav-index.json')).then(function (r) { return r.json(); }).then(function (j) { index = j; render(); }).catch(function () { index = []; list.innerHTML = '<li class="mk-pnone">Search is unavailable right now. Use the menu instead.</li>'; });
  }
  function closePal() { pal.classList.remove('open'); document.documentElement.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-find]')) { e.preventDefault(); openPal(); } });
  /* capture phase: this search replaces the older "/" command box, so stop that one from also opening */
  window.addEventListener('keydown', function (e) {
    var tag = (e.target.tagName || '').toLowerCase(), typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if ((e.key === '/' && !typing && !e.metaKey && !e.ctrlKey) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) { e.preventDefault(); e.stopImmediatePropagation(); if (pal && pal.classList.contains('open')) closePal(); else openPal(); }
  }, true);

  /* build the sub bar once the page has settled (sections can be added by other scripts) */
  var go = function () { if (!$('.mk-sub')) buildSub(); };
  if (document.readyState === 'complete') setTimeout(go, 50); else addEventListener('load', function () { setTimeout(go, 50); });
})();

/* Links written as "/page.html" (older texts, Nova's answers, admin content) are corrected just before use, so a click loads the page once.
   For visitors who chose Hindi, links to pages with a Hindi version go straight there instead of through the English page. */
(function () {
  if (window.__mkClean) return; window.__mkClean = 1;
  var TWINS = /^\/(studio|contact|start-a-project|free-audit|roas-calculator|free-templates|book|quote-estimator|hiring|seo-checklist)?$/, hi = false;
  try { hi = localStorage.getItem('mk:lang') === 'hi'; } catch (_) {}
  function clean(e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || a.origin !== location.origin || a.hasAttribute('download')) return;
    var p = a.pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
    if (hi && TWINS.test(p)) p = '/hi' + p;
    if (p !== a.pathname) a.href = p + a.search + a.hash;
  }
  ['pointerover', 'touchstart', 'focusin', 'click'].forEach(function (t) { document.addEventListener(t, clean, { capture: true, passive: true }); });
})();

/* English / Hindi switch. Main pages have a real Hindi version under /hi/ (built by scripts/build_hi.py); on other pages the
   menu, footer and buttons change language and the article stays in English. The choice is remembered on this device. */
(function () {
  if (window.__mkLang) return; window.__mkLang = 1;
  var TWINS = ['/', '/studio', '/contact', '/start-a-project', '/free-audit', '/roas-calculator', '/free-templates', '/book', '/quote-estimator', '/hiring', '/seo-checklist'];
  var KEY = 'mk:lang', path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
  var onHi = /^\/hi(\/|$)/.test(path), en = onHi ? (path.replace(/^\/hi/, '') || '/') : path, twin = TWINS.indexOf(en) > -1;
  if (/^\/(admin|portal)/.test(path)) return;
  var get = function () { try { return localStorage.getItem(KEY); } catch (_) { return null; } }, set = function (v) { try { localStorage.setItem(KEY, v); } catch (_) {} };
  /* sending Hindi visitors from an English page to its Hindi version happens in themes.js, before the page is drawn */

  function go() { set(onHi || document.documentElement.lang === 'hi' ? 'en' : 'hi');
    if (onHi) location.href = en + location.search + location.hash; else if (twin) location.href = '/hi' + (en === '/' ? '/' : en); else if (get() === 'hi') apply(true); else location.reload(); }
  function place() {
    var hi = onHi || get() === 'hi';
    document.querySelectorAll('.mk-lang').forEach(function (b) { b.onclick = go; if (hi && !onHi) { b.textContent = 'English'; b.lang = 'en'; b.setAttribute('aria-label', 'Switch to English'); } });
  }

  var D = null, PAT = [[/^Pay up to (.+) per order$/, 'एक ऑर्डर पर $1 तक खर्च कर सकते हैं'], [/^([\d.-]+)% of the selling price$/, 'बिक्री कीमत का $1%'], [/^Profit: $/, 'मुनाफ़ा: '], [/^Loss: $/, 'घाटा: '], [/^Not possible$/, 'संभव नहीं']];
  function tr(t) { var k = t.replace(/\s+/g, ' ').trim(); if (k.length < 2 || !/[A-Za-z]{2}/.test(k)) return null; var h = D[k]; if (!h) for (var i = 0; i < PAT.length; i++) if (PAT[i][0].test(k)) { h = k.replace(PAT[i][0], PAT[i][1]); break; } return h ? (/^\s/.test(t) ? ' ' : '') + h + (/\s$/.test(t) ? ' ' : '') : null; }
  function walk(root) {
    if (root.nodeType === 3) { var h0 = root.parentNode && !/^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(root.parentNode.nodeName) && tr(root.data); if (h0) one(root, h0); return; }
    if (root.nodeType !== 1 || root.closest('[data-no-tr],.mk-lang')) return;
    var w = document.createTreeWalker(root, 4), n, list = []; while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) { if (/^(SCRIPT|STYLE|TEXTAREA|CODE)$/.test(n.parentNode.nodeName)) return; var h = tr(n.data); if (h) one(n, h); });
    [root].concat(Array.prototype.slice.call(root.querySelectorAll('[placeholder],[aria-label]'))).forEach(function (e) { ['placeholder', 'aria-label'].forEach(function (a) { var v = e.getAttribute && e.getAttribute(a), h = v && tr(v); if (h) e.setAttribute(a, h); }); });
  }
  function one(n, h) { if (n.parentNode.nodeName === 'OPTION' && !n.parentNode.hasAttribute('value')) n.parentNode.setAttribute('value', n.data.trim()); n.data = h; }
  function apply(note) {
    var roots = function () { return onHi ? [document.body] : Array.prototype.slice.call(document.querySelectorAll('body > header,.site-footer,.cta-band,#pageBot,.mk-sub')); };
    fetch('/i18n/hi.json').then(function (r) { return r.json(); }).then(function (d) {
      D = d; roots().forEach(walk); shown(); if (!onHi) document.querySelectorAll('.mk-lang').forEach(function (b) { b.textContent = 'English'; b.lang = 'en'; b.setAttribute('aria-label', 'Switch to English'); });
      new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') { if (onHi || inRoot(m.target)) walk(m.target); } else m.addedNodes.forEach(function (n) { if (onHi || inRoot(n)) walk(n); }); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
      if (note) { var t = document.createElement('div'); t.className = 'mk-langnote'; t.setAttribute('role', 'status'); t.textContent = 'मेन्यू हिन्दी में है। यह लेख अभी अंग्रेज़ी में है।'; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 4500); }
    }).catch(shown);
    function shown() { document.documentElement.classList.remove('mk-hi-wait'); }
    function inRoot(n) { var e = n.nodeType === 1 ? n : n.parentNode; return !!(e && e.closest && e.closest('body > header,.site-footer,.cta-band,#pageBot,.mk-sub')); }
  }
  place();
  function start() { if (onHi || get() === 'hi') apply(false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

/* 3D models placed in a page: <mk-m3 class="m3" data-m3="gear-train"><img></mk-m3>. The picture is always there. The live model takes over when a
   big one (data-m3-live) comes into view, or while the mouse is on the card of a small one. Phones without a good graphics chip keep the picture. */
(function () {
  'use strict';
  function go() {
    var all = [].slice.call(document.querySelectorAll('[data-m3]')); if (!all.length || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var me = document.querySelector('script[src*="nav-plus.js"]'), ROOT = me ? me.src.replace(/nav-plus\.js.*$/, '') : '/', wait = null;
    function lib() {
      if (window.MK3D) return Promise.resolve(window.MK3D); if (wait) return wait;
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = ROOT + '3d-lib.css?v=0'; document.head.appendChild(l);
      return (wait = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = ROOT + '3d-lib.js?v=0'; s.onload = function () { ok(window.MK3D); }; s.onerror = function () { wait = null; no(); }; document.head.appendChild(s); }));
    }
    function on(h) { if (h.mkOn) return; h.mkOn = 1; lib().then(function (M) { if (!h.mkOn || h.mkBox || !M.able()) return; var b = M.build(h.getAttribute('data-m3'), { fill: true, grab: h.hasAttribute('data-m3-live') && matchMedia('(hover:hover)').matches }); if (!b) return; h.mkBox = b; h.append(b); setTimeout(function () { if (h.mkBox === b) h.classList.add('live'); }, 60); }).catch(function () { h.mkOn = 0; }); }
    function off(h) { h.mkOn = 0; var b = h.mkBox; if (!b) return; h.mkBox = null; h.classList.remove('live'); if (b.mk3d) b.mk3d.stop(); b.remove(); }
    var big = all.filter(function (h) { return h.hasAttribute('data-m3-live'); }), small = all.filter(function (h) { return big.indexOf(h) < 0; });
    if (big.length && 'IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) on(x.target); else off(x.target); }); }, { rootMargin: '40px' }); big.forEach(function (h) { io.observe(h); }); }
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) small.forEach(function (h) { var c = h.closest('a,article') || h, t = 0; c.addEventListener('pointerenter', function () { clearTimeout(t); t = setTimeout(function () { on(h); }, 90); }); c.addEventListener('pointerleave', function () { clearTimeout(t); t = setTimeout(function () { off(h); }, 260); }); });
  }
  function idle() { if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 1500 }); else setTimeout(go, 600); }
  if (document.readyState === 'complete') idle(); else addEventListener('load', idle);
  /* Pages open faster: the browser fetches a page while the pointer is resting on its link. */
  if (window.HTMLScriptElement && HTMLScriptElement.supports && HTMLScriptElement.supports('speculationrules')) {
    var spec = document.createElement('script'); spec.type = 'speculationrules';
    spec.textContent = JSON.stringify({ prefetch: [{ source: 'document', eagerness: 'moderate', where: { and: [{ href_matches: '/*' }, { not: { href_matches: ['/admin*', '/portal*', '/games/*'] } }] } }] });
    document.head.appendChild(spec);
  }
})();
