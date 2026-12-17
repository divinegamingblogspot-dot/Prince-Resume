/* marketerr: Career Orbit. Builds an orbiting role map from the existing timeline (.timeline-item), so the content stays editable in experience.html.
   Progressive enhancement: without JavaScript the normal timeline is shown. */
(function () {
  'use strict';
  var items = Array.prototype.slice.call(document.querySelectorAll('.timeline .timeline-item'));
  var tl = document.querySelector('.timeline'); if (!items.length || !tl) return;
  var host = tl.closest('.inner-section') || tl.parentNode;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  function txt(n) { return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; }
  var roles = items.map(function (it, i) {
    var a = it.querySelector('h3 a'), ps = it.querySelectorAll(':scope > p'), name = txt(a ? a.firstChild : it.querySelector('h3')).replace(/\s*↗\s*$/, '').trim();
    var words = name.split(/\s+/).filter(function (w) { return /^[A-Za-z0-9]/.test(w); });
    return { period: txt(it.querySelector('.period')), name: name, href: a ? a.getAttribute('href') : '', role: txt(ps[0]), desc: txt(ps[1]),
      chips: Array.prototype.map.call(it.querySelectorAll('.chips span'), txt), init: ((words[0] || 'X')[0] + (words[1] || '')[0]).toUpperCase(), now: /present/i.test(txt(it.querySelector('.period'))) };
  });
  var N = roles.length;
  function h(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }

  var sec = h('section', 'inner-section co-section'); sec.id = 'careerOrbit'; sec.setAttribute('aria-labelledby', 'coTitle');
  var label = h('div', 'inner-label', 'CAREER ORBIT'); label.id = 'coTitle'; sec.append(label);
  var wrap = h('div', 'co-wrap'), stage = h('div', 'co-stage'), panel = h('div', 'co-panel' + (reduce ? '' : ' auto'));
  stage.setAttribute('role', 'group'); stage.setAttribute('aria-label', 'Career roles orbiting marketerr, newest closest. Use the arrow keys to move between roles.');
  stage.append(h('div', 'co-grid'));
  var insets = [32, 22, 12, 2], speeds = [70, 95, 120, 150], angles = [-40, 110, 215, 325], nodes = [];
  roles.forEach(function (r, i) {
    var ring = h('div', 'co-ring'); ring.style.cssText = 'inset:' + insets[Math.min(i, 3)] + '%;--d:' + speeds[Math.min(i, 3)] + 's;--dir:' + (i % 2 ? 'reverse' : 'normal') + ';--i:' + i;
    var arm = h('div', 'co-arm'); arm.style.setProperty('--a', angles[i % 4] + 'deg');
    var node = h('div', 'co-node'); node.style.setProperty('--a', angles[i % 4] + 'deg');
    var chip = h('button', 'co-chip', r.init); chip.type = 'button'; chip.setAttribute('aria-label', r.name + ', ' + r.role + ', ' + r.period);
    if (r.now) chip.append(h('span', 'co-now', 'NOW'));
    chip.addEventListener('click', function () { user(); select(i); });
    chip.addEventListener('mouseenter', function () { if (!stage.classList.contains('hovered')) { stage.classList.add('hovered'); } select(i, true); });
    chip.addEventListener('focus', function () { select(i, true); });
    node.append(chip); arm.append(node); ring.append(arm); stage.append(ring); nodes.push(node);
  });
  var core = h('div', 'co-core'); var b = h('b'); b.innerHTML = 'M<i>.</i>'; core.append(b, h('small', '', 'marketerr')); stage.append(core);

  var body = h('div', 'co-body'); body.setAttribute('aria-live', 'polite');
  var ctl = h('div', 'co-ctl'), prev = h('button', '', '← Prev'), next = h('button', '', 'Next →'), play = h('button', '', reduce ? 'Play' : 'Pause'), dots = h('div', 'co-dots');
  [prev, next, play].forEach(function (x) { x.type = 'button'; });
  var dotBtns = roles.map(function (r, i) { var d = h('button'); d.type = 'button'; d.setAttribute('aria-label', 'Show ' + r.name); d.addEventListener('click', function () { user(); select(i); }); dots.append(d); return d; });
  ctl.append(prev, next, play, dots);
  panel.append(body, ctl, h('p', 'co-hint', 'Newest role is closest to the centre. Hover or tap a circle to read more.'));
  wrap.append(stage, panel); sec.append(wrap); host.parentNode.insertBefore(sec, host);

  var cur = -1, timer = null, auto = !reduce, TICK = 6000;
  function render(i) {
    var r = roles[i]; body.replaceChildren();
    body.style.animation = 'none'; void body.offsetWidth; body.style.animation = '';
    body.append(h('span', 'co-period', r.period));
    var t = h('h3'); if (r.href) { var a = h('a', '', r.name + ' ↗'); a.href = r.href; t.append(a); } else t.textContent = r.name; body.append(t);
    body.append(h('p', 'co-role', r.role)); if (r.desc) body.append(h('p', 'co-desc', r.desc));
    if (r.chips.length) { var c = h('div', 'co-chips'); r.chips.forEach(function (x) { c.append(h('span', '', x)); }); body.append(c); }
    var nova = h('button', '', 'Ask Nova about this role'); nova.type = 'button'; nova.setAttribute('data-ask-nova', 'Tell me about marketerr\'s role at ' + r.name); nova.style.marginTop = '10px'; body.append(nova);
  }
  function select(i, soft) {
    i = (i + N) % N; if (i === cur) return; cur = i;
    nodes.forEach(function (n, k) { n.classList.toggle('on', k === i); });
    dotBtns.forEach(function (d, k) { if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    render(i); restartBar();
  }
  function restartBar() { panel.classList.remove('auto'); void panel.offsetWidth; if (auto && !reduce) { panel.style.setProperty('--t', TICK + 'ms'); panel.classList.add('auto'); } }
  function tick() { clearTimeout(timer); if (!auto) return; timer = setTimeout(function () { if (!stage.matches(':hover') && !document.hidden && visible) select(cur + 1); tick(); }, TICK); }
  function user() { auto = false; play.textContent = 'Play'; clearTimeout(timer); panel.classList.remove('auto'); }
  prev.addEventListener('click', function () { user(); select(cur - 1); });
  next.addEventListener('click', function () { user(); select(cur + 1); });
  play.addEventListener('click', function () { auto = !auto; play.textContent = auto ? 'Pause' : 'Play'; if (auto) { restartBar(); tick(); } else { clearTimeout(timer); panel.classList.remove('auto'); } });
  stage.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); user(); select(cur + 1); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); user(); select(cur - 1); } });
  var visible = true; if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; stage.classList.toggle('paused', !visible); }, { threshold: .15 }).observe(sec);
  select(0); tick();
})();
