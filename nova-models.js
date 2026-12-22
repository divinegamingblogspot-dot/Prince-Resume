/* Character models picked in Admin > Nova look (site_settings "nova_look".model). Loaded only when a model is chosen, so other visitors pay nothing. */
(function () {
  'use strict';
  if (window.MKModel) return;
  var LIST = [
    /* built-in wardrobe character; the saved id is "aiko:<outfit>:<hair>:<body>" */
    { id: 'aiko', name: 'Aiko (anime girl)', options: [
      { key: 'outfit', title: 'Outfit', items: [['casual', 'Casual'], ['office', 'Office wear'], ['dress', 'Red dress'], ['bikini', 'Bikini']] },
      { key: 'hair', title: 'Hairstyle', items: [['long', 'Long layered'], ['bob', 'Bob cut'], ['ponytail', 'Ponytail'], ['twintails', 'Twin tails']] },
      { key: 'body', title: 'Body type', items: [['curvy', 'Curvy'], ['slim', 'Slim'], ['athletic', 'Athletic']] }
    ] },
    { id: 'denim', name: 'Denim style', theta: 0 },
    { id: 'hoodie', name: 'Crop hoodie', theta: 0 },
    { id: 'summer', name: 'Summer dress', theta: 180 },
    { id: 'bunny', name: 'Bunny outfit', theta: 90 },
    { id: 'crimson-knight', name: 'Crimson knight', theta: 0 },
    { id: 'angela', name: 'Angela (Trials of Mana)', theta: 0 }
  ];
  var me = document.currentScript, BASE = me ? me.src.replace(/nova-models\.js.*/, '') : '/';
  var libP = null;
  function find(id) { var base = String(id).split(':')[0]; for (var i = 0; i < LIST.length; i++) if (LIST[i].id === base) return LIST[i]; return null; }
  /* chosen options of a wardrobe character; anything missing or unknown falls back to the first item */
  function choices(id) {
    var m = find(id), part = String(id).split(':'), out = {};
    ((m && m.options) || []).forEach(function (g, i) { var v = part[i + 1]; out[g.key] = g.items.some(function (x) { return x[0] === v; }) ? v : g.items[0][0]; });
    return out;
  }
  function lib() {
    if (window.customElements && customElements.get('model-viewer')) return Promise.resolve();
    return libP || (libP = new Promise(function (res, rej) {
      self.ModelViewerElement = self.ModelViewerElement || {};
      self.ModelViewerElement.meshoptDecoderLocation = BASE + 'vendor/meshopt_decoder.js';
      var s = document.createElement('script'); s.src = BASE + 'vendor/model-viewer.min.js?v=4';
      s.onload = function () { customElements.whenDefined('model-viewer').then(function () { customElements.get('model-viewer').meshoptDecoderLocation = BASE + 'vendor/meshopt_decoder.js'; res(); }); };
      s.onerror = function () { libP = null; rej(new Error('3D viewer failed to load')); }; document.head.appendChild(s);
    }));
  }
  function css() {
    if (document.getElementById('mk-model-style')) return;
    var st = document.createElement('style'); st.id = 'mk-model-style';
    st.textContent = '.mkm{position:absolute;inset:0;transform-origin:50% 100%}.mkm model-viewer{width:100%;height:100%;background:transparent;--poster-color:transparent;--progress-bar-height:0}' +
      '.mkm.happy,.mkm.excited,.mkm.wave{animation:mkmHop .7s ease 2}.mkm.love,.mkm.wink{animation:mkmSway 1.2s ease 1}.mkm.surprised{animation:mkmPop .5s ease 1}.mkm.thinking,.mkm.confused,.mkm.listening{animation:mkmSway 2.4s ease infinite}.mkm.speaking{animation:mkmHop 1.1s ease 2}' +
      '@keyframes mkmHop{50%{transform:translateY(-6px)}}@keyframes mkmSway{33%{transform:rotate(3deg)}66%{transform:rotate(-3deg)}}@keyframes mkmPop{50%{transform:scale(1.06)}}@media(prefers-reduced-motion:reduce){.mkm{animation:none!important}}';
    document.head.appendChild(st);
  }
  /* imported characters: the saved id is "custom:<uuid>:<rev>"; its settings live next to the files in storage */
  var CUSTOM = /^custom:([0-9a-f-]{36}):(\d+)$/, viewP = null;
  function viewer() {
    if (window.MKCustom) return Promise.resolve();
    return viewP || (viewP = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = BASE + 'vendor/nova-custom.js?v=6';
      s.onload = res; s.onerror = function () { viewP = null; rej(new Error('Character viewer failed to load')); }; document.head.appendChild(s);
    }));
  }
  function mountCustom(host, id, opts) {
    var p = CUSTOM.exec(id), x = window.MARKETERR_SUPABASE;
    if (!p || !x || !x.url) return Promise.reject(new Error('Unknown character'));
    var cfgP = fetch(x.url.replace(/\/$/, '') + '/storage/v1/object/public/characters/' + p[1] + '/nova.json?v=' + p[2])
      .then(function (r) { if (!r.ok) throw new Error('Character not found'); return r.json(); });
    return Promise.all([cfgP, viewer()]).then(function (a) { return window.MKCustom.mountConfig(host, a[0], opts); });
  }
  function mountWardrobe(host, m, id, opts) {
    var c = choices(id), hide = [], morphs = {};
    m.options.forEach(function (g) {
      if (g.key === 'body') { if (c.body !== 'curvy') morphs['body_' + c.body] = 1; return; }
      var pre = g.key === 'outfit' ? 'OUTFIT_' : 'HAIR_';
      g.items.forEach(function (x) {
        if (x[0] === c[g.key]) return;
        if (g.key === 'hair') hide.push(pre + x[0] + '__all');
        else ({ casual: ['top', 'shorts'], office: ['top', 'trousers'], dress: ['all'], bikini: ['top', 'bottom'] })[x[0]].forEach(function (p) { hide.push(pre + x[0] + '__' + p); });
      });
    });
    var cfg = { type: '3d', main: m.id + '.glb', base: BASE + 'models/' + m.id + '/', rev: 1, name: 'Aiko', motion: 'file', clipFace: true, hide: hide, morphs: morphs,
      anims: { idle: 'Idle', listening: 'Idle', happy: 'Smile', excited: 'Smile', wink: 'Smile', love: 'Blush', surprised: 'Wow', thinking: 'Think', confused: 'Think', concerned: 'Think', speaking: 'Talk', wave: 'Wave_Hello' } };
    return viewer().then(function () { return window.MKCustom.mountConfig(host, cfg, opts); }).then(function (h) { if (!h.update) h.update = function () {}; return h; });
  }
  /* returns the same handle shape as Nova3D.mount; rejects if the model cannot be shown */
  function mount(host, id, opts) {
    opts = opts || {};
    if (CUSTOM.test(id)) return mountCustom(host, id, opts);
    var m = find(id);
    if (!m) return Promise.reject(new Error('Unknown model'));
    if (m.options) return mountWardrobe(host, m, id, opts);
    css();
    return lib().then(function () {
      return new Promise(function (res, rej) {
        var box = document.createElement('div'), v = document.createElement('model-viewer'), dead = false;
        box.className = 'mkm';
        var orbit = function (part) {
          var y = { full: '50%', upper: '72%', bust: '80%', face: '90%' }[part] || '50%', zoom = { full: '105%', upper: '60%', bust: '42%', face: '28%' }[part] || '105%';
          var d = v.getDimensions(), c = v.getBoundingBoxCenter(), bottom = c.y - d.y / 2;
          v.cameraTarget = c.x + 'm ' + (bottom + d.y * parseFloat(y) / 100) + 'm ' + c.z + 'm';
          v.cameraOrbit = m.theta + 'deg 88deg ' + zoom;
        };
        v.setAttribute('alt', m.name + ', the site assistant');
        v.setAttribute('camera-orbit', m.theta + 'deg 88deg 105%');
        v.setAttribute('field-of-view', '24deg');
        v.setAttribute('interaction-prompt', 'none');
        v.setAttribute('environment-image', 'neutral');
        v.setAttribute('exposure', '1');
        v.setAttribute('autoplay', '');
        if (opts.interactive !== false) { v.setAttribute('camera-controls', ''); v.setAttribute('disable-pan', ''); v.setAttribute('touch-action', 'pan-y'); }
        else v.style.pointerEvents = 'none';
        var h = {
          el: box,
          cam: function (p) { orbit(p); },
          mood: function (k) { box.className = 'mkm'; void box.offsetWidth; if (k && k !== 'idle') box.classList.add(k); },
          gesture: function (k) { h.mood(k); },
          update: function () {},
          dispose: function () { dead = true; box.remove(); }
        };
        v.addEventListener('load', function () { if (!dead) { orbit(opts.camera || 'full'); res(h); } }, { once: true });
        v.addEventListener('error', function () { box.remove(); rej(new Error('Model could not load')); }, { once: true });
        v.src = BASE + 'models/' + m.id + '.glb?v=2';
        box.appendChild(v); host.appendChild(box);
      });
    });
  }
  window.MKModel = { list: LIST, choices: choices, has: function (id) { return CUSTOM.test(id) || !!find(id); }, mount: mount };
})();
