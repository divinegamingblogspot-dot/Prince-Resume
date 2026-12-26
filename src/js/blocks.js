/* marketerr BLOCKS: draws pages made in Admin > Page maker (/page?p=name) and the shop (/shop).
   Everything is put in as text, never as HTML. Pages: site_settings "pages"; shop: site_settings "shop". */
(function () {
  'use strict';
  var cfg = window.MARKETERR_SUPABASE || {}, box = document.getElementById('mkBlocks'), WA = 'https://wa.me/918887831825?text='; if (!box) return;
  var kind = box.getAttribute('data-kind'), given = null, slug = (new URLSearchParams(location.search).get('p') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60), preview = /[?&]mkpreview=1/.test(location.search) && window.parent !== window;
  /* /<name> and /shop/<name> come from server/index.js with everything already inside the page */
  try { given = JSON.parse((document.getElementById('mk-data') || {}).textContent || 'null'); } catch (_) {} if (given) slug = given.slug;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function s(v, n) { return typeof v === 'string' ? v.trim().slice(0, n || 3000) : ''; }
  function url(v) { v = s(v, 600); return /^(https:\/\/|\/(?!\/)|mailto:|tel:|#)[^\s"'<>]*$/.test(v) ? v : ''; }
  function lines(v) { return s(v, 6000).split('\n').map(function (x) { return x.trim(); }).filter(Boolean).slice(0, 40); }
  function parts(v) { return v.split('|').map(function (x) { return x.trim(); }); }
  function btn(label, u, ghost) { var a = el('a', 'btn ' + (ghost ? 'ghost' : 'primary'), label + ' ↗'); a.href = u; if (/^https:/.test(u)) { a.target = '_blank'; a.rel = 'noopener'; } return a; }
  function para(host, v) { lines(v).forEach(function (l) { host.append(/^[-•]\s*/.test(l) ? el('p', 'bk-li', l.replace(/^[-•]\s*/, '')) : el('p', '', l)); }); return host; }
  function img(u, alt, cls) { var i = el('img', cls || ''); i.src = u; i.alt = s(alt, 200); i.loading = 'lazy'; i.decoding = 'async'; return i; }
  function sec(b, cls) { var x = el('section', 'inner-section bk ' + (cls || '')); if (/^(tint|dark|accent)$/.test(b.tone)) x.classList.add('bk-' + b.tone); if (b.mid) x.classList.add('bk-mid'); if (s(b.title)) x.append(el('h2', '', s(b.title, 160))); if (s(b.text) && !/^(text|side|faq|video)$/.test(b.t)) para(x, b.text); return x; }
  function go(x, b) { var u = url(b.url); if (s(b.btn) && u) { var r = el('div', 'hf-actions bk-go'); r.append(btn(s(b.btn, 40), u)); var u2 = url(b.url2); if (s(b.btn2) && u2) r.append(btn(s(b.btn2, 40), u2, true)); x.append(r); } return x; }
  var DRAW = {
    hero: function (b, i) { var x = el('section', 'landing-hero bk bk-hero' + (b.mid ? ' bk-mid' : '')), h = el(i ? 'h2' : 'h1', '', s(b.title, 160) || 'Your title'); if (/^(tint|dark|accent)$/.test(b.tone)) x.classList.add('bk-' + b.tone); if (s(b.small)) x.append(el('div', 'eyebrow', s(b.small, 60))); x.append(h); para(x, b.text); go(x, b); if (url(b.img)) x.append(img(url(b.img), b.alt, 'bk-pic')); return x; },
    text: function (b) { return go(para(sec(b), b.text), b); },
    side: function (b) { var x = el('section', 'inner-section bk bk-side' + (b.flip ? ' flip' : '')), d = el('div'); if (/^(tint|dark|accent)$/.test(b.tone)) x.classList.add('bk-' + b.tone); if (s(b.title)) d.append(el('h2', '', s(b.title, 160))); para(d, b.text); go(d, b); x.append(d); if (url(b.img)) x.append(img(url(b.img), b.alt, 'bk-pic')); return x; },
    cards: function (b) { var x = sec(b), g = el('div', 'inner-grid bk-grid'); lines(b.items).forEach(function (l) { var p = parts(l), u = url(p[2]), c = el('article', 'inner-card'); c.append(el('h3', '', p[0]), el('p', '', p[1] || '')); if (u) { var a = el('a', '', (p[3] || 'Learn more') + ' ↗'); a.href = u; c.append(a); } g.append(c); }); x.append(g); return go(x, b); },
    prices: function (b) { var x = sec(b), g = el('div', 'inner-grid bk-grid bk-price-grid'); lines(b.items).forEach(function (l) { var p = parts(l), c = el('article', 'inner-card bk-price'); c.append(el('h3', '', p[0]), el('strong', 'bk-cost', p[1] || '')); (p[2] || '').split(';').forEach(function (f) { if (f.trim()) c.append(el('p', 'bk-li', f.trim())); }); var u = url(p[3]) || '/start-a-project'; c.append(btn(p[4] || 'Choose', u)); g.append(c); }); x.append(g); return x; },
    numbers: function (b) { var x = sec(b), g = el('div', 'bk-nums'); lines(b.items).forEach(function (l) { var p = parts(l), c = el('div'); c.append(el('strong', '', p[0]), el('span', '', p[1] || '')); g.append(c); }); x.append(g); return x; },
    steps: function (b) { var x = sec(b), o = el('ol', 'bk-steps'); lines(b.items).forEach(function (l) { var p = parts(l), c = el('li'); c.append(el('h3', '', p[0]), el('p', '', p[1] || '')); o.append(c); }); x.append(o); return go(x, b); },
    faq: function (b) { var x = sec(b), g = el('div', 'faq-list'); lines(b.items).forEach(function (l) { var p = parts(l), d = el('details'); d.append(el('summary', '', p[0]), el('p', '', p[1] || '')); g.append(d); }); x.append(g); return x; },
    image: function (b) { var x = sec(b); if (url(b.img)) { var f = el('figure', 'bk-fig'); f.append(img(url(b.img), b.alt, 'bk-pic')); if (s(b.cap)) f.append(el('figcaption', '', s(b.cap, 200))); x.append(f); } return x; },
    gallery: function (b) { var x = sec(b), g = el('div', 'bk-gal'); lines(b.items).forEach(function (l) { var p = parts(l); if (url(p[0])) g.append(img(url(p[0]), p[1] || '')); }); x.append(g); return x; },
    video: function (b) { var x = sec(b), w = el('div', 'hero-feature hb bk-show'); x.append(w); show(w, { type: 'video', h: 520, set: { video: { url: s(b.url, 400), auto: false } } }); return x; },
    show: function (b) { var x = sec(b), w = el('div', 'hero-feature hb bk-show'); x.append(w); var set = {}; set[b.what] = { id: b.model, text: b.word, words: lines(b.words), outfit: b.outfit }; show(w, { type: /^[a-z0-9]{2,12}$/.test(b.what || '') ? b.what : 'model', h: 480, set: set }); return x; },
    call: function (b) { var x = sec(b, 'bk-call'); go(x, b); return x; },
    products: function (b, i, data) { var x = sec(b); x.append(shelf(data.shop || { items: [] })); return x; }
  };
  function show(w, c) { var h = document.documentElement; if (!h.hasAttribute('data-mk-box')) h.setAttribute('data-mk-box', 'page'); window.MKLook && MKLook.need('home-box.js?v=0', 'MKHomeBox').then(function (B) { B.one(w, c); }).catch(function () {}); }
  /* the same rule as in server/index.js, so that every product has one fixed address */
  function slugify(t) { return String(t || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50); }
  function wares(shop) { var used = {}; return (Array.isArray(shop.items) ? shop.items : []).filter(function (p) { return p && !p.off && s(p.name); }).map(function (p) { var k = s(p.slug, 60) || slugify(p.name) || 'item'; while (used[k]) k += '-2'; used[k] = 1; return Object.assign({}, p, { slug: k }); }); }
  function buy(p) { var u = url(p.link); return u ? btn(s(p.btn, 24) || 'Buy', u) : btn('Ask to buy', WA + encodeURIComponent('Hi marketerr, I want to buy "' + s(p.name, 90) + '".')); }
  function shelf(shop, but) {
    var g = el('div', 'inner-grid bk-shop bk-price-grid'), list = wares(shop).filter(function (p) { return p.slug !== but; });
    list.forEach(function (p) { var c = el('article', 'inner-card bk-item'), to = '/shop/' + p.slug, a = el('a', '', s(p.name, 90)), h = el('h3'), few = lines(p.text); a.href = to; h.append(a); if (url(p.img)) { var pic = el('a', 'bk-shot'); pic.href = to; pic.tabIndex = -1; pic.setAttribute('aria-hidden', 'true'); pic.append(img(url(p.img), '', 'bk-pic')); c.append(pic); } if (s(p.tag)) c.append(el('span', 'bk-tag', s(p.tag, 24))); c.append(h); para(c, few.slice(0, 3).join('\n')); var r = el('div', 'bk-buy'); r.append(el('strong', 'bk-cost', s(p.price, 30)), buy(p)); c.append(r); g.append(c); });
    if (!list.length) return el('p', 'bk-empty', 'Nothing is for sale yet. Come back soon.'); return g;
  }
  /* one product on its own page: /shop/<name> */
  function product(shop) {
    var p = wares(shop).filter(function (x) { return x.slug === slug; })[0]; if (!p) return page(null); var x = el('section', 'landing-hero bk bk-one' + (url(p.img) ? '' : ' bk-nopic')), d = el('div'), r = el('div', 'hf-actions bk-go'), sh = btn('Send to a friend', WA.replace(/\/\d+/, '/') + encodeURIComponent(s(p.name, 90) + ': ' + location.origin + '/shop/' + p.slug), true);
    if (url(p.img)) { var f = el('div', 'bk-one-pic'), im = img(url(p.img), p.name, 'bk-pic'); im.loading = 'eager'; f.append(im); x.append(f); } if (s(p.tag)) d.append(el('span', 'bk-tag', s(p.tag, 24))); d.append(el('h1', '', s(p.name, 90)), el('strong', 'bk-cost', s(p.price, 30))); para(d, p.text); r.append(buy(p), sh); d.append(r); if (s(shop.note)) d.append(para(el('div', 'bk-note'), shop.note)); x.append(d); var out = [x];
    if (wares(shop).length > 1) { var m = el('section', 'inner-section bk'); m.append(el('h2', '', 'More from the shop'), shelf(shop, p.slug)); out.push(m); } fill(out);
  }
  /* the parts stand straight in <main>, like on every other page, so all templates fit them */
  function fill(list) { document.querySelectorAll('main>.bk').forEach(function (x) { x.remove(); }); box.replaceChildren(); box.hidden = true; var at = box; list.forEach(function (x) { at.after(x); at = x; }); }
  function meta(n, v) { var m = document.querySelector('meta[name="' + n + '"]'); if (!m) { m = el('meta'); m.name = n; document.head.append(m); } m.content = v; }
  function page(p, data) {
    if (!p) { meta('robots', 'noindex'); fill([DRAW.hero({ title: 'This page is not here', text: 'It may have been moved or switched off.', btn: 'Go to Home', url: '/' }, 0)]); return; }
    document.title = (s(p.title, 70) || 'Page') + ' | marketerr'; if (s(p.desc)) meta('description', s(p.desc, 170)); var c = document.querySelector('link[rel=canonical]'); if (!c) { c = el('link'); c.rel = 'canonical'; document.head.append(c); } c.href = location.origin + '/' + p.slug; if (!preview && /^\/page/.test(location.pathname)) history.replaceState(null, '', '/' + p.slug); var cr = document.querySelector('.mk-crumbs [aria-current]'); if (cr) cr.textContent = s(p.title, 60);
    var out = []; (Array.isArray(p.blocks) ? p.blocks : []).slice(0, 40).forEach(function (b, i) { if (b && Object.prototype.hasOwnProperty.call(DRAW, b.t) && !b.off) { var x = DRAW[b.t](b, i, data || {}); x.dataset.block = i; out.push(x); } }); fill(out);
  }
  function store(shop) { var x = DRAW.hero({ title: s(shop.title, 120) || 'Ready-made tools and templates', text: s(shop.text, 600) || 'Small things that save you hours. After you pay, you get the file from the payment page or by message.' }, 0), y = el('section', 'inner-section bk'); y.append(shelf(shop)); if (s(shop.note)) y.append(para(el('div', 'bk-note'), shop.note)); fill([x, y]); if (!(shop.items || []).some(function (p) { return p && !p.off; })) meta('robots', 'noindex'); }
  if (preview) { addEventListener('message', function (e) { if (e.origin !== location.origin || e.source !== window.parent || !e.data) return; if (e.data.type === 'mk-page') { page(e.data.page, e.data.data); if (e.data.at != null) { var b = document.querySelector('[data-block="' + e.data.at + '"]'); if (b) b.scrollIntoView({ block: 'center' }); } } if (e.data.type === 'mk-shop') store(e.data.shop || {}); }); window.parent.postMessage({ type: 'mk-blocks-ready' }, location.origin); return; }
  if (given) { if (kind === 'product') product(given.shop || {}); else page(given.page, given); return; }
  function get(k) { return fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=key,value&key=in.(' + k + ')', { headers: { apikey: cfg.anonKey, Accept: 'application/json' } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (a) { var o = {}; a.forEach(function (x) { o[x.key] = x.value; }); return o; }); }
  get(kind === 'shop' ? 'shop' : 'pages,shop').then(function (o) { if (kind === 'shop') return store(o.shop || {}); page(((o.pages || {}).list || []).filter(function (p) { return p && p.slug === slug; })[0], o); }).catch(function () { fill([DRAW.hero({ title: 'This page could not be loaded', text: 'Check your connection and try again.', btn: 'Go to Home', url: '/' }, 0)]); });
})();
