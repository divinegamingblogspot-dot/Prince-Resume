/* 3D character picked in Admin > Nova look (site_settings "nova_look".model). Loaded only when a 3D character is chosen; the 2D Nova drawing needs none of this. */
(function () {
  'use strict';
  if (window.MKModel) return;
  var LIST = [
    /* built-in wardrobe character; the saved id is "aiko:<outfit>:<hair>:<body>" */
    { id: 'aiko', name: 'Aiko (3D)', options: [
      { key: 'outfit', title: 'Outfit', items: [
        ['casual', 'Casual'], ['office', 'Office wear'], ['dress', 'Red dress'], ['bikini', 'Bikini'],
        ['swimsuit', 'Swim: one-piece swimsuit'], ['sportswim', 'Swim: sporty two-piece'], ['surf', 'Swim: surf top and shorts'],
        ['active', 'Casual: tee and leggings'], ['tracksuit', 'Casual: tracksuit'], ['jumpsuit', 'Party: satin jumpsuit'],
        ['succubus', 'Fantasy: succubus costume'],
        ['party', 'Party: violet mini dress'], ['gown', 'Classy: emerald gown'], ['sassy', 'Sassy: top and denim skirt'], ['biker', 'Sassy: biker jacket'],
        ['boss', 'Bossy: power suit'], ['executive', 'Bossy: shirt and tie'],
        ['bathrobe', 'Cosy: bathrobe'],
        ['saree', 'Traditional: saree'], ['lehenga', 'Traditional: lehenga'], ['kurti', 'Traditional: kurti and dupatta'], ['kimono', 'Traditional: kimono'],
        /* sewn by the game itself (src/games/dress.js and couture.js) on one of the bodies above */
        ['hoodie', 'Casual: cosy hoodie'], ['trench', 'Smart: trench coat'], ['winter', 'Smart: winter coat'], ['cocktail', 'Party: cocktail dress'],
        ['newyear', 'Party: New Year gown'], ['sleepwear', 'Cosy: starry pyjamas'], ['midnight', 'Cosy: midnight lounge suit'], ['silkrobe', 'Cosy: silk robe'],
        ['anarkali', 'Traditional: anarkali'], ['bridal', 'Traditional: bridal lehenga'], ['diwali', 'Festival: Diwali saree'], ['holi', 'Festival: Holi kurti'],
        ['republic', 'Festival: tricolour kurta'], ['rani', 'Fantasy: warrior queen'], ['armour', 'Fantasy: knight armour'], ['captain', 'Fantasy: sky captain'],
        ['mage', 'Fantasy: star mage'], ['snow', 'Fantasy: snow princess'], ['shinobi', 'Fantasy: shinobi'], ['cyber', 'Fantasy: neon runner'],
        ['cricket', 'Sport: cricket day']] },
      { key: 'hair', title: 'Hairstyle', items: [['long', 'Long layered'], ['bob', 'Bob cut'], ['ponytail', 'Ponytail'], ['twintails', 'Twin tails'], ['waves', 'Loose waves'], ['bun', 'Low bun']] },
      { key: 'body', title: 'Body type', items: [['curvy', 'Curvy'], ['slim', 'Slim'], ['athletic', 'Athletic']] }
    ] }
  ];
  /* body size sliders (-100..100, 0 = normal) and the two recolourable parts of each outfit: [material, built-in colour] */
  var SIZES = [['chest', 'Chest'], ['butt', 'Butt'], ['hips', 'Hips'], ['waist', 'Waist'], ['back', 'Back and shoulders'], ['thighs', 'Thighs'], ['height', 'Height']];
  var PAINT = {
    casual: [['Outfit_casual', '#fa4d80'], ['Trim_casual', '#1a47d1']], office: [['Outfit_office', '#143dbd'], ['Trim_office', '#12122e']], dress: [['Outfit_dress', '#e6082e']],
    bikini: [['Bikini_Fabric', '#00a8b3']],
    swimsuit: [['Swim_Fabric', '#1257c9']], sportswim: [['Sport_Top', '#e8462f'], ['Sport_Shorts', '#16213f']], surf: [['Surf_Top', '#0f9d8a'], ['Surf_Shorts', '#1d1d2b']],
    active: [['Active_Tee', '#f4f1ea'], ['Active_Leggings', '#3a2a6b']], jumpsuit: [['Jump_Satin', '#b3124f'], ['Jump_Belt', '#e3b04b']], succubus: [['Succ_Leather', '#3a0a18'], ['Succ_Trim', '#c0123c']], tracksuit: [['Track_Jacket', '#d9dde6'], ['Track_Pants', '#232a45']], party: [['party_m', '#7a12cc']], gown: [['gown_m', '#008f5c']], sassy: [['sassy_top', '#ffbd00'], ['sassy_denim', '#1461e0']],
    biker: [['biker_j', '#b80514'], ['biker_jeans', '#1442b8']], boss: [['boss_s', '#8f033d'], ['boss_shirt', '#fff2e6']], executive: [['exec_shirt', '#9eccff'], ['exec_tr', '#0d1757']],
    bathrobe: [['robe_w', '#ff6694'], ['robe_t', '#fff5f0']], saree: [['saree_r', '#e00024'], ['saree_blouse', '#00753d']], lehenga: [['leh_pink', '#f20075'], ['leh_choli', '#420fad']],
    kurti: [['kur_teal', '#009ead'], ['kur_orange', '#ff6600']], kimono: [['kim_k', '#5212b8'], ['kim_obi', '#ff578c']],
    /* '*' is the main cloth of a sewn outfit */
    hoodie: [['*', '#ffbccc']], trench: [['*', '#c9a878']], winter: [['*', '#8d5a3a']], cocktail: [['*', '#15121c']], newyear: [['*', '#141a4a']], sleepwear: [['*', '#9db4e6']], midnight: [['*', '#34346e']], silkrobe: [['*', '#d98fa6']], anarkali: [['*', '#0b6b52']], bridal: [['*', '#a3121f']], diwali: [['*', '#5a1a78']], holi: [['*', '#fbf8f2']], republic: [['*', '#ffffff']], rani: [['*', '#8d1730']], armour: [['*', '#1c2030']], captain: [['*', '#1f2d5c']], mage: [['*', '#333084']], snow: [['*', '#a9d8ff']], shinobi: [['*', '#2b2e42']], cyber: [['*', '#f4f7ff']], cricket: [['*', '#1f6ad6']] };
  /* the plain model under each sewn outfit, for browsers that can only use the simple viewer */
  var UNDER = { trench: 'office', winter: 'office', cocktail: 'party', bridal: 'lehenga', armour: 'jumpsuit', newyear: 'gown', sleepwear: 'tracksuit', midnight: 'tracksuit', silkrobe: 'kimono', captain: 'office', hoodie: 'tracksuit', cricket: 'tracksuit', shinobi: 'tracksuit', cyber: 'tracksuit', mage: 'tracksuit', snow: 'tracksuit', anarkali: 'tracksuit', rani: 'tracksuit', republic: 'tracksuit', holi: 'kurti', diwali: 'saree' };
  /* saved id: aiko:<outfit>:<hair>:<body>[:<sizes joined by dots>[:<colour 1 hex>[:<colour 2 hex>]]] */
  function extras(id) {
    var part = String(id).split(':'), n = String(part[4] || '').split('.'), sizes = {};
    SIZES.forEach(function (s, i) { var v = parseInt(n[i], 10); sizes[s[0]] = v ? Math.max(-100, Math.min(100, v)) : 0; });
    return { sizes: sizes, colours: [part[5], part[6]].map(function (c) { return /^[0-9a-f]{6}$/i.test(c || '') ? c.toLowerCase() : ''; }) };
  }
  function make(c, x) {
    var id = ['aiko', c.outfit, c.hair, c.body], tail = [SIZES.map(function (s) { return x.sizes[s[0]] || 0; }).join('.'), x.colours[0] || '', x.colours[1] || ''];
    if (tail[0] === '0.0.0.0.0.0.0') tail[0] = '';
    while (tail.length && !tail[tail.length - 1]) tail.pop();
    return id.concat(tail).join(':');
  }
  /* what the viewer needs for sizes and colours; can also be applied to a running character */
  function fit(c, x) {
    var morphs = {}, paint = {};
    SIZES.forEach(function (s) { if (s[0] !== 'height') morphs['body_' + s[0]] = x.sizes[s[0]] / 100; });
    morphs.body_slim = c.body === 'slim' ? 1 : 0; morphs.body_athletic = c.body === 'athletic' ? 1 : 0;
    (PAINT[c.outfit] || []).forEach(function (p, i) { if (x.colours[i]) paint[p[0]] = '#' + x.colours[i]; });
    return { morphs: morphs, paint: paint, scale: 1 + x.sizes.height / 100 * .06 };
  }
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
      var s = document.createElement('script'); s.src = BASE + 'vendor/nova-custom.js?v=6f4486eb';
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
  /* Aiko is shown by the game's own code (materials, sewn outfits, simulated cloth): vendor/aiko-live.js, made from src/games/aiko-live.js.
     If that cannot run, the simple viewer below takes over. */
  var liveP = null;
  function live() {
    if (window.MKAikoLive) return Promise.resolve();
    return liveP || (liveP = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = BASE + 'vendor/aiko-live.js?v=9bcfb9c9';
      s.onload = res; s.onerror = function () { liveP = null; rej(new Error('Character viewer failed to load')); }; document.head.appendChild(s);
    }));
  }
  function mountWardrobe(host, m, id, opts) {
    var c = choices(id), f = fit(c, extras(id));
    return live().then(function () { return window.MKAikoLive.mount(host, { outfit: c.outfit, hair: c.hair, morphs: f.morphs, paint: f.paint, scale: f.scale, base: BASE + 'models/' + m.id + '/', rev: 6 }, opts); })
      .catch(function () { host.querySelectorAll('canvas').forEach(function (x) { x.remove(); }); return mountPlain(host, m, id, opts); });
  }
  /* one file per outfit, so visitors only download the one that is worn */
  function mountPlain(host, m, id, opts) {
    var c = choices(id), hide = [], f = fit(c, extras(id));
    m.options[1].items.forEach(function (x) { if (x[0] !== c.hair) hide.push('HAIR_' + x[0] + '__all'); });
    return show(host, { type: '3d', main: (UNDER[c.outfit] || c.outfit) + '.glb', base: BASE + 'models/' + m.id + '/', rev: 6, name: 'Aiko', motion: 'file', clipFace: true, hide: hide, morphs: f.morphs, paint: f.paint, scale: f.scale,
      anims: { idle: 'Idle', listening: 'Idle', happy: 'Smile', excited: 'Jump', wink: 'Flirty', flirty: 'Flirty', spin: 'Spin', dance: 'Dance', laugh: 'Laugh', clap: 'Clap', namaste: 'Namaste', angry: 'Angry', sad: 'Sad', love: 'Blush', surprised: 'Wow', thinking: 'Think', confused: 'Think', concerned: 'Think', speaking: 'Talk', wave: 'Wave_Hello' } }, opts);
  }
  function mount(host, id, opts) {
    opts = opts || {};
    if (CUSTOM.test(id)) return mountCustom(host, id, opts);
    var m = find(id);
    return m ? mountWardrobe(host, m, id, opts) : Promise.reject(new Error('Unknown model'));
  }
  window.MKModel = { list: LIST, choices: choices, extras: extras, make: make, fit: fit, sizes: SIZES, paint: PAINT, has: function (id) { return CUSTOM.test(id) || !!find(id); }, mount: mount };
})();
