/* 3D character picked in Admin > Nova look (site_settings "nova_look".model). Loaded only when a 3D character is chosen; the 2D Nova drawing needs none of this. */
(function () {
  'use strict';
  if (window.MKModel) return;
  var LIST = [
    /* built-in wardrobe character; the saved id is "aiko:<outfit>:<hair>:<body>" */
    { id: 'aiko', name: 'Aiko (3D)', options: [
      { key: 'outfit', title: 'Outfit', items: [
        ['casual', 'Casual'], ['office', 'Office wear'], ['dress', 'Red dress'], ['bikini', 'Bikini'],
        ['party', 'Party: black mini dress'], ['gown', 'Classy: emerald gown'], ['sassy', 'Sassy: top and denim skirt'], ['biker', 'Sassy: biker jacket'],
        ['boss', 'Bossy: power suit'], ['executive', 'Bossy: shirt and tie'],
        ['bathrobe', 'Cosy: bathrobe'],
        ['saree', 'Traditional: saree'], ['lehenga', 'Traditional: lehenga'], ['kurti', 'Traditional: kurti and dupatta'], ['kimono', 'Traditional: kimono']] },
      { key: 'hair', title: 'Hairstyle', items: [['long', 'Long layered'], ['bob', 'Bob cut'], ['ponytail', 'Ponytail'], ['twintails', 'Twin tails']] },
      { key: 'body', title: 'Body type', items: [['curvy', 'Curvy'], ['slim', 'Slim'], ['athletic', 'Athletic']] }
    ] }
  ];
  var me = document.currentScript, BASE = me ? me.src.replace(/nova-models\.js.*/, '') : '/';
  function find(id) { var base = String(id).split(':')[0]; for (var i = 0; i < LIST.length; i++) if (LIST[i].id === base) return LIST[i]; return null; }
  /* chosen options of a wardrobe character; anything missing or unknown falls back to the first item */
  function choices(id) {
    var m = find(id), part = String(id).split(':'), out = {};
    ((m && m.options) || []).forEach(function (g, i) { var v = part[i + 1]; out[g.key] = g.items.some(function (x) { return x[0] === v; }) ? v : g.items[0][0]; });
    return out;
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
  function show(host, cfg, opts) {
    return viewer().then(function () { return window.MKCustom.mountConfig(host, cfg, opts); }).then(function (h) { if (!h.update) h.update = function () {}; return h; });
  }
  function mountCustom(host, id, opts) {
    var p = CUSTOM.exec(id), x = window.MARKETERR_SUPABASE;
    if (!p || !x || !x.url) return Promise.reject(new Error('Unknown character'));
    return fetch(x.url.replace(/\/$/, '') + '/storage/v1/object/public/characters/' + p[1] + '/nova.json?v=' + p[2])
      .then(function (r) { if (!r.ok) throw new Error('Character not found'); return r.json(); })
      .then(function (cfg) { return show(host, cfg, opts); });
  }
  /* one file per outfit, so visitors only download the one that is worn */
  function mountWardrobe(host, m, id, opts) {
    var c = choices(id), hide = [], morphs = {};
    m.options[1].items.forEach(function (x) { if (x[0] !== c.hair) hide.push('HAIR_' + x[0] + '__all'); });
    if (c.body !== 'curvy') morphs['body_' + c.body] = 1;
    return show(host, { type: '3d', main: c.outfit + '.glb', base: BASE + 'models/' + m.id + '/', rev: 3, name: 'Aiko', motion: 'file', clipFace: true, hide: hide, morphs: morphs,
      anims: { idle: 'Idle', listening: 'Idle', happy: 'Smile', excited: 'Jump', wink: 'Flirty', flirty: 'Flirty', spin: 'Spin', dance: 'Dance', laugh: 'Laugh', clap: 'Clap', namaste: 'Namaste', angry: 'Angry', sad: 'Sad', love: 'Blush', surprised: 'Wow', thinking: 'Think', confused: 'Think', concerned: 'Think', speaking: 'Talk', wave: 'Wave_Hello' } }, opts);
  }
  function mount(host, id, opts) {
    opts = opts || {};
    if (CUSTOM.test(id)) return mountCustom(host, id, opts);
    var m = find(id);
    return m ? mountWardrobe(host, m, id, opts) : Promise.reject(new Error('Unknown model'));
  }
  window.MKModel = { list: LIST, choices: choices, has: function (id) { return CUSTOM.test(id) || !!find(id); }, mount: mount };
})();
