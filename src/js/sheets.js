/* Prices on the sheet pages. The owner changes them in Admin > Sheet prices (site_settings key "sheet_prices"):
   { p: { address: price }, off: [address], own: [{ n: name, p: price, t: text, g: group }], note }. Without it the prices written in the page stay. */
(function () {
  'use strict';
  var cfg = window.MARKETERR_SUPABASE || {}, $ = function (s) { return document.querySelector(s); }, all = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var inr = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); }, num = function (e) { return Number(String(e.textContent).replace(/[^\d]/g, '')) || 0; }, P = {};
  all('[data-price]').forEach(function (e) { P[e.dataset.price] = num(e); });
  function el(t, c, x) { var n = document.createElement(t); if (c) n.className = c; if (x != null) n.textContent = x; return n; }
  function paint(v) {
    var p = v.p || {}, off = Array.isArray(v.off) ? v.off : [];
    Object.keys(p).forEach(function (k) { if (p[k] >= 0 && p[k] !== '') P[k] = Number(p[k]); });
    all('[data-price]').forEach(function (e) { if (e.dataset.price in p) e.textContent = inr(P[e.dataset.price]); });
    all('.sh-list li').forEach(function (l) { l.toggleAttribute('data-off', off.indexOf(l.dataset.slug) > -1); if (l.hasAttribute('data-off')) l.hidden = true; });
    all('[data-sum]').forEach(function (e) { var k = e.dataset.sum.split(','); if (k.every(function (x) { return P[x] != null; })) e.textContent = inr(k.reduce(function (a, x) { return a + P[x]; }, 0)); });
    var own = $('#shOwn'); if (own && Array.isArray(v.own) && v.own.length) { own.replaceChildren.apply(own, v.own.filter(function (o) { return o && o.n; }).slice(0, 60).map(function (o, i) { var l = el('li'), c = el('input'), id = 'own' + i; l.dataset.slug = id; l.dataset.g = 'own'; c.type = 'checkbox'; c.setAttribute('aria-label', 'Choose ' + o.n); P[id] = Number(o.p) || 0; var s = el('strong'), q = el('span', '', inr(P[id])); q.dataset.price = id; s.append(q); l.append(c, el('b', '', o.n), s, el('small', '', o.t || '')); return l; })); own.parentNode.hidden = false; }
    if (v.note && $('#shNote')) $('#shNote').textContent = String(v.note).slice(0, 300); find(); sum();
  }
  /* search and groups */
  var q = $('#shQ'), group = '';
  function find() { if (!q) return; var t = q.value.trim().toLowerCase(), hit = 0; all('#list [data-group]').forEach(function (d) { var n = 0; all('li', d).forEach(function (l) { var ok = !l.hasAttribute('data-off') && (!group || d.dataset.group === group) && (!t || (l.textContent + ' ' + d.dataset.group).toLowerCase().indexOf(t) > -1); l.hidden = !ok; if (ok) n++; }); d.hidden = !n; hit += n; }); $('#shNone').hidden = hit > 0; }
  if (q) { q.addEventListener('input', find); all('[data-f]').forEach(function (b) { b.onclick = function () { group = b.dataset.f; all('[data-f]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); find(); }; }); }
  /* the total: moved to the page itself so it stays in view everywhere */
  if ($('#shSum')) document.body.appendChild($('#shSum'));
  function sum() { var bar = $('#shSum'); if (!bar) return; var on = all('.sh-list input:checked').map(function (c) { return c.closest('li'); }).filter(function (l) { return !l.hasAttribute('data-off'); }), t = on.reduce(function (a, l) { return a + (P[l.dataset.slug] || 0); }, 0); bar.hidden = !on.length; $('#shTotal').textContent = 'From ' + inr(t); $('#shCount').textContent = 'for ' + on.length + (on.length === 1 ? ' item' : ' items'); $('#shAsk').href = 'https://wa.me/918887831825?text=' + encodeURIComponent('Hi, I need these:\n' + on.map(function (l) { return '- ' + l.querySelector('a,b').textContent + ' (' + inr(P[l.dataset.slug]) + ')'; }).join('\n') + '\nTotal from ' + inr(t)); }
  document.addEventListener('change', function (e) { if (e.target.closest && e.target.closest('.sh-list')) sum(); }); sum();
  if (cfg.url) fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=value&key=eq.sheet_prices', { headers: { apikey: cfg.anonKey } }).then(function (r) { return r.ok ? r.json() : []; }).then(function (a) { if (a && a[0] && a[0].value) paint(a[0].value); }).catch(function () {});
})();
