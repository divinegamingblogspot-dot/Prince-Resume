/* marketerr: show prices in the visitor's own currency. Prices are set in INR (admin); this only changes how they are DISPLAYED.
   Currency is guessed from the browser's time zone / language (no IP lookup, nothing sent anywhere). Visitors can change it.
   Rates: refreshed at most once a day from a free public rates feed, with built-in approximate rates as a fallback. */
(function () {
  'use strict';
  var NAMES = { INR: 'Indian rupee ₹', USD: 'US dollar $', EUR: 'Euro €', GBP: 'British pound £', AED: 'UAE dirham', SAR: 'Saudi riyal', QAR: 'Qatari riyal', KWD: 'Kuwaiti dinar', OMR: 'Omani rial', BHD: 'Bahraini dinar', AUD: 'Australian dollar', CAD: 'Canadian dollar', NZD: 'New Zealand dollar', SGD: 'Singapore dollar', MYR: 'Malaysian ringgit', JPY: 'Japanese yen', CHF: 'Swiss franc', ZAR: 'South African rand', NGN: 'Nigerian naira', LKR: 'Sri Lankan rupee', NPR: 'Nepali rupee', BDT: 'Bangladeshi taka', BTN: 'Bhutanese ngultrum', PKR: 'Pakistani rupee' };
  var FALL = { INR: 1, USD: .0113, EUR: .0097, GBP: .0085, AED: .0415, SAR: .0424, QAR: .0411, KWD: .0035, OMR: .0044, BHD: .0043, AUD: .0173, CAD: .0158, NZD: .019, SGD: .0148, MYR: .05, JPY: 1.7, CHF: .009, ZAR: .205, NGN: 17, LKR: 3.4, NPR: 1.6, BDT: 1.37, BTN: 1, PKR: 3.2 };
  var EURO = 'Paris Berlin Madrid Rome Amsterdam Brussels Vienna Lisbon Dublin Helsinki Athens Luxembourg Riga Tallinn Vilnius Zagreb Bratislava Ljubljana Malta'.split(' ');
  var TZ = { 'Asia/Kolkata': 'INR', 'Asia/Calcutta': 'INR', 'Europe/London': 'GBP', 'Asia/Dubai': 'AED', 'Asia/Muscat': 'OMR', 'Asia/Riyadh': 'SAR', 'Asia/Qatar': 'QAR', 'Asia/Kuwait': 'KWD', 'Asia/Bahrain': 'BHD', 'Asia/Colombo': 'LKR', 'Asia/Kathmandu': 'NPR', 'Asia/Katmandu': 'NPR', 'Asia/Dhaka': 'BDT', 'Asia/Thimphu': 'BTN', 'Asia/Karachi': 'PKR', 'Asia/Singapore': 'SGD', 'Asia/Kuala_Lumpur': 'MYR', 'Asia/Tokyo': 'JPY', 'Europe/Zurich': 'CHF', 'Africa/Johannesburg': 'ZAR', 'Africa/Lagos': 'NGN', 'Pacific/Auckland': 'NZD', 'America/Toronto': 'CAD', 'America/Vancouver': 'CAD', 'America/Edmonton': 'CAD', 'America/Winnipeg': 'CAD', 'America/Halifax': 'CAD' };
  var REG = { IN: 'INR', US: 'USD', GB: 'GBP', AE: 'AED', SA: 'SAR', QA: 'QAR', KW: 'KWD', OM: 'OMR', BH: 'BHD', AU: 'AUD', CA: 'CAD', NZ: 'NZD', SG: 'SGD', MY: 'MYR', JP: 'JPY', CH: 'CHF', ZA: 'ZAR', NG: 'NGN', LK: 'LKR', NP: 'NPR', BD: 'BDT', BT: 'BTN', PK: 'PKR', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', BE: 'EUR', AT: 'EUR', PT: 'EUR', IE: 'EUR', FI: 'EUR', GR: 'EUR' };
  var rates = {}, code = 'INR', auto = true, subs = [];
  Object.keys(FALL).forEach(function (k) { rates[k] = FALL[k]; });

  function guess() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      if (TZ[tz]) return TZ[tz];
      if (/^Australia\//.test(tz)) return 'AUD';
      if (/^Europe\//.test(tz) && EURO.indexOf(tz.split('/')[1]) > -1) return 'EUR';
      if (/^America\//.test(tz)) { var l = (navigator.language || '').toUpperCase(); return /-CA$/.test(l) ? 'CAD' : 'USD'; }
    } catch (_) {}
    var m = ((navigator.languages && navigator.languages[0]) || navigator.language || '').match(/-([A-Za-z]{2})\b/);
    return (m && REG[m[1].toUpperCase()]) || 'INR';
  }
  try { var saved = localStorage.getItem('mk:cur'); if (saved && rates[saved]) { code = saved; auto = false; } else code = guess(); } catch (_) { code = guess(); }
  if (!rates[code]) code = 'INR';

  function sig2(v) { if (v <= 0) return 0; var s = Math.pow(10, Math.floor(Math.log(v) / Math.LN10) - 1); return Math.round(v / s) * s; }
  function money(v, c) {
    try { return new Intl.NumberFormat('en-US', { style: 'currency', currency: c, maximumFractionDigits: 0 }).format(v); }
    catch (_) { return c + ' ' + Math.round(v).toLocaleString('en-US'); }
  }
  function fmt(inr) {
    inr = Number(inr) || 0;
    if (code === 'INR') return '₹' + (Math.round(inr / 500) * 500).toLocaleString('en-IN');
    return money(sig2(inr * rates[code]), code);
  }
  function parse(s) { var n = parseFloat(String(s).replace(/,/g, '')); return isNaN(n) ? 0 : n; }
  /* convert every ₹ amount inside a piece of text ("₹5,000–₹15,000", "From ₹10k") */
  function text(str) {
    str = String(str == null ? '' : str);
    if (code === 'INR') return str;
    return str.replace(/₹\s?([\d,]+(?:\.\d+)?)(\s?[kK]\b)?/g, function (_, n, k) { var v = parse(n) * (k ? 1000 : 1); return money(sig2(v * rates[code]), code); });
  }
  function hasInr(s) { return /₹/.test(s); }
  function refresh() {
    document.querySelectorAll('[data-inr]').forEach(function (n) { n.textContent = text(n.getAttribute('data-inr')); });
    document.querySelectorAll('select option[data-inr]').forEach(function (o) { o.textContent = text(o.getAttribute('data-inr')); });
    document.querySelectorAll('.mk-cur-note').forEach(function (n) { n.hidden = code === 'INR'; });
    document.querySelectorAll('select.mk-cur-sel').forEach(function (s) { s.value = auto ? 'auto' : code; });
    subs.forEach(function (f) { try { f(code); } catch (_) {} });
  }
  function set(c) {
    if (c === 'auto') { auto = true; code = guess(); try { localStorage.removeItem('mk:cur'); } catch (_) {} }
    else if (rates[c]) { auto = false; code = c; try { localStorage.setItem('mk:cur', c); } catch (_) {} }
    refresh();
  }
  function picker() {
    var wrap = document.createElement('div'); wrap.className = 'mk-cur';
    var lab = document.createElement('label'); lab.textContent = 'Show prices in ';
    var sel = document.createElement('select'); sel.className = 'mk-cur-sel'; sel.setAttribute('aria-label', 'Currency for prices');
    var o = document.createElement('option'); o.value = 'auto'; o.textContent = 'My currency (auto)'; sel.append(o);
    Object.keys(NAMES).forEach(function (k) { var x = document.createElement('option'); x.value = k; x.textContent = k + ' · ' + NAMES[k]; sel.append(x); });
    sel.value = auto ? 'auto' : code; sel.addEventListener('change', function () { set(sel.value); });
    lab.append(sel); wrap.append(lab);
    var note = document.createElement('small'); note.className = 'mk-cur-note'; note.hidden = code === 'INR';
    note.textContent = 'Converted from INR at approximate rates, for guidance only. Final quotes are confirmed in writing.'; wrap.append(note);
    return wrap;
  }
  function mount(target, where) { if (!target || target.querySelector && target.parentNode && target.parentNode.querySelector('.mk-cur[data-for="' + (target.id || '') + '"]')) return; var p = picker(); target[where || 'before'](p); return p; }
  /* budget dropdowns: show converted labels but keep the original INR text as the value sent with the enquiry */
  function budgets() {
    document.querySelectorAll('select option').forEach(function (o) {
      if (o.hasAttribute('data-inr') || !hasInr(o.textContent)) return;
      o.value = o.textContent; o.setAttribute('data-inr', o.textContent);
    });
  }
  function enhance() {
    budgets();
    var seen = document.querySelector('.mk-cur');
    var out = document.querySelector('[data-est-out]');
    if (out && !seen) { var box = out.closest('.est-result,.brief-field,div') || out; box.before(picker()); seen = true; }
    var bud = document.getElementById('briefBudget') || document.getElementById('estBudget');
    if (bud && !document.querySelector('.mk-cur')) bud.closest('.brief-field').before(picker());
    var slot = document.querySelector('[data-mk-slot="pricing"]'); if (slot && !slot.querySelector('.mk-cur') && slot.children.length) slot.prepend(picker());
    refresh();
  }
  function live() {
    try {
      var c = JSON.parse(localStorage.getItem('mk:fx') || 'null');
      if (c && Date.now() - c.t < 864e5 && c.r) { apply(c.r); return; }
    } catch (_) {}
    if (code === 'INR' && auto) return; /* nothing to convert yet: skip the network call */
    fetch('https://open.er-api.com/v6/latest/INR').then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.rates && j.rates.USD) { try { localStorage.setItem('mk:fx', JSON.stringify({ t: Date.now(), r: j.rates })); } catch (_) {} apply(j.rates); }
    }).catch(function () {});
  }
  function apply(r) { Object.keys(rates).forEach(function (k) { if (k !== 'INR' && typeof r[k] === 'number' && r[k] > 0) rates[k] = r[k]; }); refresh(); }

  window.MKCur = { get code() { return code; }, fmt: fmt, text: text, set: set, refresh: function () { enhance(); }, onChange: function (f) { subs.push(f); }, mount: function () { enhance(); }, live: live };
  function init() { enhance(); live(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
