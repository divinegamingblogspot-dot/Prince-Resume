/* marketerr navigation upgrade: grouped menu, better mobile menu, "Find a page" search,
   breadcrumbs, "On this page" jump list, reading progress and back-to-top.
   Additive: it reshapes the existing header (.inner-top > .inner-nav) after the page's own scripts have set it up. */
(function () {
  'use strict';
  if (window.__mkNavPlus) return; window.__mkNavPlus = true;

  var scriptEl = document.currentScript;
  var BASE = new URL('.', scriptEl && scriptEl.src ? scriptEl.src : location.href).href;
  var url = function (p) { return new URL(p, BASE).href; };
  var norm = function (p) { return p.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/+$/, '') || '/'; };
  var here = norm(location.pathname);
  var isHome = here === '/' || here === '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var isHere = function (p) { return norm(new URL(p, BASE).pathname) === here; };

  /* ---------- menu structure ---------- */
  var GROUPS = [
    { id: 'services', label: 'Services', items: [
      ['studio.html', 'Studio overview', 'Websites, SEO, e-commerce and automation'],
      ['landing-pages/ecommerce-seo.html', 'E-commerce SEO', 'Category and product pages'],
      ['landing-pages/meta-ads-ecommerce.html', 'Paid ads', 'Meta and Google Ads'],
      ['landing-pages/automation.html', 'Automation', 'Google Sheets and Apps Script'],
      ['free-audit.html', 'Free website audit', 'A short written review'],
      ['roas-calculator.html', 'ROAS calculator', 'Break-even and profit per order'],
      ['free-templates.html', 'Free Google Sheets', 'Stock, orders and ad profit'],
      ['marketing-playbook.html', 'Ad playbook', 'Method, metrics and glossary'],
      ['hire/', 'All services', 'Everything in one list']
    ] },
    { id: 'work', label: 'Work', items: [
      ['work.html', 'Projects and case studies', 'What has been built'],
      ['experience.html', 'Career', 'Roles and timeline'],
      ['resume.html', 'Resume and skills', 'Read or download'],
      ['3d-elements.html', '3D lab', 'Interactive 3D models']
    ] },
    { id: 'about', label: 'About', items: [
      ['about.html', 'About', 'Who is behind marketerr'],
      ['blog.html', 'Blog', 'Articles and guides'],
      ['nova.html', 'Ask Nova', 'The portfolio assistant'],
      ['helix.html', 'Helix', 'Interactive 3D DNA']
    ] }
  ];
  var TOP_LEFT = [['index.html', 'Home']];
  var TOP_RIGHT = [['play.html', 'Games'], ['contact.html', 'Contact']];

  var header = $('body > header') || $('header.inner-top');
  var nav = header && $('nav', header);
  if (!header || !nav) return;
  var menuBtn = $('.inner-menu', header);

  /* ---------- styles ---------- */
  var css = '' +
    '.mk-nav{--mk-bg:var(--theme-surface,#fff);--mk-tx:var(--theme-text,#17130f);--mk-mu:var(--theme-muted,#6b645b);--mk-ln:var(--theme-line,#e4dccf);--mk-ac:var(--theme-accent,#9b4a22)}' +
    'header.inner-top{overflow:visible!important}' +
    'header.inner-top nav.mk-nav{display:flex!important;align-items:center;gap:2px;min-width:0!important;overflow:visible!important}' +
    'header.inner-top nav.mk-nav>a,header.inner-top nav.mk-nav .mk-gbtn{font-size:14.5px!important;font-weight:500!important;display:inline-flex!important;align-items:center;gap:6px;min-height:40px;padding:0 12px!important;border:0;border-radius:10px;background:none;color:var(--mk-link,inherit);font-weight:600;font-size:14px;line-height:1;font-family:inherit;letter-spacing:0;text-transform:none;cursor:pointer;white-space:nowrap;text-decoration:none}' +
    'header.inner-top nav.mk-nav>a:hover,header.inner-top nav.mk-nav .mk-gbtn:hover,header.inner-top nav.mk-nav .mk-group.open>.mk-gbtn{background:rgba(127,127,127,.12)}' +
    'header.inner-top nav.mk-nav [aria-current=page],header.inner-top nav.mk-nav .mk-gbtn.active{color:var(--mk-ac,#9b4a22)!important;box-shadow:inset 0 -2px 0 var(--mk-ac,#9b4a22);border-radius:10px 10px 0 0}' +
    'header.inner-top nav.mk-nav .mk-gbtn i{width:7px;height:7px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translate(-2px,-2px);transition:transform .15s}' +
    'header.inner-top nav.mk-nav .mk-group.open>.mk-gbtn i{transform:rotate(225deg) translate(-2px,-2px)}' +
    '.mk-group{position:relative}' +
    '.mk-panel{display:none;position:absolute;top:calc(100% + 8px);left:0;min-width:270px;padding:8px;background:var(--mk-bg);color:var(--mk-tx);border:1px solid var(--mk-ln);border-radius:16px;box-shadow:0 22px 60px rgba(20,14,8,.18);z-index:200}' +
    '.mk-panel.wide{display:none;grid-template-columns:1fr 1fr;min-width:600px;gap:2px 8px}' +
    '.mk-group.open>.mk-panel{display:grid}.mk-group.open>.mk-panel:not(.wide){display:block}' +
    'header.inner-top nav.mk-nav .mk-panel a{display:block!important;padding:10px 12px!important;border-radius:10px;color:var(--mk-tx)!important;text-decoration:none;font-weight:600;font-size:14px;line-height:1.25;white-space:normal;min-height:0;box-shadow:none}' +
    'header.inner-top nav.mk-nav .mk-panel a .mk-d{display:block;margin-top:3px;font-weight:400;font-size:12px;line-height:1.35;font-family:inherit;color:var(--mk-mu)}' +
    'header.inner-top nav.mk-nav .mk-panel a:hover,header.inner-top nav.mk-nav .mk-panel a:focus-visible{background:rgba(127,127,127,.12)}' +
    'header.inner-top nav.mk-nav .mk-panel a[aria-current=page]{color:var(--mk-ac)!important;background:rgba(127,127,127,.09)}' +
    '.mk-find{display:inline-flex!important;align-items:center;gap:8px;min-height:40px;padding:0 12px;margin-left:6px;border:1px solid var(--mk-ln);border-radius:999px;background:none;color:var(--mk-mu);font-weight:500;font-size:13px;line-height:1;font-family:inherit;cursor:pointer}' +
    '.mk-find:hover{color:var(--mk-tx);border-color:var(--mk-ac)}' +
    '.mk-find svg{width:15px;height:15px}.mk-find kbd{font-weight:600;font-size:11px;line-height:1;font-family:inherit;padding:3px 6px;border:1px solid var(--mk-ln);border-radius:6px}' +
    'header.inner-top nav.mk-nav .nav-cta{margin-left:6px}' +
    'header.inner-top:has(nav.mk-nav.open){z-index:3000!important}.mk-mhead,.mk-mfoot{display:none}' +
    '@media(max-width:900px){' +
    '.inner-menu{display:block!important}' +
    'header.inner-top nav.mk-nav{display:none!important}' +
    'header.inner-top nav.mk-nav.open{display:flex!important;flex-direction:column;align-items:stretch;gap:0;position:absolute!important;left:0!important;right:0!important;top:100%!important;bottom:auto!important;width:auto!important;max-width:none!important;height:calc(100vh - var(--mk-hh,64px))!important;height:calc(100dvh - var(--mk-hh,64px))!important;max-height:none!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;transform:none!important;padding:14px 5vw 90px;overflow-y:auto!important;background:var(--mk-bg);color:var(--mk-tx);z-index:120;-webkit-overflow-scrolling:touch}' +
    '.mk-mhead{display:block;margin-bottom:8px}' +
    '.mk-mhead .mk-find{display:flex!important;width:100%;min-height:48px;margin:0;font-size:15px}.mk-mhead .mk-find kbd{display:none}' +
    'header.inner-top nav.mk-nav.open>a,header.inner-top nav.mk-nav.open .mk-gbtn{width:100%;min-height:52px;padding:0 4px!important;border-radius:0;border-bottom:1px solid var(--mk-ln);font-size:17px;justify-content:space-between;box-shadow:none!important}' +
    'header.inner-top nav.mk-nav.open .mk-group{display:block}' +
    '.mk-panel,.mk-panel.wide{position:static;display:none;min-width:0;padding:4px 0 10px;border:0;border-radius:0;box-shadow:none;background:none}' +
    '.mk-group.open>.mk-panel,.mk-group.open>.mk-panel.wide{display:block}' +
    'header.inner-top nav.mk-nav.open .mk-panel a{padding:12px 8px!important;min-height:48px;font-size:15px}' +
    '.mk-find.desk{display:none!important}' +
    'header.inner-top nav.mk-nav.open .nav-cta{margin:16px 0 0;justify-content:center;min-height:52px;font-size:16px;order:99}' +
    '.mk-mfoot{display:block;order:100;margin-top:12px;font-size:13px;color:var(--mk-mu);text-align:center}' +
    '}' +
    /* sub bar */
    '.mk-subwrap{display:block}.mk-sub{position:fixed;left:0;right:0;top:var(--mk-hh,64px);z-index:40;box-sizing:border-box;transition:transform .2s ease,opacity .2s ease;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 5vw;min-height:44px;background:var(--theme-bg,#faf7f2);border-bottom:1px solid var(--theme-line,#e4dccf);color:var(--theme-text,#17130f);font-weight:500;font-size:13px;line-height:1.2;font-family:inherit}' +
    '.mk-sub ol{display:flex;align-items:center;gap:8px;margin:0;padding:0;list-style:none;min-width:0;color:var(--theme-muted,#6b645b)}' +
    '.mk-sub ol li{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mk-sub ol li+li:before{content:"\\203A";margin-right:8px;opacity:.6}' +
    '.mk-sub.late{transform:translateY(-12px);opacity:0;pointer-events:none}.mk-sub a{color:inherit;text-decoration:none}.mk-sub a:hover{color:var(--theme-accent,#9b4a22);text-decoration:underline}' +
    '.mk-sub ol li{flex:0 0 auto}.mk-sub ol{flex:1 1 auto}.mk-sub ol li:last-child{flex:1 1 auto;color:var(--theme-text,#17130f);font-weight:600;min-width:0}' +
    '.mk-here{color:var(--theme-muted,#6b645b);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}' +
    '.mk-jump{position:relative;flex:0 0 auto}' +
    '.mk-jump>button{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 12px;border:1px solid var(--theme-line,#e4dccf);border-radius:999px;background:var(--theme-surface,#fff);color:inherit;font-weight:600;font-size:13px;line-height:1;font-family:inherit;cursor:pointer}' +
    '.mk-jump>button:hover{border-color:var(--theme-accent,#9b4a22)}' +
    '.mk-jump .mk-jl{display:none;position:absolute;right:0;top:calc(100% + 8px);width:min(340px,86vw);max-height:62vh;overflow:auto;margin:0;padding:8px;list-style:none;background:var(--theme-surface,#fff);border:1px solid var(--theme-line,#e4dccf);border-radius:14px;box-shadow:0 20px 50px rgba(20,14,8,.18)}' +
    '.mk-jump.open .mk-jl{display:block}' +
    '.mk-jl a{display:block;padding:10px 12px;border-radius:9px;font-size:14px}.mk-jl a:hover,.mk-jl a.on{background:rgba(127,127,127,.12);text-decoration:none}.mk-jl a.on{color:var(--theme-accent,#9b4a22);font-weight:700}' +
    '.mk-bar{position:absolute;left:0;bottom:-1px;height:2px;width:0;background:var(--theme-accent,#9b4a22);transition:width .1s linear}' +
    '@media(max-width:700px){.mk-sub{padding:0 4vw;min-height:42px}.mk-sub ol li:not(:last-child):not(:nth-last-child(2)){display:none}.mk-sub ol li:nth-last-child(2):before{display:none}}' +
    /* back to top */
    '.mk-top{position:fixed;right:18px;bottom:168px;z-index:70;width:44px;height:44px;border-radius:50%;border:1px solid var(--theme-line,#e4dccf);background:var(--theme-surface,#fff);color:var(--theme-text,#17130f);box-shadow:0 8px 24px rgba(20,14,8,.16);cursor:pointer;opacity:0;pointer-events:none;transform:translateY(8px);transition:opacity .2s,transform .2s}' +
    '.mk-top.show{opacity:1;pointer-events:auto;transform:none}.mk-top svg{width:18px;height:18px}' +
    '@media(max-width:700px){.mk-top{bottom:230px;right:12px}}' +
    /* palette */
    '.mk-pal{position:fixed;inset:0;z-index:1000;display:none;align-items:flex-start;justify-content:center;padding:10vh 16px 16px;background:rgba(15,10,6,.5);backdrop-filter:blur(3px)}' +
    '.mk-pal.open{display:flex}' +
    '.mk-pbox{width:min(640px,100%);max-height:78vh;display:flex;flex-direction:column;background:var(--theme-surface,#fff);color:var(--theme-text,#17130f);border:1px solid var(--theme-line,#e4dccf);border-radius:18px;box-shadow:0 30px 80px rgba(0,0,0,.35);overflow:hidden}' +
    '.mk-pbox input{width:100%;box-sizing:border-box;padding:18px 20px;border:0;border-bottom:1px solid var(--theme-line,#e4dccf);background:none;color:inherit;font-weight:500;font-size:17px;line-height:1.2;font-family:inherit;outline:none}' +
    '.mk-plist{margin:0;padding:8px;list-style:none;overflow:auto}' +
    '.mk-plist li a{display:block;padding:11px 12px;border-radius:10px;color:inherit;text-decoration:none}' +
    '.mk-plist li a b{display:block;font-size:15px;font-weight:600}.mk-plist li a span{display:block;margin-top:2px;font-size:12.5px;color:var(--theme-muted,#6b645b)}' +
    '.mk-plist li a em{float:right;margin-left:10px;font-weight:600;font-size:11px;line-height:1;font-family:inherit;font-style:normal;letter-spacing:.08em;text-transform:uppercase;color:var(--theme-muted,#6b645b)}' +
    '.mk-plist li.on a,.mk-plist li a:hover{background:rgba(127,127,127,.14)}' +
    '.mk-pnone{padding:22px;text-align:center;color:var(--theme-muted,#6b645b)}' +
    '.mk-phint{padding:10px 16px;border-top:1px solid var(--theme-line,#e4dccf);font-size:12px;color:var(--theme-muted,#6b645b)}' +
    /* clearer edges for the header, cards and section headings */
    'header.inner-top{background:var(--theme-surface,#fff)!important;border-bottom:1px solid var(--theme-line,#e4dccf)!important;box-shadow:0 4px 18px rgba(20,14,8,.07)}' +
    'main .inner-card,main .studio-card,main .tidy-card,main .pb-card{border:1px solid var(--theme-line,#ddd3c2)!important;border-radius:18px!important;box-shadow:0 8px 24px rgba(20,14,8,.07)!important}' +
    'main .inner-label{display:inline-block;padding:5px 12px;border:1px solid var(--theme-line,#ddd3c2);border-radius:999px;background:var(--theme-surface,#fff)}' +
    '@media(prefers-reduced-motion:reduce){.mk-top,.mk-bar{transition:none}}';
  var st = document.createElement('style'); st.id = 'mk-nav-css'; st.textContent = css; document.head.appendChild(st);

  /* ---------- rebuild the nav ---------- */
  var ctaHref = (function () { var c = $('.nav-cta', nav); return c ? c.getAttribute('href') : url('start-a-project.html'); })();
  var searchSvg = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5"/><path d="M13 13l4 4"/></svg>';
  var linkHTML = function (p, l) { return '<a href="' + url(p) + '"' + (isHere(p) ? ' aria-current="page"' : '') + '>' + l + '</a>'; };
  var html = '<div class="mk-mhead"><button type="button" class="mk-find" data-find>' + searchSvg + 'Search all pages</button></div>';
  html += TOP_LEFT.map(function (x) { return linkHTML(x[0], x[1]); }).join('');
  GROUPS.forEach(function (g) {
    var active = g.items.some(function (i) { return isHere(i[0]); });
    html += '<div class="mk-group" data-g="' + g.id + '"><button type="button" class="mk-gbtn' + (active ? ' active' : '') + '" aria-expanded="false" aria-haspopup="true">' + g.label + '<i aria-hidden="true"></i></button><div class="mk-panel' + (g.wide ? ' wide' : '') + '">' +
      g.items.map(function (i) { return '<a href="' + url(i[0]) + '"' + (isHere(i[0]) ? ' aria-current="page"' : '') + '>' + esc(i[1]) + '<span class="mk-d">' + esc(i[2]) + '</span></a>'; }).join('') + '</div></div>';
  });
  html += TOP_RIGHT.map(function (x) { return linkHTML(x[0], x[1]); }).join('');
  html += '<button type="button" class="mk-find desk" data-find aria-label="Search all pages (press /)">' + searchSvg + '<kbd>/</kbd></button>';
  html += '<a class="nav-cta" href="' + esc(ctaHref) + '">Start a project</a>';
  nav.innerHTML = html; nav.classList.add('mk-nav');

  /* buttons do not inherit the link colour in every theme, so copy it from a real link and refresh on theme change */
  var syncColor = function () { var a = $('a:not(.nav-cta)', nav); if (a) nav.style.setProperty('--mk-link', getComputedStyle(a).color); };
  /* many attributes change together while a page starts; one reading after the last change is enough */
  var colorT = 0, colorSoon = function () { clearTimeout(colorT); colorT = setTimeout(syncColor, 60); };
  requestAnimationFrame(syncColor); new MutationObserver(colorSoon).observe(document.documentElement, { attributes: true }); if (document.body) new MutationObserver(colorSoon).observe(document.body, { attributes: true });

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
    var fixedHdr = function () { return getComputedStyle(header).position === 'fixed'; };
    var fit = function () { wrap.style.height = fixedHdr() ? '0' : sub.offsetHeight + 'px'; sub.classList.toggle('late', fixedHdr() && scrollY < innerHeight * 0.6); };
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
    var bar = $('.mk-bar', sub), ticking = false;
    function onScroll() {
      ticking = false;
      var max = document.documentElement.scrollHeight - innerHeight; bar.style.width = max > 0 ? Math.min(100, scrollY / max * 100) + '%' : '0';
      if (!links.length) return;
      var cur = null, line = header.offsetHeight + sub.offsetHeight + 40;
      heads.forEach(function (h) { if (h.getBoundingClientRect().top <= line) cur = h; });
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

/* Fetch a page as soon as a link is pointed at or touched, so the click feels instant. */
(function () {
  if (window.__mkWarm) return; window.__mkWarm = 1;
  var c = navigator.connection; if (c && (c.saveData || /2g/.test(c.effectiveType || ''))) return;
  var done = {}, n = 0;
  function warm(e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]'); if (!a || n > 12 || a.hasAttribute('download')) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (u.origin !== location.origin || u.search || u.pathname === location.pathname || done[u.pathname] || /^\/(admin|portal)|\.(apk|pdf|zip|glb)$/i.test(u.pathname)) return;
    done[u.pathname] = 1; n++;
    var l = document.createElement('link'); l.rel = 'prefetch'; l.href = u.pathname; document.head.appendChild(l);
  }
  document.addEventListener('pointerover', warm, { passive: true });
  document.addEventListener('touchstart', warm, { passive: true });
})();

/* English / Hindi switch. Main pages have a real Hindi version under /hi/ (built by scripts/build_hi.py); on other pages the
   menu, footer and buttons change language and the article stays in English. The choice is remembered on this device. */
(function () {
  if (window.__mkLang) return; window.__mkLang = 1;
  var TWINS = ['/', '/studio', '/contact', '/start-a-project', '/free-audit', '/roas-calculator', '/free-templates'];
  var KEY = 'mk:lang', path = location.pathname.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
  var onHi = /^\/hi(\/|$)/.test(path), en = onHi ? (path.replace(/^\/hi/, '') || '/') : path, twin = TWINS.indexOf(en) > -1;
  if (/^\/(admin|portal)/.test(path)) return;
  var get = function () { try { return localStorage.getItem(KEY); } catch (_) { return null; } }, set = function (v) { try { localStorage.setItem(KEY, v); } catch (_) {} };
  if (!onHi && twin && get() === 'hi') { location.replace('/hi' + (en === '/' ? '/' : en) + location.search + location.hash); return; }
  var css = document.createElement('style');
  css.textContent = '.mk-lang{display:inline-flex!important;align-items:center;justify-content:center;min-width:44px;min-height:40px;padding:0 12px;margin-left:6px;border:1px solid var(--theme-line,#e4dccf);border-radius:999px;background:none;color:var(--theme-text,#17130f);font:600 13.5px/1 Inter,"Noto Sans Devanagari","Nirmala UI",system-ui,sans-serif;cursor:pointer;white-space:nowrap}.mk-lang:hover{border-color:var(--theme-accent,#9b4a22)}' +
    '@media(max-width:900px){.mk-lang.desk{display:none!important}.mk-mhead .mk-lang{width:100%;min-height:48px;margin:10px 0 0;font-size:15px}}@media(min-width:901px){.mk-mhead .mk-lang{display:none!important}}' +
    '.mk-langnote{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:4000;max-width:min(420px,90vw);padding:12px 18px;border-radius:14px;background:#17130f;color:#fff;font:500 14px/1.5 Inter,"Noto Sans Devanagari",system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.3)}' +
    'html[lang=hi] body,html[lang=hi] body :is(h1,h2,h3,h4,p,a,button,li,span,b,strong,em,small,label,legend,summary,input,textarea,select,th,td,dt,dd,figcaption){letter-spacing:0!important}' +
    'html[lang=hi] body{font-family:Inter,"Noto Sans Devanagari","Nirmala UI","Kohinoor Devanagari",Mangal,sans-serif}html[lang=hi] main :is(h1,h2){line-height:1.25!important;font-family:Fraunces,"Noto Serif Devanagari","Noto Sans Devanagari","Nirmala UI","Kohinoor Devanagari",serif!important}html[lang=hi] main h1{font-size:clamp(32px,5vw,58px)!important}';
  document.head.appendChild(css);

  function go() { set(onHi || document.documentElement.lang === 'hi' ? 'en' : 'hi');
    if (onHi) location.href = en + location.search + location.hash; else if (twin) location.href = '/hi' + (en === '/' ? '/' : en); else if (get() === 'hi') apply(true); else location.reload(); }
  function button(cls) { var hi = onHi || get() === 'hi', b = document.createElement('button'); b.type = 'button'; b.className = 'mk-lang ' + cls; b.textContent = hi ? 'English' : 'हिन्दी'; b.lang = hi ? 'en' : 'hi'; b.setAttribute('aria-label', hi ? 'Switch to English' : 'हिन्दी में देखें (view in Hindi)'); b.onclick = go; return b; }
  function place() {
    var nav = document.querySelector('nav.mk-nav'); if (!nav || nav.querySelector('.mk-lang')) return;
    var cta = nav.querySelector('.nav-cta'), head = nav.querySelector('.mk-mhead'); nav.insertBefore(button('desk'), cta && cta.parentNode === nav ? cta : null); if (head) head.appendChild(button('mob'));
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
      D = d; roots().forEach(walk); if (!onHi) document.querySelectorAll('.mk-lang').forEach(function (b) { b.textContent = 'English'; b.lang = 'en'; b.setAttribute('aria-label', 'Switch to English'); });
      new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.type === 'characterData') { if (onHi || inRoot(m.target)) walk(m.target); } else m.addedNodes.forEach(function (n) { if (onHi || inRoot(n)) walk(n); }); }); }).observe(document.body, { childList: true, subtree: true, characterData: true });
      if (note) { var t = document.createElement('div'); t.className = 'mk-langnote'; t.setAttribute('role', 'status'); t.textContent = 'मेन्यू हिन्दी में है। यह लेख अभी अंग्रेज़ी में है।'; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 4500); }
    }).catch(function () {});
    function inRoot(n) { var e = n.nodeType === 1 ? n : n.parentNode; return !!(e && e.closest && e.closest('body > header,.site-footer,.cta-band,#pageBot,.mk-sub')); }
  }
  function start() { place(); if (onHi || get() === 'hi') apply(false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  setTimeout(place, 600);
})();
