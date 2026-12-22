/* Nova in 3D: lazy-loads the viewer only when the section scrolls into view, so it never slows the page down. */
(function () {
  var box = document.getElementById('nova3d'); if (!box) return;
  var started = false, handle = null, VER = '7a08f711';
  function webgl() { try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
  function getCfg() {
    try { var j = JSON.parse(localStorage.getItem('mk:nova') || 'null'); if (j && j.v) return Promise.resolve(Object.assign({}, j.v, { model: j.m || '' })); } catch (e) {}
    var x = window.MARKETERR_SUPABASE;
    if (x && x.url && x.anonKey && window.fetch) {
      return fetch(x.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=value&key=eq.nova_look', { headers: { apikey: x.anonKey, Authorization: 'Bearer ' + x.anonKey } })
        .then(function (r) { return r.ok ? r.json() : null; }).then(function (r) { return (r && r[0] && r[0].value) || {}; }).catch(function () { return {}; });
    }
    return Promise.resolve({});
  }
  function loadLib() { return new Promise(function (res, rej) { if (window.Nova3D) return res(); var s = document.createElement('script'); s.src = 'nova-3d.js?v=' + VER; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function loadModels() { return new Promise(function (res, rej) { if (window.MKModel) return res(); var s = document.createElement('script'); s.src = 'nova-models.js?v=6'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
  function fallback(msg) { box.classList.add('nova3d-off'); box.innerHTML = '<p class="nova3d-msg">' + msg + '</p>'; }
  function start() {
    if (started) return; started = true;
    if (!webgl()) return fallback('Nova in 3D needs WebGL, which this browser has turned off. Chat with her using the button at the bottom right instead.');
    getCfg().then(function (raw) {
      var id = raw && raw.model;
      function builtIn() { return loadLib().then(function () { var NL = window.NovaLook; return window.Nova3D.mount(box, NL ? NL.clean(raw) : raw, { camera: 'full' }); }); }
      if (id) return loadModels().then(function () { return window.MKModel.mount(box, id, { camera: 'full' }); }).catch(function () { box.innerHTML = ''; return builtIn(); });
      return builtIn();
    }).then(function (h) { handle = h; box.classList.add('nova3d-ready'); })
      .catch(function () { fallback('Nova in 3D could not load right now. Please refresh to try again.'); });
  }
  var bar = document.querySelector('.nova3d-ctrl');
  if (bar) bar.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || !handle) return;
    if (b.dataset.cam) { handle.cam(b.dataset.cam); bar.querySelectorAll('[data-cam]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
    if (b.dataset.mood) { handle.mood(b.dataset.mood); bar.querySelectorAll('[data-mood]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); }
  });
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); start(); } }, { rootMargin: '200px' }); io.observe(box); } else start();
})();
