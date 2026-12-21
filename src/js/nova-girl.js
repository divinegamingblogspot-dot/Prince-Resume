/* Nova's look: an original anime-style girl, drawn as inline SVG (no image files) from a small config object.
   The owner picks hair, eyes, skin, outfit, body type and accessory in Admin > Nova look; the saved choice (site_settings key "nova_look")
   is applied here on every page. Emotions follow #pageBot data-mood, so every Nova trigger animates her.
   Only transform/opacity animation; eyes follow the pointer; fully static under prefers-reduced-motion. */
(function () {
  'use strict';
  var HEX = /^#[0-9a-f]{6}$/i;
  var OPT = {
    hair: ['straight', 'long', 'twin', 'bob', 'ponytail', 'braids', 'buns'],
    eyeStyle: ['round', 'sharp', 'gentle'],
    body: ['petite', 'slim', 'average', 'curvy'],
    outfit: ['vest', 'jacket', 'sailor', 'hoodie', 'kimono', 'sweater'],
    pose: ['chin', 'relaxed'],
    accessory: ['clip', 'star', 'ribbon', 'catears', 'headphones', 'flower', 'none']
  };
  var DEF = { hair: 'straight', hairColor: '#41335f', eyeColor: '#a56cf2', eyeStyle: 'round', skin: '#ffe6d8', body: 'slim', outfit: 'vest', outfitColor: '#2b3560', accessory: 'ribbon', accentColor: '#ff6fa8', pose: 'relaxed', blush: true, ahoge: true, shine: true };
  var PRESETS = [
    ['Nova (default)', {}],
    ['Aqua pop', { hair: 'long', hairColor: '#2f5fd0', eyeColor: '#ff7aa8', eyeStyle: 'round', skin: '#ffe6d8', body: 'slim', outfit: 'sailor', outfitColor: '#24357a', accessory: 'ribbon', accentColor: '#3de8ff' }],
    ['Sakura idol', { hair: 'twin', hairColor: '#f58ab4', eyeColor: '#7a6cf2', eyeStyle: 'gentle', skin: '#ffe9dd', body: 'slim', outfit: 'sailor', outfitColor: '#2f3d8f', accessory: 'ribbon', accentColor: '#c77dff' }],
    ['Midnight', { hair: 'bob', hairColor: '#1d1b2e', eyeColor: '#d6405a', eyeStyle: 'sharp', skin: '#fbdccb', body: 'slim', outfit: 'kimono', outfitColor: '#7b2d5c', accessory: 'flower', accentColor: '#ff9ec2' }],
    ['Lavender dream', { hair: 'straight', hairColor: '#8f7be0', eyeColor: '#3fc4d8', eyeStyle: 'gentle', skin: '#fff0e8', body: 'slim', outfit: 'jacket', outfitColor: '#4b3fc4', accessory: 'star', accentColor: '#ffd0f0' }],
    ['Sunny', { hair: 'ponytail', hairColor: '#e9a23b', eyeColor: '#2f8fe0', eyeStyle: 'round', skin: '#f6d2b8', body: 'average', outfit: 'hoodie', outfitColor: '#ff7a59', accessory: 'headphones', accentColor: '#2b2b3c' }],
    ['Frost', { hair: 'long', hairColor: '#cfe6ff', eyeColor: '#8a6af0', eyeStyle: 'gentle', skin: '#fff0e8', body: 'slim', outfit: 'sweater', outfitColor: '#5d7bd6', accessory: 'catears', accentColor: '#ffb6d0' }],
    ['Matcha', { hair: 'buns', hairColor: '#2e9a73', eyeColor: '#f0b429', eyeStyle: 'round', skin: '#e9bf9f', body: 'petite', outfit: 'jacket', outfitColor: '#1f6f5c', accessory: 'star', accentColor: '#ffd45e' }],
    ['Classic indigo', { hair: 'long', hairColor: '#4b3fc4', eyeColor: '#4a6fe0', skin: '#ffe3d3', outfit: 'jacket', outfitColor: '#6aa6ff', accessory: 'star', accentColor: '#63e6ec' }]
  ];
  function clean(c) {
    var o = {}, k; c = c && typeof c === 'object' ? c : {};
    for (k in DEF) {
      var v = c[k], d = DEF[k];
      if (typeof d === 'boolean') o[k] = typeof v === 'boolean' ? v : d;
      else if (OPT[k]) o[k] = OPT[k].indexOf(v) > -1 ? v : d;
      else o[k] = (typeof v === 'string' && HEX.test(v)) ? v.toLowerCase() : d;
    }
    return o;
  }
  function rgb(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mix(a, b, t) { var x = rgb(a), y = rgb(b), r = '#'; for (var i = 0; i < 3; i++) { var n = Math.round(x[i] + (y[i] - x[i]) * t); r += ('0' + Math.max(0, Math.min(255, n)).toString(16)).slice(-2); } return r; }
  /* scale the x coordinates of an absolute path (M L Q C) about the centre, so body types reshape the torso */
  function sx(d, k) {
    if (k === 1) return d;
    return d.replace(/([MLQC])([^MLQCZ]*)/g, function (m, c, rest) {
      var n = rest.trim().split(/[\s,]+/).map(Number);
      for (var i = 0; i < n.length; i += 2) n[i] = +(60 + (n[i] - 60) * k).toFixed(1);
      return c + n.join(' ');
    });
  }
  var BODY = { petite: .9, slim: 1, average: 1.1, curvy: 1.2 };

  function eye(cx, side, c, uid) {
    var s = side === 'l' ? -1 : 1, cy = 67, st = c.eyeStyle, ec = c.eyeColor, dk = '#2a1634';
    var W = 11.6, top = st === 'sharp' ? 14 : st === 'gentle' ? 12.6 : 15, bot = st === 'sharp' ? 11 : 13.4, rx = 9.8, ry = st === 'sharp' ? 12 : 13.6;
    var ox = cx + s * W, f = st === 'sharp' ? [8.6, 8.4] : st === 'gentle' ? [5.4, -1.2] : [7.4, 7.2];
    var k = 1.3, wp = 'M' + (cx - W) + ' ' + cy + ' C' + (cx - W) + ' ' + (cy - top * k) + ' ' + (cx + W) + ' ' + (cy - top * k) + ' ' + (cx + W) + ' ' + cy + ' C' + (cx + W) + ' ' + (cy + bot * 1.12) + ' ' + (cx - W) + ' ' + (cy + bot * 1.12) + ' ' + (cx - W) + ' ' + cy + 'Z';
    var lid = 'M' + (cx - W - .5) + ' ' + (cy + 1) + ' C' + (cx - W - .3) + ' ' + (cy - top * k - .3) + ' ' + (cx + W + .3) + ' ' + (cy - top * k - .3) + ' ' + (cx + W + .5) + ' ' + (cy + 1);
    var lidFill = lid + ' C' + (cx + W - .6) + ' ' + (cy - top * k + 3.6) + ' ' + (cx - W + .6) + ' ' + (cy - top * k + 3.6) + ' ' + (cx - W - .5) + ' ' + (cy + 1) + 'Z';
    var streaks = '', i, an, x1, y1, x2, y2;
    for (i = 0; i < 9; i++) { an = (i / 9) * Math.PI * 2 + .3; x1 = cx + Math.cos(an) * 4.8; y1 = cy + 1.4 + Math.sin(an) * 6.4; x2 = cx + Math.cos(an) * 9; y2 = cy + 1.4 + Math.sin(an) * 11.6; streaks += 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1); }
    var cid = 'ngClip' + side + uid;
    return '<g class="eye ' + side + '"><g class="e-open">' +
      '<clipPath id="' + cid + '"><path d="' + wp + '"/></clipPath>' +
      '<path d="' + wp + '" class="white"/>' +
      '<g clip-path="url(#' + cid + ')"><g class="look">' +
        '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="' + rx + '" ry="' + ry + '" class="iris" fill="url(#ngIris' + uid + ')"/>' +
        '<path d="' + streaks + '" stroke="' + mix(ec, '#ffffff', .55) + '" stroke-width=".7" stroke-linecap="round" opacity=".32" fill="none"/>' +
        '<path d="M' + (cx - 7.6) + ' ' + (cy + 5.4) + ' Q' + cx + ' ' + (cy + ry + 1.6) + ' ' + (cx + 7.6) + ' ' + (cy + 5.4) + ' Q' + cx + ' ' + (cy + 8.4) + ' ' + (cx - 7.6) + ' ' + (cy + 5.4) + 'Z" fill="' + mix(ec, '#bff4ff', .72) + '" opacity=".62"/>' +
        '<ellipse cx="' + cx + '" cy="' + (cy + 1) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + mix(ec, '#000000', .66) + '" stroke-width="1.2"/>' +
        '<ellipse cx="' + cx + '" cy="' + (cy + 1.4) + '" rx="4.2" ry="6.2" class="pup" fill="#120a2a"/>' +
        '<path d="M' + (cx - 11) + ' ' + (cy - 2) + ' Q' + cx + ' ' + (cy - 16) + ' ' + (cx + 11) + ' ' + (cy - 2) + ' Q' + cx + ' ' + (cy - 8) + ' ' + (cx - 11) + ' ' + (cy - 2) + 'Z" fill="rgba(14,6,40,.32)"/>' +
        '<ellipse cx="' + (cx - 3.8) + '" cy="' + (cy - 4) + '" rx="3.7" ry="4.3" class="hl"/>' +
        '<ellipse cx="' + (cx + 4.2) + '" cy="' + (cy + 5.6) + '" rx="1.9" ry="1.7" class="hl"/><circle cx="' + (cx + 1.4) + '" cy="' + (cy + 2.2) + '" r=".8" class="hl"/>' +
        '<path d="M' + (cx + 6) + ' ' + (cy - 5.4) + ' l.6 1.6 1.6 .6 -1.6 .6 -.6 1.6 -.6 -1.6 -1.6 -.6 1.6 -.6Z" fill="#fff" opacity=".95"/>' +
      '</g></g>' +
      '<path d="' + lidFill + '" fill="' + dk + '"/>' +
      '<path d="' + lid + '" class="lash"/>' +
      '<path d="M' + ox + ' ' + (cy - .4) + ' Q' + (ox + s * 2.4) + ' ' + (cy - 2.6) + ' ' + (ox + s * f[0]) + ' ' + (cy - f[1]) + '" class="lash" style="stroke-width:2.2"/>' +
      '<path d="M' + (cx + s * 8.2) + ' ' + (cy - 7) + ' Q' + (cx + s * 11.6) + ' ' + (cy - 7.2) + ' ' + (cx + s * 14.2) + ' ' + (cy - 4.2) + '" class="lash" style="stroke-width:1.2"/>' +
      '<path d="M' + (cx - 8) + ' ' + (cy + bot - .8) + ' Q' + cx + ' ' + (cy + bot + 1.8) + ' ' + (cx + 8) + ' ' + (cy + bot - .8) + '" class="ink" style="stroke-width:.6;opacity:.2"/>' +
      '<path d="M' + (cx + s * 3) + ' ' + (cy + bot + 2.4) + ' l' + (s * 3.4) + ' 1.6" class="lash" style="stroke-width:.9;opacity:.8"/>' +
      '<path d="M' + (cx - 9) + ' ' + (cy - top - 2.6) + ' Q' + cx + ' ' + (cy - top - 6.2) + ' ' + (cx + 9) + ' ' + (cy - top - 2.6) + '" class="ink" style="stroke-width:.8;opacity:.36"/></g>' +
      '<path class="e-closed lash" d="M' + (cx - 9.6) + ' ' + (cy + 3.4) + ' Q' + cx + ' ' + (cy - 8.4) + ' ' + (cx + 9.6) + ' ' + (cy + 3.4) + '"/>' +
      '<path class="e-wink lash" d="M' + (cx - 9.6) + ' ' + (cy + 1) + ' Q' + cx + ' ' + (cy + 9.4) + ' ' + (cx + 9.6) + ' ' + (cy + 1) + '"/>' +
      '<path class="e-heart" fill="#ff4f79" d="M' + cx + ' ' + (cy + 12) + ' C' + (cx - 14) + ' ' + (cy + 2) + ' ' + (cx - 8) + ' ' + (cy - 10) + ' ' + cx + ' ' + (cy - 3) + ' C' + (cx + 8) + ' ' + (cy - 10) + ' ' + (cx + 14) + ' ' + (cy + 2) + ' ' + cx + ' ' + (cy + 12) + 'Z"/></g>';
  }

  /* ---- hair behind the body ---- */
  function hairBack(c) {
    var h = c.hair, mass = '<path class="hairb" fill="url(#ngHairB%U)" d="M27 62 C20 14 100 14 93 62 L94 108 Q60 122 26 108Z"/>';
    if (h === 'straight') return '<path class="hairb" fill="url(#ngHairB%U)" d="M23 58 C8 8 112 8 97 58 C104 88 105 118 101 148 L19 148 C15 118 16 88 23 58Z"/>' +
      '<g class="tailL"><path class="hairb" fill="url(#ngHairB%U)" d="M28 52 C12 64 8 106 12 148 L42 148 C38 120 40 96 44 70Z"/><path d="M19 74 C16 100 16 124 18 142" class="strand"/></g>' +
      '<g class="tailR"><path class="hairb" fill="url(#ngHairB%U)" d="M92 52 C108 64 112 106 108 148 L78 148 C82 120 80 96 76 70Z"/><path d="M101 74 C104 100 104 124 102 142" class="strand"/></g>' +
      '<path d="M40 70 C38 100 40 126 44 148 M80 70 C82 100 80 126 76 148" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="2" stroke-linecap="round"/>';
    if (h === 'long') return '<g class="tailL"><path class="hairb" fill="url(#ngHairB%U)" d="M30 50 C12 60 6 96 12 128 C16 142 24 146 30 138 C28 118 30 100 36 84Z"/><path d="M22 70 C18 92 18 112 22 130" class="strand"/></g>' +
      '<g class="tailR"><path class="hairb" fill="url(#ngHairB%U)" d="M90 50 C108 60 114 96 108 128 C104 142 96 146 90 138 C92 118 90 100 84 84Z"/><path d="M98 70 C102 92 102 112 98 130" class="strand"/></g>' + mass;
    if (h === 'twin') return '<g class="tailL"><path class="hairb" fill="url(#ngHairB%U)" d="M32 36 C8 34 0 78 8 118 C12 138 26 142 30 128 C24 104 28 74 40 54Z"/><path d="M16 60 C11 86 12 110 17 128" class="strand"/></g>' +
      '<g class="tailR"><path class="hairb" fill="url(#ngHairB%U)" d="M88 36 C112 34 120 78 112 118 C108 138 94 142 90 128 C96 104 92 74 80 54Z"/><path d="M104 60 C109 86 108 110 103 128" class="strand"/></g>' +
      '<path class="hairb" fill="url(#ngHairB%U)" d="M27 62 C20 14 100 14 93 62 L90 92 Q60 100 30 92Z"/>';
    if (h === 'bob') return '<path class="hairb" fill="url(#ngHairB%U)" d="M24 64 C18 12 102 12 96 64 C98 84 96 100 90 106 Q60 116 30 106 C24 100 22 84 24 64Z"/><path d="M30 98 Q60 108 90 98" class="strand"/>';
    if (h === 'ponytail') return '<g class="tailR"><path class="hairb" fill="url(#ngHairB%U)" d="M84 30 C112 28 120 70 110 112 C106 130 96 130 96 116 C100 90 96 64 80 50Z"/><path d="M102 56 C108 80 106 104 102 120" class="strand"/></g>' +
      '<path class="hairb" fill="url(#ngHairB%U)" d="M27 62 C20 14 100 14 93 62 L90 98 Q60 108 30 98Z"/>';
    if (h === 'braids') {
      var b = function (cls, x0, dir) { var o = '<g class="' + cls + '">'; for (var i = 0; i < 6; i++) { var y = 74 + i * 11, x = x0 + dir * (i % 2 ? 2 : -2) + dir * i * .6; o += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y + '" rx="' + (6.4 - i * .45).toFixed(1) + '" ry="7.2" class="hairb" fill="url(#ngHairB%U)" stroke="rgba(0,0,0,.18)" stroke-width=".8"/>'; } return o + '</g>'; };
      return b('tailL', 24, -1) + b('tailR', 96, 1) + '<path class="hairb" fill="url(#ngHairB%U)" d="M27 62 C20 14 100 14 93 62 L90 96 Q60 106 30 96Z"/>';
    }
    return '<path class="hairb" fill="url(#ngHairB%U)" d="M26 62 C20 14 100 14 94 62 C96 84 92 98 88 104 Q60 112 32 104 C28 98 24 84 26 62Z"/>';
  }
  function bun(c) { return c.hair === 'buns' ? '<circle cx="34" cy="22" r="10" fill="url(#ngHair%U)" class="hair"/><circle cx="86" cy="22" r="10" fill="url(#ngHair%U)" class="hair"/><path d="M29 20 Q34 15 39 20 M81 20 Q86 15 91 20" class="strand"/>' : ''; }
  function ponytie(c) { return c.hair === 'ponytail' ? '<path d="M82 31 l6 -3 l1 7 l-6 2Z" fill="' + c.accentColor + '" stroke="rgba(0,0,0,.2)" stroke-width=".6"/>' : c.hair === 'twin' ? '<path d="M20 56 L30 49 L33 54 L23 61Z" fill="' + c.accentColor + '" stroke="rgba(0,0,0,.2)" stroke-width=".6"/><path d="M100 56 L90 49 L87 54 L97 61Z" fill="' + c.accentColor + '" stroke="rgba(0,0,0,.2)" stroke-width=".6"/>' : ''; }

  /* ---- outfits (torso + arms), reshaped by body type ---- */
  function hand(p) { return '<circle cx="' + (+p[0].toFixed(1)) + '" cy="' + (p[1] + 2.4) + '" r="4.4" class="skin" fill="url(#ngSkin%U)"/>'; }
  function torso(c) {
    var k = BODY[c.body], o = c.outfit, oc = c.outfitColor, od = mix(oc, '#000000', .28), ol = mix(oc, '#ffffff', .35), S = function (d) { return sx(d, k); };
    var arm = function (cls, d, col, w) { return '<g class="arm ' + cls + '" style="transform-origin:' + (cls === 'r' ? +(60 + 22 * k).toFixed(1) : +(60 - 22 * k).toFixed(1)) + 'px 114px"><path d="' + S(d) + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/><path d="' + S(d) + '" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2.2" stroke-linecap="round" transform="translate(-1.6 -1)"/>' + hand(cls === 'r' ? [60 + 36 * k, 138] : [60 - 36 * k, 138]) + '</g>'; };
    var AL = 'M40 114 Q27 119 24 138', AR = 'M80 114 Q93 119 96 138', sk2 = mix(c.skin, '#000000', .07);
    var neck = '<path d="M53 88 L53 104 Q60 109 67 104 L67 88Z" class="skin2" fill="' + sk2 + '"/><path d="M53 96 Q60 101 67 96" fill="none" stroke="#e9b9a4" stroke-width="1.4" opacity=".7"/><path d="M53 88 L53 99 Q60 106 67 99 L67 88Z" fill="rgba(70,25,30,.2)"/>';
    var a, b, w = 9.5;
    if (o === 'jacket') {
      a = arm('l', AL, oc, w); b = arm('r', AR, oc, w);
      return a + '<path class="tee" fill="#f4f6fb" d="' + S('M43 108 L44 150 L76 150 L77 108Z') + '"/>' +
        '<path fill="' + oc + '" d="' + S('M36 150 L37 121 Q38 108 49 105 L55 108 L52 150Z') + '"/><path fill="' + oc + '" d="' + S('M84 150 L83 121 Q82 108 71 105 L65 108 L68 150Z') + '"/>' +
        '<path d="' + S('M50 105 Q60 114 70 105 L66 104 Q60 109 54 104Z') + '" fill="#fff" opacity=".95"/><path d="' + S('M52 108 L52 128 M68 108 L68 128') + '" stroke="#fff" stroke-width="1.6" stroke-linecap="round" fill="none" opacity=".85"/>' +
        '<circle cx="60" cy="133" r="7.2" class="white"/><circle cx="60" cy="133" r="7.2" fill="none" stroke="' + oc + '" stroke-width="1.2"/><text x="60" y="137" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="800" font-size="10" fill="#222">N</text>' + b + neck;
    }
    if (o === 'vest') {
      var cream = '#f6f2ee';
      a = arm('l', AL, cream, w); b = arm('r', AR, cream, w);
      return a + b + '<path fill="' + cream + '" d="' + S('M40 108 L41 150 L79 150 L80 108 Q60 102 40 108Z') + '"/>' +
        '<path fill="url(#ngVest%U)" d="' + S('M38 150 L39 116 Q40 108 50 105 L60 129 L70 105 Q80 108 81 116 L82 150Z') + '"/>' +
        '<path d="' + S('M41 118 C42 130 41 140 41 150 M79 118 C78 130 79 140 79 150') + '" stroke="rgba(0,0,0,.22)" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="' + S('M47 116 C50 124 54 130 58 140') + '" stroke="rgba(255,255,255,.12)" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
        '<path d="' + S('M50 105 L60 129 L70 105') + '" fill="none" stroke="' + ol + '" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="' + S('M39 142 L81 142 M39 145.5 L81 145.5') + '" stroke="' + ol + '" stroke-width="1.3" opacity=".75"/>' +
        '<circle cx="' + (60 - 13 * k).toFixed(1) + '" cy="131" r="3.6" fill="' + od + '" stroke="' + ol + '" stroke-width="1"/><path d="M' + (60 - 13 * k).toFixed(1) + ' 129 l.9 1.8 2 .3 -1.5 1.4 .4 2 -1.8 -1 -1.8 1 .4 -2 -1.5 -1.4 2 -.3Z" fill="#ffe9a8"/>' +
        '<path d="M60 117 l-7 -3.6 l-1.6 7 l6.4 .8Z M60 117 l7 -3.6 l1.6 7 l-6.4 .8Z" fill="' + c.accentColor + '" stroke="rgba(0,0,0,.2)" stroke-width=".6"/><circle cx="60" cy="117.4" r="2.2" fill="' + mix(c.accentColor, '#000000', .25) + '"/>' +
        neck +
        '<path d="' + S('M50 104 L60 118 L46 113 L44 107Z M70 104 L60 118 L74 113 L76 107Z') + '" fill="#fff" stroke="#d9d2cb" stroke-width=".8" stroke-linejoin="round"/>';
    }
    if (o === 'sailor') {
      a = arm('l', AL, '#f7f8ff', w); b = arm('r', AR, '#f7f8ff', w);
      return a + '<path fill="#f7f8ff" d="' + S('M40 108 L41 150 L79 150 L80 108 Q60 102 40 108Z') + '"/>' +
        '<path fill="' + oc + '" d="' + S('M46 103 L60 124 L74 103 L86 112 L60 142 L34 112Z') + '"/><path d="' + S('M47 108 L60 127 L73 108 M44 112 L60 133 L76 112') + '" stroke="#fff" stroke-width="1.3" fill="none" opacity=".9"/>' +
        '<path d="M60 124 l-9 -5 l-2 9 l8 1Z M60 124 l9 -5 l2 9 l-8 1Z" fill="' + c.accentColor + '" stroke="rgba(0,0,0,.18)" stroke-width=".7"/><circle cx="60" cy="124" r="2.6" fill="' + mix(c.accentColor, '#000000', .2) + '"/>' + b + neck;
    }
    if (o === 'hoodie') {
      a = arm('l', AL, oc, w + .6); b = arm('r', AR, oc, w + .6);
      return a + '<path d="' + S('M46 100 Q60 112 74 100 L78 108 Q60 122 42 108Z') + '" fill="' + od + '"/>' +
        '<path fill="' + oc + '" d="' + S('M37 150 L38 118 Q39 107 50 104 Q60 114 70 104 Q81 107 82 118 L83 150Z') + '"/>' +
        '<path d="' + S('M54 114 L53 128 M66 114 L67 128') + '" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><circle cx="53" cy="129.5" r="1.4" fill="#fff"/><circle cx="67" cy="129.5" r="1.4" fill="#fff"/>' +
        '<path d="' + S('M45 138 L75 138 L78 150 L42 150Z') + '" fill="' + od + '" opacity=".7"/>' + b + neck;
    }
    if (o === 'kimono') {
      a = arm('l', AL, oc, w + 2); b = arm('r', AR, oc, w + 2);
      return a + '<path fill="' + oc + '" d="' + S('M38 150 L39 118 Q40 107 51 104 L60 126 L69 104 Q80 107 81 118 L82 150Z') + '"/>' +
        '<path d="' + S('M51 104 L66 146 M69 104 L56 146') + '" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<path fill="' + od + '" d="' + S('M39 128 L81 128 L81 143 L39 143Z') + '"/><path d="' + S('M39 133 L81 133') + '" stroke="' + c.accentColor + '" stroke-width="1.2" opacity=".85"/>' +
        '<circle cx="' + (60 - 22 * k).toFixed(1) + '" cy="118" r="1.6" fill="' + ol + '" opacity=".6"/><circle cx="' + (60 + 22 * k).toFixed(1) + '" cy="118" r="1.6" fill="' + ol + '" opacity=".6"/>' + b + neck;
    }
    a = arm('l', AL, oc, w); b = arm('r', AR, oc, w);
    return a + '<path fill="' + oc + '" d="' + S('M38 150 L39 118 Q40 107 51 104 L69 104 Q80 107 81 118 L82 150Z') + '"/>' +
      '<path d="' + S('M52 112 L52 150 M60 112 L60 150 M68 112 L68 150') + '" stroke="' + od + '" stroke-width="1.3" opacity=".45"/>' +
      '<path d="' + S('M38 143 L82 143') + '" stroke="' + ol + '" stroke-width="2" opacity=".6"/>' + b +
      '<path d="M53 88 L53 104 L67 104 L67 88Z" class="skin2" fill="' + sk2 + '"/><rect x="' + (60 - 8 * k).toFixed(1) + '" y="95" width="' + (16 * k).toFixed(1) + '" height="12" rx="4" fill="' + od + '"/><path d="' + S('M53 99 L67 99 M53 103 L67 103') + '" stroke="' + oc + '" stroke-width="1" opacity=".8"/>';
  }

  /* ---- accessories ---- */
  function accBehind(c) {
    if (c.accessory !== 'catears') return '';
    var hc = 'fill="url(#ngHair%U)" class="hair"', ac = c.accentColor;
    return '<path ' + hc + ' d="M29 44 L25 12 L52 30Z"/><path fill="' + ac + '" opacity=".85" d="M31 38 L29 20 L45 31Z"/><path ' + hc + ' d="M91 44 L95 12 L68 30Z"/><path fill="' + ac + '" opacity=".85" d="M89 38 L91 20 L75 31Z"/>';
  }
  function accFront(c) {
    var a = c.accessory, ac = c.accentColor, dk = mix(ac, '#000000', .3);
    var clip = function (col) { return '<path d="M33 40 Q27 52 26 63" stroke="' + col + '" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M36 40 Q30 51 29 61" stroke="' + mix(col, '#ffffff', .6) + '" stroke-width="1" stroke-linecap="round" fill="none" opacity=".8"/>'; };
    if (a === 'clip') return '<g class="pin"><rect x="30" y="46" width="9" height="3.6" rx="1.8" fill="' + ac + '" stroke="' + dk + '" stroke-width=".7" transform="translate(0 0)"/><rect x="31" y="51.5" width="9" height="3.6" rx="1.8" fill="' + ac + '" stroke="' + dk + '" stroke-width=".7"/></g>';
    if (a === 'star') return clip(ac) + '<g class="pin"><path d="M88 32 l2.4 5.2 5.6 .7 -4.1 3.9 1 5.6 -4.9 -2.7 -4.9 2.7 1 -5.6 -4.1 -3.9 5.6 -.7Z" fill="#ffd45e" stroke="#c8932a" stroke-width=".9"/></g>';
    if (a === 'ribbon') return clip(ac) + '<g class="pin"><path d="M88 34 C78 26 76 42 86 40Z M88 34 C98 26 100 42 90 40Z" fill="' + ac + '" stroke="' + dk + '" stroke-width=".9" stroke-linejoin="round"/><circle cx="88" cy="36.5" r="3" fill="' + dk + '"/><path d="M86.5 39 L83 48 M89.5 39 L93 48" stroke="' + ac + '" stroke-width="2.6" stroke-linecap="round"/></g>';
    if (a === 'flower') { var p = ''; for (var i = 0; i < 5; i++) { var t = i * 72 * Math.PI / 180; p += '<circle cx="' + (34 + Math.sin(t) * 4.6).toFixed(1) + '" cy="' + (34 - Math.cos(t) * 4.6).toFixed(1) + '" r="3.6" fill="' + ac + '" stroke="' + dk + '" stroke-width=".6"/>'; } return '<g class="pin">' + p + '<circle cx="34" cy="34" r="2.6" fill="#ffd45e" stroke="#c8932a" stroke-width=".6"/></g>'; }
    if (a === 'headphones') return '<path d="M26 62 C22 16 98 16 94 62" fill="none" stroke="' + ac + '" stroke-width="4.2" stroke-linecap="round"/><ellipse cx="25.5" cy="66" rx="5.4" ry="9.5" fill="' + ac + '" stroke="' + dk + '" stroke-width="1"/><ellipse cx="94.5" cy="66" rx="5.4" ry="9.5" fill="' + ac + '" stroke="' + dk + '" stroke-width="1"/><ellipse cx="25" cy="66" rx="2.4" ry="5.2" fill="' + dk + '" opacity=".55"/><ellipse cx="95" cy="66" rx="2.4" ry="5.2" fill="' + dk + '" opacity=".55"/>';
    return '';
  }

  /* hair-tip colour follows the accent; very dark accents (e.g. headphones) fall back to a soft pink */
  function tipCol(ac) { var h = String(ac || '').replace('#', ''); if (h.length !== 6) return '#ff7ad9'; var l = (parseInt(h.slice(0, 2), 16) * 299 + parseInt(h.slice(2, 4), 16) * 587 + parseInt(h.slice(4, 6), 16) * 114) / 1000; return l < 90 ? '#ff7ad9' : ac; }
  function svg(cfg, uid) {
    var c = clean(cfg), u = uid || '', hc = c.hairColor, ec = c.eyeColor, sk = c.skin, L = function (s) { return s.replace(/%U/g, u); };
    var dark = mix(hc, '#000000', .45);
    var defs = '<defs>' +
      '<linearGradient id="ngIris' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(ec, '#000000', .55) + '"/><stop offset=".32" stop-color="' + mix(ec, '#000000', .06) + '"/><stop offset=".7" stop-color="' + mix(ec, '#ffffff', .28) + '"/><stop offset="1" stop-color="' + mix(ec, '#7fe8ff', .62) + '"/></linearGradient>' +
      '<linearGradient id="ngHair' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(hc, '#8f84ff', .42) + '"/><stop offset=".5" stop-color="' + hc + '"/><stop offset="1" stop-color="' + mix(hc, '#000000', .35) + '"/></linearGradient>' +
      '<linearGradient id="ngHairS' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(hc, '#000000', .1) + '"/><stop offset=".55" stop-color="' + hc + '"/><stop offset="1" stop-color="' + mix(hc, tipCol(c.accentColor), .66) + '"/></linearGradient>' +
      '<linearGradient id="ngHairB' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(hc, '#000000', .12) + '"/><stop offset="1" stop-color="' + mix(hc, '#000000', .34) + '"/></linearGradient>' +
      '<linearGradient id="ngVest' + u + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="' + mix(c.outfitColor, '#000000', .32) + '"/><stop offset=".24" stop-color="' + c.outfitColor + '"/><stop offset=".76" stop-color="' + c.outfitColor + '"/><stop offset="1" stop-color="' + mix(c.outfitColor, '#000000', .32) + '"/></linearGradient>' +
      '<linearGradient id="ngSkin' + u + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + mix(sk, '#ffffff', .3) + '"/><stop offset="1" stop-color="' + sk + '"/></linearGradient>' +
      '</defs>';
    var head = '<g class="head">' +
      (c.ahoge ? '<g class="ahoge"><path d="M60 22 C55 10 65 4 71 11" fill="none" stroke="' + hc + '" stroke-width="3" stroke-linecap="round"/></g>' : '') +
      L(accBehind(c) + bun(c)) +
      '<path class="skin" fill="url(#ngSkin' + u + ')" stroke="' + mix(sk, '#6b3a3a', .42) + '" stroke-width=".8" stroke-linejoin="round" d="M27.5 61 C27.5 39 43 32 60 32 C77 32 92.5 39 92.5 61 C92.5 76 85 90 70.5 99.5 Q60 110 49.5 99.5 C35 90 27.5 76 27.5 61Z"/>' +
      '<path d="M27 64 C28 78 38 92 48 96 Q54 98 58 98.5 C46 95 33 86 30 72Z" fill="' + mix(sk, '#000000', .1) + '" opacity=".45"/>' +
      (c.hair === 'straight' ? '' : '<ellipse cx="28.5" cy="66" rx="3.2" ry="5" class="skin" fill="url(#ngSkin' + u + ')"/><ellipse cx="91.5" cy="66" rx="3.2" ry="5" class="skin" fill="url(#ngSkin' + u + ')"/>') +
      '<path d="M30 42 Q60 58 90 42 L90 52 Q60 64 30 52Z" fill="#7a4040" opacity=".13"/><path d="M58 99 Q60 101 62 99" fill="none" stroke="' + mix(sk, '#000000', .16) + '" stroke-width=".8" opacity=".5"/>' +
      '<ellipse cx="60" cy="88" rx="9" ry="3.2" fill="' + mix(sk, '#ffffff', .4) + '" opacity=".35"/>' +
      (c.blush ? '<g class="blush"><ellipse cx="38" cy="82" rx="7.4" ry="4.2"/><ellipse cx="82" cy="82" rx="7.4" ry="4.2"/></g><path d="M34.5 79.5 l2 -3 M38 80.5 l2 -3 M41.5 81 l2 -3 M76.5 81 l2 -3 M80 80.5 l2 -3 M83.5 79.5 l2 -3" stroke="#ff6f8f" stroke-width=".9" stroke-linecap="round" opacity=".55"/>' : '<g class="blush" style="display:none"></g>') +
      eye(45, 'l', c, u) + eye(75, 'r', c, u) +
      '<path d="M59.2 76 q.8 .9 1.6 0" class="ink" style="stroke-width:.9;opacity:.55"/>' +
  /* mouths */
  '<g transform="translate(0 2.4)">' +
  '<g class="m m-smile"><path d="M53.6 79.2 Q60 80.6 66.4 79.2 Q65 87.6 60 87.6 Q55 87.6 53.6 79.2Z" fill="#b3294a"/><clipPath id="ngSm' + u + '"><path d="M53.6 79.2 Q60 80.6 66.4 79.2 Q65 87.6 60 87.6 Q55 87.6 53.6 79.2Z"/></clipPath><g clip-path="url(#ngSm' + u + ')"><ellipse cx="60" cy="87.6" rx="4.6" ry="3.4" fill="#ff8fa6"/></g><path d="M54.2 79.4 Q60 80.8 65.8 79.4 L65.4 81.6 Q60 83 54.6 81.6Z" fill="#fff"/><path class="ink" d="M52.4 78.4 Q53.2 80.6 54 81.6 M67.6 78.4 Q66.8 80.6 66 81.6" style="stroke-width:1"/><path class="ink" d="M53.2 79 Q60 81 66.8 79 Q65.4 88.6 60 88.6 Q54.6 88.6 53.2 79Z" style="stroke-width:1.4;stroke-linejoin:round"/><path d="M55.6 79.8 l.9 2 l.9 -2Z" fill="#fff" stroke="#3a2430" stroke-width=".35"/><path class="ink" d="M51.4 77.4 l-1.4 -1 M68.6 77.4 l1.4 -1" style="stroke-width:1"/></g>' +
  '<g class="m m-open"><clipPath id="ngMo' + u + '"><path d="M51.4 77.6 Q60 79.8 68.6 77.6 Q66.8 91.4 60 91.4 Q53.2 91.4 51.4 77.6Z"/></clipPath><path d="M51.4 77.6 Q60 79.8 68.6 77.6 Q66.8 91.4 60 91.4 Q53.2 91.4 51.4 77.6Z" fill="#a8233f"/><g clip-path="url(#ngMo' + u + ')"><ellipse cx="60" cy="90" rx="6" ry="4.4" fill="#ff8fa6"/><path d="M60 85.6 L60 90" stroke="#e8627f" stroke-width=".6"/></g><path d="M52.4 78.2 Q60 80.2 67.6 78.2 L67 80.6 Q60 82.4 53 80.6Z" fill="#fff"/><path d="M51.4 77.6 Q60 79.8 68.6 77.6 Q66.8 91.4 60 91.4 Q53.2 91.4 51.4 77.6Z" fill="none" stroke="#3a1a28" stroke-width="1.5" stroke-linejoin="round"/><path d="M50.6 77 l-1.3 -1.3 M69.4 77 l1.3 -1.3" class="ink" style="stroke-width:1"/></g>' +
  '<g class="m m-tongue"><path d="M53 78.5 Q60 86 67 78.5" class="ink" style="stroke-width:2.1"/><path d="M60 83 Q61 90 66 88.5 Q67.6 84 64 82Z" fill="#ff8fa6" stroke="#3a2430" stroke-width="1.4"/></g>' +
  '<g class="m m-o"><ellipse cx="60" cy="82" rx="3.6" ry="5" fill="#8a1f45" stroke="#3a2430" stroke-width="1.8"/></g>' +
  '<g class="m m-flat"><path class="ink" d="M55.5 81 L64.5 81"/></g>' +
  '<g class="m m-talk"><ellipse cx="60" cy="81" rx="4.6" ry="4" fill="#8a1f45" stroke="#3a2430" stroke-width="1.8"/></g>' +
  '<g class="m m-smile2"><path d="M52.6 79 Q60 82 67.4 79 Q65.6 90.4 60 90.4 Q54.4 90.4 52.6 79Z" fill="#b3294a"/><path d="M53.4 79.4 Q60 82.2 66.6 79.4 L66 82.4 Q60 84.2 54 82.4Z" fill="#fff"/><ellipse cx="60" cy="88.6" rx="4.8" ry="2.8" fill="#ff8fa6"/><path class="ink" d="M52.6 79 Q60 82 67.4 79 Q65.6 90.4 60 90.4 Q54.4 90.4 52.6 79Z" style="stroke-width:1.5;stroke-linejoin:round"/></g>' +
  '<g class="m m-wavy"><path class="ink" d="M52 81 q3 -4 6 0 t6 0 t6 0"/></g>' +
  '<g class="m m-sad"><path class="ink" d="M54.5 83 Q60 77.5 65.5 83"/></g>' +
  '</g>' +
  /* bangs: side-swept with strand detail, long face-framing locks */
      '<path class="hair" fill="url(#ngHair' + u + ')" d="M25 66 C18 20 102 20 95 66 C94 52 92 44 88 39 C85 48 79 51 73 51 C70 46 65 42 58 40 C55 45 48 50 41 51 C35 49 31 45 29 39 C26 46 25 55 25 66Z"/>' +
      '<path d="M52 28 C46 34 42 42 41 50 M70 28 C76 34 80 42 82 48" class="strand"/>' +
      '<path class="hair" fill="url(#ngHair' + u + ')" d="M55.6 40 C55.8 48 57 54 58.8 58.6 C59.8 52 60 46 60.2 40Z"/><path class="hair" fill="url(#ngHair' + u + ')" d="M60.6 40 C61 47 62 52 63.8 56 C64.4 51 64.6 45 64.6 40Z"/><path d="M31 40 C28 47 27.5 54 29 60 M89 40 C92 47 92.5 54 91 60" fill="none" stroke="' + mix(hc, '#ffffff', .5) + '" stroke-width=".8" stroke-linecap="round" opacity=".4"/>' +
      (c.hair === 'straight' ? '<path class="hair" fill="url(#ngHair' + u + ')" d="M43 40 C43.4 45 44.4 49 46.6 51.6 C47.6 47 48.6 43 50 38Z"/><path class="hair" fill="url(#ngHair' + u + ')" d="M71 40 C71 45 70 49 68 51 C67 47 66.4 43 65.4 38Z"/>' +
        '<path d="M44 26 C38 32 34 40 33 50 M60 24 C56 32 50 40 47 46 M64 25 C68 32 74 38 77 44 M84 32 C86 38 87 44 87 52" fill="none" stroke="rgba(0,0,0,.16)" stroke-width="1" stroke-linecap="round"/>' : '') +
      (c.shine ? '<path d="M37 38 C48 30 72 30 83 38" fill="none" stroke="' + mix(hc, '#ffffff', .7) + '" stroke-width="4" stroke-linecap="round" opacity=".3"/><path d="M43 35 C51 30 69 30 77 35" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".5"/>' : '') +
      (c.hair === 'straight' ?
        '<path class="hair" fill="url(#ngHairS' + u + ')" d="M26 60 C17 84 16 114 20 146 C28 150 38 144 37 136 C35 110 38 86 33 62Z"/><path class="hair" fill="url(#ngHairS' + u + ')" d="M94 60 C103 84 104 114 100 146 C92 150 82 144 83 136 C85 110 82 86 87 62Z"/><path d="M26 84 C23 108 24 128 27 142 M94 84 C97 108 96 128 93 142" class="strand"/><path d="M30 76 C28 98 30 120 31 134 M90 76 C92 98 90 120 89 134" fill="none" stroke="' + mix(hc, '#ffffff', .6) + '" stroke-width="1.6" stroke-linecap="round" opacity=".3"/>' :
        '<path class="hair" fill="url(#ngHairS' + u + ')" d="M27 64 C23 78 24 96 30 112 C34 100 34 84 33 66Z"/><path class="hair" fill="url(#ngHairS' + u + ')" d="M93 64 C97 78 96 96 90 112 C86 100 86 84 87 66Z"/>') +
      '<path class="hair" fill="url(#ngHair' + u + ')" d="M28.5 58 C26.6 74 29 90 36.5 103 C37.6 93 35.4 78 35 61Z"/><path class="hair" fill="url(#ngHair' + u + ')" d="M91.5 58 C93.4 74 91 90 83.5 103 C82.4 93 84.6 78 85 61Z"/><path d="M30.6 66 C30.6 78 32.4 90 35 97 M89.4 66 C89.4 78 87.6 90 85 97" fill="none" stroke="rgba(255,255,255,.28)" stroke-width=".9" stroke-linecap="round"/><path d="M35 38 C47 28 73 28 85 38" fill="none" stroke="' + mix(hc, '#ffffff', .55) + '" stroke-width="2.6" stroke-linecap="round" opacity=".28"/>' +
      L(accFront(c)) + ponytie(c) +
      '<path class="brow l" style="stroke:' + dark + ';stroke-width:1.25;opacity:.72" d="M36 49.6 Q44 44.6 52.2 47"/><path class="brow r" style="stroke:' + dark + ';stroke-width:1.25;opacity:.72" d="M67.8 47 Q76 44.6 84 49.6"/>' +
      '</g>';
    var sleeve = c.outfit === 'vest' || c.outfit === 'sailor' ? (c.outfit === 'vest' ? '#f6f2ee' : '#f7f8ff') : c.outfitColor, so = mix(sleeve, '#000000', .14), skd = mix(sk, '#000000', .16);
    var chinArm = '<g class="chin"><path d="M40 114 Q26 126 28 144" fill="none" stroke="' + sleeve + '" stroke-width="9.6" stroke-linecap="round"/><path d="M31 145 Q31 126 47 104" fill="none" stroke="' + so + '" stroke-width="9.4" stroke-linecap="round"/><path d="M31 145 Q31 126 47 104" fill="none" stroke="' + sleeve + '" stroke-width="8.2" stroke-linecap="round"/><path d="M35 150 Q35 128 49 107" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="2.6" stroke-linecap="round"/><path d="M41.5 108.6 l8.4 -5.6" stroke="' + so + '" stroke-width="1.6" stroke-linecap="round"/></g>';
    var fing = ''; for (var fi = 0; fi < 4; fi++) fing += '<ellipse cx="' + (46.2 + fi * 4.1) + '" cy="' + (95.6 - (fi === 1 || fi === 2 ? .7 : 0)) + '" rx="2.35" ry="4.3" fill="url(#ngSkin' + u + ')" stroke="' + skd + '" stroke-width=".7"/><path d="M' + (45.4 + fi * 4.1) + ' 93.2 q.8 -.9 1.6 0" stroke="#fff" stroke-width=".6" fill="none" opacity=".6"/>';
    var chin = '<g class="chin"><path d="M43.6 99 C43 94.6 46.4 92 52 92 C57.6 92 60.8 94.6 60.4 99 C60 103.6 55.4 106 50 106 C46 106 44 102.8 43.6 99Z" fill="' + mix(sk, '#000000', .04) + '" stroke="' + skd + '" stroke-width=".8"/>' + fing +
      '<path d="M44.4 100.6 C46 103.2 50 104 53.4 102.6" fill="none" stroke="' + skd + '" stroke-width=".8" stroke-linecap="round"/><path d="M43.6 99.6 C43 102 44.6 104.4 47.6 104.8" fill="url(#ngSkin' + u + ')" stroke="' + skd + '" stroke-width=".7"/></g>';
    var body = '<svg class="ng pose-' + c.pose + '" viewBox="0 0 120 150" role="img" aria-label="Nova, the site assistant" xmlns="http://www.w3.org/2000/svg" style="--hl:' + mix(hc, '#ffffff', .45) + '">' + defs + L(hairBack(c)) + L(torso(c)) + L(chinArm) + head + L(chin);
    return body + FXSVG;
  }
  var FXSVG = /* effects */
  '<g class="fx fx-heart"><g><path fill="#ff4f79" d="M100 40 c-6 -5 -2 -11 0 -8 c2 -3 6 3 0 8Z"/></g><g><path fill="#ff7aa0" d="M16 46 c-5 -4 -2 -9 0 -6 c2 -3 5 2 0 6Z"/></g></g>' +
  '<g class="fx fx-dots"><g><circle cx="92" cy="30" r="2.4" fill="currentColor"/></g><g style="animation-delay:.2s"><circle cx="100" cy="24" r="2.8" fill="currentColor"/></g><g style="animation-delay:.4s"><circle cx="109" cy="16" r="3.3" fill="currentColor"/></g></g>' +
  '<g class="fx fx-bang"><path d="M104 14 l3 14 M104 33 l0 3" stroke="#ff5a6a" stroke-width="4" stroke-linecap="round"/></g>' +
  '<g class="fx fx-q"><text x="98" y="30" font-size="26" font-weight="800" font-family="Space Grotesk,sans-serif" fill="#8a6af0">?</text></g>' +
  '<g class="fx fx-sweat"><path d="M100 50 q-6 10 0 13 q6 -3 0 -13Z" fill="#7fd6ff" stroke="#3b8fc4" stroke-width="1.2"/></g>' +
  '<g class="fx fx-spark"><g><path d="M14 28 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" fill="#ffd45e"/></g><g><path d="M104 22 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6Z" fill="#fff4b0" stroke="#e8b830" stroke-width=".6"/></g></g>' +
  '</svg>';
  var CSS = '#pageBot .bot-character>*:not(.ng){display:none!important}' +
  '#pageBot .bot-character{animation:none!important;width:100%!important;height:100%!important;left:0!important;right:0!important;bottom:0!important;transform:none!important}' +
  '#pageBot .bot-shadow{display:block!important}' +
  '.ng{position:absolute;left:50%;bottom:0;width:92px;height:115px;margin-left:-46px;overflow:visible;pointer-events:none;transform-origin:50% 95%;animation:ngFloat 4s ease-in-out infinite}' +
  '.ng *{transform-box:fill-box}' +
  '.ng .strand{fill:none;stroke:var(--hl,#8f84ff);stroke-width:1.1;stroke-linecap:round;opacity:.55}.ng .lash{fill:none;stroke:#2a1a3a;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}.ng .ink{fill:none;stroke:#3a2430;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}' +
  '.ng .white{fill:#fff}' +
  '.ng .blush{opacity:.5;transition:opacity .3s}.ng .blush ellipse{fill:#ff8fa6}' +
  '.ng .hl{fill:#fff}' +
  /* groups that swap per mood */
  '.ng .e-closed,.ng .e-heart,.ng .e-wink,.ng .m,.ng .fx,.ng .a2{display:none}.ng .m-smile{display:block}' +
  '.ng .look{transform:translate(var(--lx,0px),var(--ly,0px));transition:transform .12s linear}' +
  '.ng .eye .e-open{transform-origin:50% 55%}.ng.blink .eye .e-open{animation:ngBlink .2s 1}' +
  '.ng .head{transform-origin:50% 100%}.ng.nod .head{animation:ngNod 1.4s ease-in-out 1}' +
  '.ng .ahoge{transform-origin:50% 100%}.ng.wig .ahoge{animation:ngAhoge 1.1s ease-in-out 1}' +
  '.ng .tailL{transform-origin:100% 0}.ng .tailR{transform-origin:0 0}.ng.wig .tailL{animation:ngSway 1.6s ease-in-out 1}.ng.wig .tailR{animation:ngSway 1.6s ease-in-out 1 reverse}' +
  '.ng .pin{transform-origin:50% 50%}.ng.wig .pin{animation:ngTwinkle 1.2s ease-in-out 1}' +
  '.ng .arm{transform-box:view-box}.ng .arm.r{transform-origin:82px 114px}.ng .arm.l{transform-origin:38px 114px}' +
  '#pageBot.ng-wave .ng .arm.r{animation:ngWave 1.2s ease-in-out 3}' +
  '#pageBot:hover .ng .arm.r{animation:ngWave 1.2s ease-in-out 2}' +
  '.ng .brow{fill:none;stroke:#2c2480;stroke-width:1.9;stroke-linecap:round;transition:transform .25s}' +
  '[data-mood="thinking"] .ng .chin{display:block}[data-mood="thinking"] .ng .arm.l{display:none}.ng .chin{display:none}.ng.pose-chin .chin{display:block}.ng.pose-chin .arm.l{display:none}' +
  '[data-mood="wink"] .ng.pose-chin .chin,[data-mood="surprised"] .ng.pose-chin .chin,[data-mood="love"] .ng.pose-chin .chin,[data-mood="excited"] .ng.pose-chin .chin{display:none}[data-mood="wink"] .ng.pose-chin .arm.l,[data-mood="surprised"] .ng.pose-chin .arm.l,[data-mood="love"] .ng.pose-chin .arm.l,[data-mood="excited"] .ng.pose-chin .arm.l{display:block}' +
  '@media(min-width:700px){#pageBot .ng{width:136px;height:170px;left:auto;right:-4px;margin-left:0}#pageBot.nova-open .ng{width:98px;height:122px;right:8px}}' +
  /* ---- moods ---- */
  '[data-mood="happy"] .ng .m-smile,[data-mood="idle"] .ng .m-open,[data-mood="surprised"] .ng .m-smile,[data-mood="love"] .ng .m-smile,[data-mood="wink"] .ng .m-smile,[data-mood="excited"] .ng .m-smile,[data-mood="thinking"] .ng .m-smile,[data-mood="speaking"] .ng .m-smile,[data-mood="confused"] .ng .m-smile,[data-mood="concerned"] .ng .m-smile,[data-mood="listening"] .ng .m-smile{display:none}' +
  '[data-mood="happy"] .ng .m-open{display:block}[data-mood="idle"] .ng .m-smile{display:block}' +
  /* wink */
  '[data-mood="wink"] .ng .m-tongue{display:block}[data-mood="wink"] .ng .eye.r .e-open{display:none}[data-mood="wink"] .ng .eye.r .e-wink{display:block}[data-mood="wink"] .ng .head{transform:rotate(-5deg);animation:none}' +
  /* surprised */
  '[data-mood="surprised"] .ng .m-o{display:block}[data-mood="surprised"] .ng .eye .e-open{transform:scale(1.14);animation:none}[data-mood="surprised"] .ng .pup{transform:scale(.7);transform-origin:center}[data-mood="surprised"] .ng .brow{transform:translateY(-5px)}[data-mood="surprised"] .ng .fx-bang{display:block;animation:ngPop .5s ease-out both}[data-mood="surprised"] .ng{animation:ngHop .5s ease-out 1}' +
  /* love */
  '[data-mood="love"] .ng .eye .e-open{display:none}[data-mood="love"] .ng .eye .e-heart{display:block;animation:ngBeat .8s ease-in-out 5}[data-mood="love"] .ng .m-open{display:block}[data-mood="love"] .ng .m-smile{display:none}[data-mood="love"] .ng .blush{opacity:.8}[data-mood="love"] .ng .fx-heart{display:block}' +
  /* thinking */
  '[data-mood="thinking"] .ng .m-flat{display:block}[data-mood="thinking"] .ng .look{--lx:4px;--ly:-4px}[data-mood="thinking"] .ng .head{transform:rotate(4deg);animation:none}[data-mood="thinking"] .ng .brow.r{transform:translateY(-4px) rotate(-8deg)}[data-mood="thinking"] .ng .fx-dots{display:block}[data-mood="thinking"] .ng .fx-dots g{animation:ngDots 1.2s 4}' +
  /* speaking */
  '[data-mood="speaking"] .ng .m-talk{display:block;animation:ngTalk .28s ease-in-out infinite alternate;transform-origin:50% 30%}' +
  /* listening */
  '[data-mood="listening"] .ng .m-smile2{display:block}[data-mood="listening"] .ng .head{transform:rotate(-4deg);animation:none}' +
  /* excited */
  '[data-mood="excited"] .ng .e-open{display:none}[data-mood="excited"] .ng .eye .e-closed{display:block}[data-mood="excited"] .ng .m-open{display:block}[data-mood="excited"] .ng .m-smile{display:none}[data-mood="excited"] .ng .fx-spark{display:block}[data-mood="excited"] .ng .arm.r,[data-mood="excited"] .ng .arm.l{animation:ngWave .9s ease-in-out infinite}[data-mood="excited"] .ng .arm.l{animation-name:ngWaveL}[data-mood="excited"] .ng{animation:ngBounce .5s ease-in-out infinite}' +
  /* confused */
  '[data-mood="confused"] .ng .m-wavy{display:block}[data-mood="confused"] .ng .brow.l{transform:translateY(-4px) rotate(10deg)}[data-mood="confused"] .ng .brow.r{transform:translateY(1px) rotate(8deg)}[data-mood="confused"] .ng .head{transform:rotate(7deg);animation:none}[data-mood="confused"] .ng .fx-q{display:block;animation:ngPop .6s ease-out both}[data-mood="confused"] .ng .look{--lx:-3px}' +
  /* concerned */
  '[data-mood="concerned"] .ng .m-sad{display:block}[data-mood="concerned"] .ng .brow.l{transform:translateY(-2px) rotate(-14deg)}[data-mood="concerned"] .ng .brow.r{transform:translateY(-2px) rotate(14deg)}[data-mood="concerned"] .ng .fx-sweat{display:block;animation:ngDrip 1.6s ease-in infinite}' +
  '[data-mood="wink"] .ng .fx-spark{display:block}' +
  '[data-mood="love"] .ng .fx-heart g{animation:ngRise 1.6s ease-out 2}[data-mood="love"] .ng .fx-heart g:nth-child(2){animation-delay:.6s}' +
  '[data-mood="excited"] .ng .fx-spark g,[data-mood="wink"] .ng .fx-spark g{animation:ngTwinkle .8s ease-in-out 3}[data-mood="excited"] .ng .fx-spark g:nth-child(2),[data-mood="wink"] .ng .fx-spark g:nth-child(2){animation-delay:.3s}' +
  '@keyframes ngFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}' +
  '@keyframes ngBlink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.08)}}' +
  '@keyframes ngNod{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(1.2deg)}}' +
  '@keyframes ngAhoge{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(7deg)}}' +
  '@keyframes ngSway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}' +
  '@keyframes ngTwinkle{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.25);opacity:.75}}' +
  '@keyframes ngWave{0%,100%{transform:rotate(0)}15%,45%,75%{transform:rotate(-95deg)}30%,60%,90%{transform:rotate(-125deg)}}@keyframes ngWaveL{0%,100%{transform:rotate(0)}15%,45%,75%{transform:rotate(95deg)}30%,60%,90%{transform:rotate(125deg)}}' +
  '@keyframes ngBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.18)}}' +
  '@keyframes ngDots{0%,100%{opacity:.25}50%{opacity:1}}' +
  '@keyframes ngTalk{from{transform:scaleY(.45)}to{transform:scaleY(1.15)}}' +
  '@keyframes ngBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}' +
  '@keyframes ngHop{0%{transform:translateY(0)}40%{transform:translateY(-10px)}100%{transform:translateY(0)}}' +
  '@keyframes ngPop{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}' +
  '@keyframes ngRise{0%{transform:translateY(8px) scale(.6);opacity:0}30%{opacity:1}100%{transform:translateY(-16px) scale(1);opacity:0}}' +
  '@keyframes ngDrip{0%{transform:translateY(-3px);opacity:0}30%{opacity:1}100%{transform:translateY(10px);opacity:0}}' +
  '@media(prefers-reduced-motion:reduce){.ng,.ng *{animation:none!important;transition:none!important}}';

  window.NovaLook = { defaults: DEF, options: OPT, presets: PRESETS, clean: clean, svg: svg, css: function () { return CSS; } };

  function injectCss() { if (document.getElementById('nova-girl-style')) return; var st = document.createElement('style'); st.id = 'nova-girl-style'; st.textContent = CSS; document.head.append(st); }
  window.NovaLook.injectCss = injectCss;

  var root = document.getElementById('pageBot'), chara = root && root.querySelector('.bot-character'), svgE = null;
  if (!chara || chara.querySelector('.ng')) return;
  injectCss();
  function mount(cfg) { var o = chara.querySelector('.ng'); if (o) o.remove(); chara.insertAdjacentHTML('beforeend', svg(cfg)); svgE = chara.querySelector('.ng'); }
  var KEY = 'mk:nova', cur = null, cached = null;
  try { cached = JSON.parse(localStorage.getItem(KEY) || 'null'); if (cached && cached.v) cur = clean(cached.v); } catch (e) { cached = null; }
  mount(cur);
  /* the owner's saved look (Admin > Nova look): applied from a short local cache, refreshed in the background */
  var S = window.MARKETERR_SUPABASE;
  if (S && S.url && S.anonKey && !(cached && cached.t && Date.now() - cached.t < 300000) && window.fetch) {
    fetch(S.url.replace(/\/$/, '') + '/rest/v1/site_settings?select=value&key=eq.nova_look', { headers: { apikey: S.anonKey, Authorization: 'Bearer ' + S.anonKey } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        if (!rows) return;
        var v = rows[0] && rows[0].value ? clean(rows[0].value) : null;
        try { if (v) localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); else localStorage.removeItem(KEY); } catch (e) {}
        if (JSON.stringify(clean(v)) !== JSON.stringify(clean(cur))) { cur = v; mount(v); }
      }).catch(function () {});
  }
  root.style.color = root.style.color || 'var(--theme-text,#333)';
  if (!root.dataset.mood) root.dataset.mood = 'idle';

  /* a little life without a permanent animation loop: short one-shot animations on a timer (SVG animations force layout every frame, so none run forever) */
  var lifeT, idleMoods = { idle: 1, happy: 1 };
  function life() {
    if (!document.hidden && idleMoods[root.dataset.mood || 'idle']) {
      svgE.classList.add('blink'); setTimeout(function () { svgE.classList.remove('blink'); }, 260);
      if (Math.random() < .45) { var k = Math.random() < .5 ? 'wig' : 'nod'; svgE.classList.add(k); setTimeout(function () { svgE.classList.remove(k); }, 1800); }
    }
    lifeT = setTimeout(life, 2800 + Math.random() * 3200);
  }
  if (!window.matchMedia('(prefers-reduced-motion:reduce)').matches) lifeT = setTimeout(life, 2200);
  /* temporary moods fall back to idle so nothing animates forever */
  var revT, temp = { wink: 1, surprised: 1, love: 1, excited: 1, confused: 1, concerned: 1, speaking: 1, listening: 1 };
  new MutationObserver(function () { clearTimeout(revT); var m = root.dataset.mood; if (temp[m]) revT = setTimeout(function () { if (temp[root.dataset.mood]) { root.dataset.mood = 'idle'; if (root.dataset.expression) root.dataset.expression = 'idle'; } }, m === 'speaking' ? 2600 : 3800); }).observe(root, { attributes: true, attributeFilter: ['data-mood'] });
  /* wave hello once */
  root.classList.add('ng-wave'); setTimeout(function () { root.classList.remove('ng-wave'); }, 3600);
  /* eyes follow the pointer (desktop, cheap: one rAF-throttled handler) */
  var fine = window.matchMedia('(pointer:fine)').matches, reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches, ticking = false, px = 0, py = 0;
  if (fine && !reduce) document.addEventListener('pointermove', function (e) {
    px = e.clientX; py = e.clientY; if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false; var r = svgE.getBoundingClientRect(); if (!r.width) return;
      var dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .45), d = Math.max(60, Math.hypot(dx, dy));
      svgE.style.setProperty('--lx', (dx / d * 3.2).toFixed(2) + 'px'); svgE.style.setProperty('--ly', (dy / d * 3.2).toFixed(2) + 'px');
    });
  }, { passive: true });
})();
