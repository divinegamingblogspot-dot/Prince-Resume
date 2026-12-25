/* marketerr: ROAS and profit calculator. All sums run in the browser; nothing typed here is sent anywhere. */
(function () {
  'use strict';
  /* pure sums, kept apart from the page so they can be tested */
  function work(v) {
    var net = v.price / (1 + v.gst / 100);                         /* price without GST */
    var fee = v.price * v.fee / 100;
    var good = net - v.cost - v.ship - v.pack - fee;                /* a delivered order, before ads */
    var bad = -(v.ship + v.back + v.pack) - v.cost * v.lost / 100;  /* a returned order: shipping both ways, packing, unsellable stock */
    var r = v.ret / 100, per = (1 - r) * good + r * bad;            /* average order placed */
    var out = { net: net, fee: fee, good: good, bad: bad, per: per, margin: v.price ? per / v.price * 100 : 0 };
    out.beRoas = per > 0 ? v.price / per : null; out.beCpa = per > 0 ? per : 0;
    out.target = per - v.want > 0 ? v.price / (per - v.want) : null; out.targetCpa = Math.max(0, per - v.want);
    if (v.spend > 0 && v.orders > 0) { out.roas = v.orders * v.price / v.spend; out.cpa = v.spend / v.orders; out.profit = v.orders * per - v.spend; }
    return out;
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = work; return; }
  var f = document.getElementById('roasForm'); if (!f) return;
  var $ = function (id) { return document.getElementById(id); };
  var inr = function (n) { var r = Math.round(n); return (r < 0 ? '−₹' : '₹') + Math.abs(r).toLocaleString('en-IN'); };
  var x = function (n) { return n == null ? 'Not possible' : (Math.ceil(n * 100 - 1e-9) / 100).toFixed(2) + '×'; };
  function read() { var o = {}; Array.prototype.forEach.call(f.querySelectorAll('input[name]'), function (i) { var n = parseFloat(i.value); o[i.name] = isFinite(n) && n >= 0 ? n : 0; }); o.ret = Math.min(100, o.ret); o.lost = Math.min(100, o.lost); return o; }
  function draw() {
    var v = read(), r = work(v), warn = $('rcWarn');
    $('rcPer').textContent = inr(r.per); $('rcMargin').textContent = r.margin.toFixed(1) + '% of the selling price';
    $('rcBe').textContent = x(r.beRoas); $('rcCpa').textContent = r.per > 0 ? inr(r.beCpa) : '₹0'; $('rcTarget').textContent = x(r.target); $('rcTcpa').textContent = r.target ? 'Pay up to ' + inr(r.targetCpa) + ' per order' : 'This profit is more than one order earns';
    warn.hidden = r.per > 0; warn.textContent = 'Every order loses money before ads. Raise the price, cut costs or reduce returns first; no ROAS can fix this.';
    var rows = [['Price without GST', r.net], ['Product cost', -v.cost], ['Shipping and packing', -(v.ship + v.pack)], ['Payment fees', -r.fee], ['Delivered order, before ads', r.good], ['Returned order', r.bad]];
    $('rcRows').innerHTML = rows.map(function (a) { return '<tr><th scope="row">' + a[0] + '</th><td>' + inr(a[1]) + '</td></tr>'; }).join('');
    var act = $('rcAct');
    if (r.roas) { act.hidden = false; act.className = 'rc-act ' + (r.profit >= 0 ? 'ok' : 'bad'); act.innerHTML = '<b>' + (r.profit >= 0 ? 'Profit: ' : 'Loss: ') + inr(Math.abs(r.profit)) + '</b><span>ROAS ' + r.roas.toFixed(2) + '×, ' + inr(r.cpa) + ' ad cost per order' + (r.beRoas ? ' (break-even is ' + x(r.beRoas) + ')' : '') + '</span>'; }
    else act.hidden = true;
    /* profit from every 1,000 rupees of ads at different ROAS */
    var top = r.beRoas ? Math.max(4, Math.ceil(r.beRoas * 2)) : 8, step = Math.max(1, Math.ceil(top / 8)), list = [], m = 1;
    for (var k = step; k <= step * 8; k += step) { var p = v.price ? 1000 * k / v.price * r.per - 1000 : 0; list.push([k, p]); m = Math.max(m, Math.abs(p)); }
    $('rcBars').innerHTML = list.map(function (a) { var w = Math.abs(a[1]) / m * 50; return '<li><span>' + a[0] + '×</span><i><u class="' + (a[1] >= 0 ? 'up' : 'dn') + '" style="width:' + w.toFixed(1) + '%"></u></i><b>' + inr(a[1]) + '</b></li>'; }).join('');
  }
  f.addEventListener('input', draw); f.addEventListener('submit', function (ev) { ev.preventDefault(); draw(); });
  $('rcReset').addEventListener('click', function () { f.reset(); draw(); });
  $('rcCopy').addEventListener('click', function () {
    var v = read(), r = work(v), t = 'Selling price ' + inr(v.price) + '\nMargin per order before ads ' + inr(r.per) + '\nBreak-even ROAS ' + x(r.beRoas) + '\nMost you can pay per order ' + inr(r.beCpa) + '\nTarget ROAS for ' + inr(v.want) + ' profit per order ' + x(r.target) + '\n' + location.origin + location.pathname, b = this;
    (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied'; }, function () { b.textContent = 'Could not copy'; }).then(function () { setTimeout(function () { b.textContent = 'Copy the result'; }, 1600); });
  });
  var used = false; f.addEventListener('change', function () { if (!used) { used = true; try { window.MKTrack && window.MKTrack('roas_used'); } catch (_) {} } });
  draw();
})();
