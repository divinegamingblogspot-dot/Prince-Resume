/* marketerr: "Download this estimate (PDF)" on the cost estimator. Built in the browser: nothing is uploaded or emailed. */
(function () {
  var form = document.getElementById('estimatorForm'); if (!form) return;
  var out = form.querySelector('[data-est-out]'), note = form.querySelector('[data-est-note]'), box = form.querySelector('.est-result');
  if (!out || !box) return;
  var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'btn ghost'; btn.style.marginTop = '12px'; btn.textContent = 'Download this estimate (PDF)'; btn.hidden = true;
  box.appendChild(btn);
  function sync() { btn.hidden = !(form.elements.service && form.elements.service.value); }
  form.addEventListener('change', sync); new MutationObserver(sync).observe(out, { childList: true, characterData: true, subtree: true }); sync();

  var CP = { '€': 0x80, '–': 0x96, '—': 0x97, '‘': 0x91, '’': 0x92, '“': 0x93, '”': 0x94, '•': 0x95, '·': 0xB7 };
  function enc(s) { s = String(s).replace(/₹/g, 'Rs. '); var r = ''; for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i), ch = s[i]; if (CP[ch]) c = CP[ch]; r += (c > 255 || c < 32 ? (c === 10 ? ' ' : '?') : String.fromCharCode(c)); } return r; }
  function esc(s) { return enc(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
  function wrap(s, n) { var w = String(s).split(/\s+/), lines = [], cur = ''; w.forEach(function (x) { if ((cur + ' ' + x).trim().length > n) { lines.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }); if (cur) lines.push(cur); return lines; }
  function selText(el) { return el && el.selectedIndex >= 0 ? el.options[el.selectedIndex].text : ''; }

  function build(rows) {
    var c = [], y = 842 - 60;
    c.push('0.38 0.20 0.10 rg 0 782 595 60 re f');
    c.push('BT /F2 20 Tf 1 1 1 rg 50 805 Td (' + esc('marketerr') + ') Tj ET');
    c.push('BT /F1 10 Tf 1 1 1 rg 400 807 Td (' + esc(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })) + ') Tj ET');
    y = 745;
    rows.forEach(function (r) {
      if (r.t === 'h') { y -= 8; c.push('BT /F2 ' + r.s + ' Tf 0.1 0.1 0.1 rg 50 ' + y + ' Td (' + esc(r.x) + ') Tj ET'); y -= r.s + 8; }
      else if (r.t === 'kv') { c.push('BT /F1 10 Tf 0.45 0.45 0.45 rg 50 ' + y + ' Td (' + esc(r.k) + ') Tj ET'); wrap(r.v, 70).forEach(function (ln, i) { c.push('BT /F2 11 Tf 0.1 0.1 0.1 rg 190 ' + y + ' Td (' + esc(ln) + ') Tj ET'); if (i < wrap(r.v, 70).length - 1) y -= 15; }); y -= 20; }
      else if (r.t === 'p') { wrap(r.x, 95).forEach(function (ln) { c.push('BT /F1 10 Tf 0.3 0.3 0.3 rg 50 ' + y + ' Td (' + esc(ln) + ') Tj ET'); y -= 14; }); y -= 6; }
      else if (r.t === 'big') { c.push('0.96 0.93 0.89 rg 50 ' + (y - 14) + ' 495 44 re f'); c.push('BT /F2 20 Tf 0.38 0.20 0.10 rg 62 ' + (y - 1) + ' Td (' + esc(r.x) + ') Tj ET'); y -= 56; }
    });
    c.push('BT /F1 9 Tf 0.45 0.45 0.45 rg 50 40 Td (' + esc('marketerr - marketerr.divinegamingblogspot.workers.dev - Delhi, India') + ') Tj ET');
    var stream = c.join('\n');
    var objs = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
      '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
      '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream'];
    var pdf = '%PDF-1.4\n', off = [];
    objs.forEach(function (o, i) { off.push(pdf.length); pdf += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    var x = pdf.length; pdf += 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
    off.forEach(function (o) { pdf += ('0000000000' + o).slice(-10) + ' 00000 n \n'; });
    pdf += 'trailer\n<< /Size ' + (objs.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF';
    var u = new Uint8Array(pdf.length); for (var i = 0; i < pdf.length; i++) u[i] = pdf.charCodeAt(i) & 255;
    return new Blob([u], { type: 'application/pdf' });
  }

  btn.addEventListener('click', function () {
    var f = form.elements, extras = [].slice.call(form.querySelectorAll('input[name=extra]:checked')).map(function (i) { return i.parentNode.textContent.trim(); });
    var rows = [{ t: 'h', s: 22, x: 'Project estimate' }, { t: 'p', x: 'A rough price range to help you plan. It is a guide, not a fixed quote.' },
      { t: 'kv', k: 'Service', v: selText(f.service) }, { t: 'kv', k: 'Size', v: selText(f.pages) + ' pages or workflows' }, { t: 'kv', k: 'Target timing', v: selText(f.timing) },
      { t: 'kv', k: 'Add-ons', v: extras.length ? extras.join(', ') : 'None selected' }];
    if (f.name && f.name.value.trim()) rows.push({ t: 'kv', k: 'Prepared for', v: f.name.value.trim() });
    rows.push({ t: 'h', s: 12, x: 'ESTIMATED RANGE' }, { t: 'big', x: out.textContent.trim() });
    if (note && note.textContent.trim()) rows.push({ t: 'p', x: note.textContent.trim() });
    rows.push({ t: 'h', s: 12, x: 'WHAT HAPPENS NEXT' }, { t: 'p', x: 'Send this estimate from the page (or write a full brief) and you will get a proper written quote by email. You can also book a short call at /book. Prices can change with the real scope of work.' });
    var url = URL.createObjectURL(build(rows)), a = document.createElement('a');
    a.href = url; a.download = 'marketerr-estimate.pdf'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    try { if (window.gtag) window.gtag('event', 'estimate_pdf'); } catch (e) {}
  });
})();
