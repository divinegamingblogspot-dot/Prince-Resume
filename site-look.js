/* marketerr SITE LOOK: templates, fonts, colours and layout chosen in Admin > Site design.
   Saved in site_settings key "site_design". "original" with no overrides changes nothing.
   Loaded in <head> after themes.js. The admin page loads it too, for the list of options only. */
(function () {
  'use strict';
  if (window.MKLook) return;
  var me = document.currentScript, ROOT = me ? me.src.replace(/site-look\.js.*$/, '') : '/';

  /* id: [label, CSS family, file prefix, weights] */
  var FONTS = {
    inter: ['Inter', 'Inter,system-ui,sans-serif'], grotesk: ['Space Grotesk', '"Space Grotesk",sans-serif'], fraunces: ['Fraunces', 'Fraunces,Georgia,serif'],
    system: ['System default', 'system-ui,-apple-system,"Segoe UI",sans-serif'],
    playfair: ['Playfair Display', '"Playfair Display",serif', 'playfair-display', [400, 700]], cormorant: ['Cormorant Garamond', '"Cormorant Garamond",serif', 'cormorant-garamond', [400, 700]],
    dmserif: ['DM Serif Display', '"DM Serif Display",serif', 'dm-serif-display', [400]], dmsans: ['DM Sans', '"DM Sans",sans-serif', 'dm-sans', [400, 700]],
    sora: ['Sora', 'Sora,sans-serif', 'sora', [400, 700]], outfit: ['Outfit', 'Outfit,sans-serif', 'outfit', [400, 700]], manrope: ['Manrope', 'Manrope,sans-serif', 'manrope', [400, 700]],
    nunito: ['Nunito', 'Nunito,sans-serif', 'nunito', [400, 700]], plex: ['IBM Plex Sans', '"IBM Plex Sans",sans-serif', 'ibm-plex-sans', [400, 700]],
    mono: ['JetBrains Mono', '"JetBrains Mono",monospace', 'jetbrains-mono', [400, 700]], orbitron: ['Orbitron', 'Orbitron,sans-serif', 'orbitron', [400, 700]],
    archivo: ['Archivo', 'Archivo,sans-serif', 'archivo', [400, 700]], archivoblack: ['Archivo Black', '"Archivo Black",sans-serif', 'archivo-black', [400]],
    worksans: ['Work Sans', '"Work Sans",sans-serif', 'work-sans', [400, 700]], abril: ['Abril Fatface', '"Abril Fatface",serif', 'abril-fatface', [400]],
    baskerville: ['Libre Baskerville', '"Libre Baskerville",serif', 'libre-baskerville', [400, 700]], lora: ['Lora', 'Lora,serif', 'lora', [400, 700]],
    syne: ['Syne', 'Syne,sans-serif', 'syne', [400, 700]], poppins: ['Poppins', 'Poppins,sans-serif', 'poppins', [400, 700]]
  };

  var OPTIONS = {
    headCase: [['', 'Template default'], ['normal', 'Normal'], ['upper', 'CAPITALS']],
    radius: [['', 'Template default'], ['0', 'Square'], ['6', 'Slight'], ['14', 'Rounded'], ['26', 'Very round']],
    card: [['', 'Template default'], ['filled', 'Filled'], ['outline', 'Outline'], ['rule', 'Top line only'], ['shadow', 'Soft shadow'], ['hard', 'Hard shadow'], ['glass', 'Glass'], ['tint', 'Colour tint'], ['accent', 'Full colour'], ['gradient', 'Gradient edge'], ['neon', 'Neon edge'], ['double', 'Double line'], ['dashed', 'Dashed'], ['neu', 'Soft clay'], ['window', 'App window'], ['paper', 'Paper stack']],
    btn: [['', 'Template default'], ['pill', 'Pill'], ['square', 'Square'], ['round', 'Rounded'], ['outline', 'Outline'], ['underline', 'Underline'], ['push', '3D push'], ['gradient', 'Gradient'], ['glow', 'Glow'], ['offset', 'Hard shadow'], ['soft', 'Soft colour']],
    hero: [['', 'Template default'], ['left', 'Left aligned'], ['center', 'Centred']],
    nav: [['', 'Template default'], ['solid', 'Solid bar'], ['float', 'Floating pill'], ['line', 'Thick line'], ['clear', 'See-through'], ['color', 'Coloured bar'], ['dock', 'Dock at the bottom']],
    bg: [['', 'Template default'], ['plain', 'Plain'], ['grid', 'Grid'], ['dots', 'Dots'], ['glow', 'Colour glow'], ['stripes', 'Stripes'], ['aurora', 'Moving aurora'], ['mesh', 'Colour mesh'], ['stars', 'Night stars'], ['waves', 'Waves'], ['paper', 'Paper'], ['checker', 'Checker'], ['circuit', 'Circuit'], ['fade', 'Top to bottom fade']],
    width: [['', 'Template default'], ['narrow', 'Narrow'], ['wide', 'Wide']],
    space: [['', 'Template default'], ['tight', 'Compact'], ['airy', 'Airy']],
    size: [['90', 'Small'], ['100', 'Normal'], ['108', 'Large'], ['116', 'Extra large']],
    shape: [['', 'Template default'], ['plain', 'Plain'], ['cut', 'Cut corners'], ['ticket', 'Ticket'], ['leaf', 'Leaf'], ['arch', 'Arch'], ['tab', 'Folder tab'], ['blob', 'Organic'], ['bracket', 'Corner marks'], ['slant', 'Slanted']],
    cols: [['', 'Template default'], ['1', '1 in a row'], ['2', '2 in a row'], ['3', '3 in a row'], ['4', '4 in a row']],
    flow: [['', 'Template default'], ['grid', 'Even grid'], ['bento', 'Bento'], ['slider', 'Side scroll'], ['zigzag', 'Staircase']],
    hover: [['', 'Template default'], ['lift', 'Lift'], ['tilt', 'Tilt'], ['glow', 'Glow'], ['zoom', 'Zoom'], ['invert', 'Swap colours'], ['still', 'No movement']],
    sect: [['', 'Template default'], ['panels', 'Floating panels'], ['bands', 'Colour bands'], ['full', 'One screen each'], ['stack', 'Stacked sheets'], ['lines', 'Thin lines']],
    div: [['', 'None'], ['wave', 'Waves'], ['slant', 'Slant'], ['zig', 'Zigzag'], ['curve', 'Curve']],
    lay: [['', 'Template default'], ['split', 'Text left, box right'], ['flip', 'Box left, text right'], ['stack', 'Text on top, wide box below'], ['poster', 'Giant title'], ['full', 'Full screen'], ['behind', 'Box behind the text']],
    title: [['', 'Template default'], ['solid', 'Plain'], ['gradient', 'Gradient'], ['outline', 'Outline'], ['marker', 'Marker'], ['pop', '3D letters'], ['glow', 'Glow']],
    weight: [['', 'Template default'], ['300', 'Light'], ['500', 'Medium'], ['800', 'Heavy']],
    btnSize: [['', 'Template default'], ['small', 'Small'], ['big', 'Big'], ['xl', 'Extra big']],
    motion: [['', 'Template default'], ['fade', 'Fade in'], ['up', 'Rise up'], ['zoom', 'Zoom in'], ['flip', 'Flip up'], ['blur', 'Sharpen'], ['side', 'From the sides']],
    img: [['', 'As they are'], ['round', 'Very round'], ['gray', 'Grey, colour on hover'], ['duo', 'Accent colour tint'], ['frame', 'Photo frame'], ['tilt', 'Tilted']],
    cursor: [['', 'Normal'], ['ring', 'Ring'], ['light', 'Soft light'], ['trail', 'Sparkle trail']],
    season: [['', 'None'], ['snow', 'Snow'], ['petals', 'Petals'], ['diya', 'Diyas and sparks'], ['colour', 'Holi colours'], ['confetti', 'Confetti'], ['leaves', 'Leaves'], ['bubbles', 'Bubbles'], ['stars', 'Shooting stars']],
    bar: [['', 'Off'], ['top', 'On']]
  };

  /* sliders: [label, unit, from, to, step, value the original site has] */
  var SLIDERS = {
    hs: ['Heading size', '%', 60, 170, 5, 100], cr: ['Corner roundness', 'px', 0, 60, 2, 14], bw: ['Box border', 'px', 0, 8, 1, 1], pd: ['Room inside boxes', 'px', 8, 60, 2, 26],
    gp: ['Gap between boxes', 'px', 0, 60, 2, 16], sy: ['Space between sections', 'px', 16, 200, 4, 100], mw: ['Page width', 'px', 860, 1800, 20, 1172]
  };
  /* parts of the Home page the owner can hide or move */
  var SECTIONS = [['video', 'Intro video', '.mk-intro'], ['numbers', 'At a glance (numbers)', '.proof-strip'], ['start', 'Start with what you need', '.mk-start'], ['services', 'Services and free tools', '.tidy-section:not(.mk-intro):not(.mk-learn)'],
    ['projects', 'Projects', '.portfolio-featured'], ['learn', 'Work it out before you spend', '.mk-learn'], ['answers', 'Quick answers', '.home-faq-seo']];
  var EXTRA_PARTS = [['core', 'Interactive cube under the title', '.home-3d-wrap'], ['line', 'Small status line under the cube', '.hero-hud'], ['cta', 'Last call to action', '.cta-band', 1], ['nova', 'Nova in the corner', '#pageBot', 1]];

  /* colours: [background, card, text, accent, second accent] */
  function T(name, note, colors, o) { o.name = name; o.note = note; o.colors = colors; return o; }
  var TEMPLATES = {
    original: T('Original', 'The site as it is today', null, {}),
    swiss: T('Swiss Grid', 'White, red, big sharp type', ['#FFFFFF', '#F4F4F2', '#0A0A0A', '#C8102E', '#111111'], { head: 'archivo', body: 'inter', radius: '0', card: 'rule', btn: 'square', hero: 'left', nav: 'line', bg: 'plain' }),
    editorial: T('Editorial', 'Magazine serif, calm and centred', ['#FBF8F2', '#FFFFFF', '#1C1A17', '#8A3324', '#3D5A4A'], { head: 'playfair', body: 'lora', radius: '0', card: 'rule', btn: 'underline', hero: 'center', nav: 'solid', bg: 'plain', width: 'narrow', space: 'airy' }),
    newspaper: T('Newspaper', 'Black ink on newsprint', ['#F1EEE6', '#F8F6F0', '#111111', '#222222', '#5A4632'], { head: 'abril', body: 'baskerville', radius: '0', card: 'outline', btn: 'square', hero: 'center', nav: 'line', bg: 'plain', space: 'tight' }),
    terminal: T('Terminal', 'Green on black, developer style', ['#050805', '#0A100B', '#D6F5DC', '#3DF07A', '#E6C75A'], { head: 'mono', body: 'mono', radius: '0', card: 'outline', btn: 'square', hero: 'left', nav: 'solid', bg: 'grid' }),
    brutal: T('Neo Brutalist', 'Thick borders, hard shadows', ['#FFE95C', '#FFFFFF', '#0B0B0B', '#2435D6', '#B4231A'], { head: 'archivoblack', body: 'grotesk', radius: '0', card: 'hard', btn: 'square', hero: 'left', nav: 'line', bg: 'plain', headCase: 'upper' }),
    glass: T('Glass Aurora', 'Frosted cards over colour glow', ['#0B1020', '#151B33', '#F2F4FF', '#8EE7D2', '#C3A6FF'], { head: 'sora', body: 'outfit', radius: '26', card: 'glass', btn: 'pill', hero: 'center', nav: 'float', bg: 'glow' }),
    luxury: T('Luxury Noir', 'Black and gold, fine serif', ['#0B0A08', '#141210', '#F4EFE4', '#CBA85B', '#A88B6A'], { head: 'cormorant', body: 'manrope', radius: '0', card: 'outline', btn: 'outline', hero: 'center', nav: 'solid', bg: 'plain', headCase: 'upper', space: 'airy' }),
    pastel: T('Soft Pastel', 'Friendly, round and light', ['#FFF5F8', '#FFFFFF', '#3A2A40', '#8A4FBF', '#C2476F'], { head: 'nunito', body: 'nunito', radius: '26', card: 'shadow', btn: 'pill', hero: 'center', nav: 'float', bg: 'dots' }),
    corporate: T('Corporate Blue', 'Clean business look', ['#F6F8FB', '#FFFFFF', '#0F1B2D', '#1457C8', '#0B7285'], { head: 'plex', body: 'plex', radius: '6', card: 'shadow', btn: 'round', hero: 'left', nav: 'solid', bg: 'plain' }),
    neon: T('Cyber Neon', 'Futuristic, glowing edges', ['#07030F', '#120A22', '#F3EDFF', '#2FF3FF', '#FF5CD1'], { head: 'orbitron', body: 'outfit', radius: '6', card: 'outline', btn: 'square', hero: 'left', nav: 'line', bg: 'grid', headCase: 'upper' }),
    earth: T('Earth', 'Olive and sand, natural', ['#F2EDE0', '#FBF8EF', '#27301F', '#56692E', '#9A5327'], { head: 'dmserif', body: 'dmsans', radius: '14', card: 'filled', btn: 'pill', hero: 'left', nav: 'float', bg: 'plain' }),
    retro: T('Retro 70s', 'Warm orange and stripes', ['#FBEBCB', '#FFF6E1', '#3B2416', '#B4440F', '#1F6F6A'], { head: 'abril', body: 'worksans', radius: '14', card: 'hard', btn: 'pill', hero: 'center', nav: 'line', bg: 'stripes' }),
    minimal: T('Minimal Mono', 'Quiet, lots of white space', ['#FCFCFC', '#FFFFFF', '#161616', '#161616', '#555555'], { head: 'manrope', body: 'manrope', radius: '6', card: 'rule', btn: 'underline', hero: 'left', nav: 'solid', bg: 'plain', width: 'narrow', space: 'airy' }),
    creative: T('Creative Studio', 'Bold violet for portfolios', ['#141019', '#1F1928', '#FAF7FF', '#D4FF4F', '#B79CFF'], { head: 'syne', body: 'poppins', radius: '14', card: 'filled', btn: 'pill', hero: 'left', nav: 'float', bg: 'dots' }),
    blueprint: T('Blueprint', 'Navy drafting paper', ['#0E2A4A', '#133458', '#EAF4FF', '#FFD166', '#8ED1FF'], { head: 'grotesk', body: 'inter', radius: '6', card: 'outline', btn: 'round', hero: 'left', nav: 'solid', bg: 'grid' }),
    bento: T('Bento Tiles', 'Big and small tiles, very round', ['#EFEFF2', '#FFFFFF', '#17171C', '#4B3BE0', '#0B7A6F'], { head: 'sora', body: 'inter', radius: '26', card: 'shadow', btn: 'pill', hero: 'left', nav: 'float', bg: 'plain', flow: 'bento', hover: 'zoom', motion: 'up' }),
    windows: T('Desktop Windows', 'Every box is an app window', ['#BFE1DE', '#F7F5EF', '#14181C', '#1C3FAA', '#A3341C'], { head: 'grotesk', body: 'plex', radius: '6', card: 'window', btn: 'push', hero: 'left', nav: 'solid', bg: 'checker', sect: 'panels', hover: 'lift' }),
    clay: T('Soft Clay', 'Puffy 3D boxes and buttons', ['#E6E9F0', '#E6E9F0', '#23283A', '#5A3FD6', '#A8326B'], { head: 'nunito', body: 'nunito', radius: '26', card: 'neu', btn: 'push', hero: 'left', nav: 'float', bg: 'plain', hover: 'lift' }),
    poster: T('Giant Poster', 'Huge words, one idea at a time', ['#F4F0E6', '#FFFFFF', '#111111', '#C8330A', '#0D5C63'], { head: 'archivoblack', body: 'archivo', radius: '0', card: 'rule', btn: 'offset', hero: 'left', nav: 'clear', bg: 'plain', lay: 'poster', headCase: 'upper', motion: 'side' }),
    cosmos: T('Deep Space', 'Stars, neon edges, full screen', ['#05060F', '#0E1122', '#EEF1FF', '#8FA6FF', '#FF9BD2'], { head: 'syne', body: 'outfit', radius: '14', card: 'gradient', btn: 'glow', hero: 'left', nav: 'float', bg: 'stars', lay: 'full', title: 'gradient', hover: 'glow', motion: 'blur' }),
    royal: T('Royal India', 'Maroon, gold and palace arches', ['#FFF6E3', '#FFFBF0', '#3B0D18', '#8A1538', '#9A6A00'], { head: 'cormorant', body: 'lora', radius: '14', card: 'double', shape: 'arch', btn: 'round', hero: 'center', nav: 'color', bg: 'paper', div: 'curve', motion: 'fade', space: 'airy' }),
    comic: T('Comic Book', 'Dots, hard shadows, slanted boxes', ['#FFF8D6', '#FFFFFF', '#101010', '#C81D25', '#1552C4'], { head: 'archivoblack', body: 'poppins', radius: '6', card: 'hard', btn: 'offset', hero: 'left', nav: 'line', bg: 'dots', title: 'marker', flow: 'zigzag', hover: 'tilt', div: 'zig', headCase: 'upper' }),
    notebook: T('Notebook', 'Paper sheets and folder tabs', ['#F5F1E6', '#FFFDF6', '#2B2A33', '#205FA8', '#A23B2A'], { head: 'lora', body: 'worksans', radius: '6', card: 'paper', shape: 'tab', btn: 'soft', hero: 'left', nav: 'solid', bg: 'grid', title: 'marker', hover: 'lift' }),
    ocean: T('Ocean Waves', 'Blue layers with wavy edges', ['#EAF6FB', '#FFFFFF', '#0B2A3C', '#0B6B9A', '#0B7F6B'], { head: 'outfit', body: 'dmsans', radius: '26', card: 'tint', btn: 'pill', hero: 'left', nav: 'float', bg: 'waves', sect: 'bands', div: 'wave', motion: 'up' }),
    tickets: T('Ticket Counter', 'Ticket boxes, warm colours', ['#FFF3EA', '#FFFFFF', '#2B1712', '#B83A1B', '#0F6B66'], { head: 'syne', body: 'manrope', radius: '14', card: 'shadow', shape: 'ticket', btn: 'square', hero: 'left', nav: 'line', bg: 'plain', flow: 'grid', cols: '2', hover: 'tilt' })
  };

  /* parts of the site that can have their own template */
  var AREAS = [['home', 'Home page'], ['blog', 'Blog'], ['resume', 'Resume'], ['services', 'Services and hire pages'], ['work', 'Work and case studies'], ['games', 'Games']];
  function areaOf(p) {
    p = p.replace(/\.html$/, '');
    if (/^\/(index)?\/?$/.test(p)) return 'home';
    if (/^\/(blog|post)/.test(p)) return 'blog';
    if (/^\/(resume|experience)/.test(p)) return 'resume';
    if (/^\/(hire|landing-pages|studio|systems|start-a-project|quote-estimator|free-audit)/.test(p)) return 'services';
    if (/^\/(work|case)/.test(p)) return 'work';
    if (/^\/(play|games)/.test(p)) return 'games';
    return '';
  }

  var HEX = /^#[0-9a-f]{6}$/i;
  function own(o, k) { return typeof k === 'string' && Object.prototype.hasOwnProperty.call(o, k); }
  function listed(key, v) { return !!v && OPTIONS[key].some(function (x) { return x[0] === v; }); }

  /* template defaults + the owner's overrides, everything checked against the lists above */
  function resolve(d, path) {
    d = d || {};
    var area = areaOf(path || location.pathname), pages = d.pages || {};
    var special = own(TEMPLATES, pages[area]) ? pages[area] : '';
    var id = special || (own(TEMPLATES, d.template) ? d.template : 'original'), t = TEMPLATES[id], out = { template: id };
    /* a page area with its own template keeps that template's pure look */
    var o = special ? { size: d.size } : d;
    Object.keys(OPTIONS).forEach(function (k) { out[k] = listed(k, o[k]) ? o[k] : (t[k] || ''); });
    Object.keys(SLIDERS).forEach(function (k) { var v = Number(o[k]), S = SLIDERS[k]; out[k] = o[k] != null && o[k] !== '' && v >= S[2] && v <= S[3] ? v : (t[k] || ''); });
    ['cursor', 'season', 'bar'].forEach(function (k) { out[k] = listed(k, d[k]) ? d[k] : ''; });
    out.head = own(FONTS, o.head) ? o.head : (t.head || '');
    out.body = own(FONTS, o.body) ? o.body : (t.body || '');
    var c = t.colors;
    if (!special && o.palette === 'custom' && Array.isArray(o.colors) && o.colors.length >= 4 && o.colors.every(function (x) { return HEX.test(x); })) c = o.colors;
    out.colors = c;
    out.theme = !special && typeof o.palette === 'string' && /^theme:[a-z]+$/.test(o.palette) ? o.palette.slice(6) : '';
    if (out.theme) out.colors = null;
    return out;
  }

  function rgb(h) { var n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function lum(h) { var c = rgb(h).map(function (v) { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; }
  function colorCss(c) {
    var bg = c[0], card = c[1], text = c[2], a = c[3], a2 = c[4] || a, dark = lum(bg) < .25;
    var mix = function (p, x, y) { return 'color-mix(in srgb,' + x + ' ' + p + '%,' + y + ')'; };
    return '@media screen{html[data-mk-colors][data-prince-theme][data-prince-mode]{--theme-bg:' + bg + ';--theme-surface:' + card + ';--theme-surface-2:' + mix(6, text, card) +
      ';--theme-text:' + text + ';--theme-muted:' + mix(74, text, bg) + ';--theme-line:' + mix(18, text, bg) + ';--theme-accent:' + a + ';--theme-accent-rgb:' + rgb(a).join(',') +
      ';--theme-accent-2:' + a2 + ';--theme-button-text:' + (lum(a) > .35 ? '#0B0B0B' : '#FFFFFF') + ';color-scheme:' + (dark ? 'dark' : 'light') + '}}';
  }
  function fontCss(ids) {
    return ids.filter(function (id, i) { return own(FONTS, id) && FONTS[id][2] && ids.indexOf(id) === i; }).map(function (id) {
      var f = FONTS[id], fam = f[1].split(',')[0];
      return f[3].map(function (w) { return '@font-face{font-family:' + fam + ';font-weight:' + (f[3].length === 1 ? '100 900' : w === 400 ? '100 500' : '600 900') + ';font-display:swap;src:url(' + ROOT + 'fonts/' + f[2] + '-latin-' + w + '-normal.woff2) format("woff2")}'; }).join('');
    }).join('');
  }

  var ATTRS = ['tpl', 'colors', 'head', 'body', 'case', 'radius', 'card', 'btn', 'hero', 'nav', 'bg', 'width', 'space', 'size', 'locked', 'shape', 'cols', 'flow', 'hover', 'sect', 'div', 'lay', 'title', 'weight', 'btnsize', 'motion', 'img', 'hs', 'cr', 'bw', 'pd', 'gp', 'sy', 'mw', 'box', 'boxsize', 'boxframe', 'boxkeep', 'boxphone', 'home', 'on'];
  var design = null, base = null, preview = false, styleEl = null;
  /* a look can be put on by date: between two days of every year ("12-24") or of one year ("2027-10-20") */
  var STAY = ['visitor', 'pages', 'size', 'box', 'boxes', 'hide', 'order', 'looks', 'dates', 'edits', 'links', 'stamp', 'cursor', 'bar'];
  function inside(x, day) { var D = /^(\d{4}-)?\d\d-\d\d$/; if (!x || x.off || !x.d || !D.test(x.from || '') || !D.test(x.to || '')) return false; var a = x.from, z = x.to; if (a.length > 5 && z.length > 5) return day >= a && day <= z; day = day.slice(5); a = a.slice(-5); z = z.slice(-5); return a <= z ? day >= a && day <= z : day >= a || day <= z; }
  function dated(raw, day) { var x = raw && Array.isArray(raw.dates) ? raw.dates.filter(function (y) { return inside(y, day); })[0] : null; if (!x) return raw; var out = {}; Object.keys(x.d).forEach(function (k) { if (STAY.indexOf(k) < 0) out[k] = x.d[k]; }); STAY.forEach(function (k) { if (raw[k] !== undefined) out[k] = raw[k]; }); return out; }
  function istDay() { return new Date(Date.now() + 198e5).toISOString().slice(0, 10); }
  function take(raw) { base = raw; design = preview ? raw : dated(raw, istDay()); }

  /* the bigger stylesheet and the two extra scripts are only loaded when something in them is used */
  function sheet() { if (document.querySelector('link[data-mk-plus]')) return; var l = document.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-mk-plus', ''); l.setAttribute('blocking', 'render'); l.href = ROOT + 'look-plus.css?v=3515439f'; document.head.appendChild(l); }
  function need(file, ready) { var id = 'mk-' + file.replace(/\W.*$/, ''), e = document.getElementById(id); if (window[ready]) return Promise.resolve(window[ready]); return new Promise(function (ok, no) { if (!e) { e = document.createElement('script'); e.id = id; e.src = ROOT + file; document.head.appendChild(e); } e.addEventListener('load', function () { ok(window[ready]); }); e.addEventListener('error', no); }); }
  function isHome() { return /^\/(index(\.html)?|hi\/?(index\.html)?)?$/.test(location.pathname); }
  function pageKey() { return location.pathname.replace(/^\/|\/$|\.html$/g, '') || 'index'; }
  function boxCfg() { var b = design && (isHome() ? design.box : Object.prototype.hasOwnProperty.call(design.boxes || {}, pageKey()) ? design.boxes[pageKey()] : null); return b && typeof b === 'object' && typeof b.type === 'string' && /^[a-z][a-z0-9]{1,11}$/.test(b.type) && b.type !== 'tabs' && !(b.phone === 'tabs' && matchMedia('(max-width:900px)').matches) ? b : null; }
  /* Home only: hidden parts, their order, and what stands in place of the big box */
  function homeCss(h, set) {
    var b = boxCfg(); if (b) boxAttrs(b, set); if (!isHome()) return ''; set('home', '1'); var css = '', hide = Array.isArray(design.hide) ? design.hide : [], order = Array.isArray(design.order) ? design.order : [], pre = 'html[data-mk-home] body:not(#_):not(#__) main ';
    SECTIONS.concat(EXTRA_PARTS).forEach(function (x) { if (hide.indexOf(x[0]) > -1) css += (x[3] ? pre.replace('main ', '') : pre) + x[2] + '{display:none!important}'; });
    var known = order.filter(function (k) { return SECTIONS.some(function (x) { return x[0] === k; }); });
    if (known.length) { css += pre.trim() + '{display:flex!important;flex-direction:column}' + pre + '>*{order:90;width:100%;flex:none}' + pre + '>#home{order:0}'; SECTIONS.map(function (x) { return x[0]; }).filter(function (k) { return known.indexOf(k) < 0; }).forEach(function (k) { known.push(k); }); known.forEach(function (k, i) { css += pre + '>' + SECTIONS.filter(function (x) { return x[0] === k; })[0][2] + '{order:' + (i + 1) + '}'; }); }
    return css;
  }
  function boxAttrs(b, set) { set('box', b.type); set('boxsize', /^(s|m|l|xl)$/.test(b.size) ? b.size : 'm'); set('boxframe', /^[a-z]{2,10}$/.test(b.frame || '') ? b.frame : 'none'); set('boxkeep', b.keep ? '1' : ''); set('boxphone', /^(show|hide|tabs)$/.test(b.phone) ? b.phone : 'show'); }
  /* on other pages the show box gets a place of its own, under the title or before the end */
  function place(b) { var m = document.querySelector('main'), old = document.querySelector('mk-show'); if (old && (!b || old.getAttribute('at') !== (b.at || 'top'))) { if (window.MKHomeBox) window.MKHomeBox.clear(old.firstChild); old.remove(); old = null; } if (!b || !m) return null; if (old) return old.firstChild; var w = document.createElement('mk-show'), a = document.createElement('div'), t = b.at === 'end' ? null : m.querySelector('.inner-hero,.landing-hero,.studio-hero,section'); a.className = 'hero-feature hb'; w.setAttribute('at', b.at || 'top'); w.append(a); if (t) t.after(w); else m.append(w); return a; }
  function boxNow() { var b = boxCfg(), a = isHome() ? document.querySelector('.hero-feature') : place(b); if (!a) return; if (!b) { if (window.MKHomeBox) window.MKHomeBox.clear(a); return; } need('home-box.js?v=81141e1b', 'MKHomeBox').then(function (B) { B.mount(a, boxCfg() || b, preview); }).catch(function () { document.documentElement.removeAttribute('data-mk-box'); }); }
  /* what the owner changed by clicking on the page: colours, sizes, pictures, links, hidden parts. Words live in "Page text". */
  var touched = [], heads = new WeakMap();
  var tidy = function (t) { return String(t || '').replace(/\s+/g, ' ').trim(); }, mark = function (e) { return e.tagName.toLowerCase() + '|' + ([].filter.call(e.classList, function (c) { return !/^(reveal|visible|pro-|mk-|on$|hb$)/.test(c); })[0] || '') + '|' + tidy(e.textContent).slice(0, 18); };
  function hit(x) { var e = null; try { e = document.querySelector(x.s); } catch (er) { return null; } if (e && mark(e) === x.f) return e; var part = String(x.f || '').split('|'), all = /^[a-z][a-z0-9-]*$/.test(part[0]) ? document.querySelectorAll('main ' + part[0]) : []; for (var i = 0; i < all.length; i++) if (mark(all[i]) === x.f) return all[i]; return e && mark(e).split('|').slice(0, 2).join() === part.slice(0, 2).join() ? e : null; }
  function urlOk(u) { return typeof u === 'string' && /^(https:\/\/|\/(?!\/)|mailto:|tel:|#)[^\s"'<>]*$/.test(u); }
  function edits() {
    touched.forEach(function (t) { t(); }); touched = []; var list = design && design.edits && Array.isArray(design.edits[pageKey()]) ? design.edits[pageKey()] : [];
    list.slice(0, 200).forEach(function (x) {
      var e = hit(x); if (!e) return; var st = e.getAttribute('style'), src = e.getAttribute('src'), set2 = e.getAttribute('srcset'), h = e.getAttribute('href'); function css(k, v) { e.style.setProperty(k, v, 'important'); }
      if (HEX.test(x.bg || '')) { css('background', x.bg); } if (HEX.test(x.fg || '')) { css('color', x.fg); css('-webkit-text-fill-color', x.fg); [].forEach.call(e.querySelectorAll('*:not(.btn):not(.btn *)'), function (c) { if (x.box) { var o = c.getAttribute('style'); c.style.setProperty('color', x.fg, 'important'); touched.push(function () { if (o == null) c.removeAttribute('style'); else c.setAttribute('style', o); }); } }); }
      if (x.fs >= 50 && x.fs <= 250) { if (!heads.has(e)) heads.set(e, parseFloat(getComputedStyle(e).fontSize)); css('font-size', (heads.get(e) * x.fs / 100).toFixed(1) + 'px'); if (x.fs > 100) css('line-height', '1.15'); } if (/^(left|center|right)$/.test(x.al || '')) css('text-align', x.al); if (x.cr >= 0 && x.cr <= 80 && x.cr !== '' && x.cr != null) css('border-radius', x.cr + 'px'); if (x.pd >= 0 && x.pd <= 90 && x.pd !== '' && x.pd != null) css('padding', x.pd + 'px'); if (/^(300|400|600|800)$/.test(x.fw || '')) css('font-weight', x.fw);
      if (x.hide) { if (preview) { css('opacity', '.22'); css('outline', '2px dashed currentColor'); } else css('display', 'none'); } if (e.tagName === 'IMG' && urlOk(x.img)) { e.removeAttribute('srcset'); e.src = x.img; } if (e.tagName === 'A' && urlOk(x.href)) e.href = x.href;
      touched.push(function () { if (st == null) e.removeAttribute('style'); else e.setAttribute('style', st); if (src != null) e.setAttribute('src', src); if (set2 != null) e.setAttribute('srcset', set2); if (h != null) e.setAttribute('href', h); });
    });
  }
  /* pages the owner made, in the first list of the footer */
  function links() { var n = document.querySelector('.site-footer nav'); if (!n) return; n.querySelectorAll('a[data-mk-link]').forEach(function (a) { a.remove(); }); (design && Array.isArray(design.links) ? design.links : []).slice(0, 12).forEach(function (x) { if (!x || !urlOk(x.u) || typeof x.t !== 'string') return; var a = document.createElement('a'); a.href = x.u; a.textContent = x.t.slice(0, 40); a.setAttribute('data-mk-link', ''); n.append(a); }); }
  function late() { boxNow(); edits(); links(); }
  /* ---------- click and edit, only inside the admin preview ---------- */
  var editing = false, was = new WeakMap(), words = {}, over = null, SKIP = 'script,style,noscript,svg,.home-3d-wrap,.hb-wrap,.mk-toc,#pageBot';
  function say(t, x) { window.parent.postMessage(Object.assign({ type: t, page: pageKey() }, x), location.origin); }
  function pathOf(e) { var out = []; while (e && e.tagName !== 'MAIN' && e !== document.body) { if (e.id && !/^(part-|sec-|hft|hfp|mk-)/.test(e.id)) { out.unshift('#' + CSS.escape(e.id)); return out.join('>'); } var n = 1, p = e; while ((p = p.previousElementSibling)) if (p.tagName === e.tagName) n++; out.unshift(e.tagName.toLowerCase() + ':nth-of-type(' + n + ')'); e = e.parentElement; } return (e && e.tagName === 'MAIN' ? 'main>' : 'body>') + out.join('>'); }
  function wordsNow() { var m = document.querySelector('main'); if (!m) return; var w = document.createTreeWalker(m, 4), n; while ((n = w.nextNode())) { var o = was.get(n), k = o ? o[0] : tidy(n.data); if (o && tidy(n.data) !== o[1]) { was.delete(n); k = tidy(n.data); o = null; } if (!k) continue; if (Object.prototype.hasOwnProperty.call(words, k)) { var v = words[k]; if (tidy(n.data) !== v) { var a = /^\s*/.exec(n.data)[0], z = /\s*$/.exec(n.data)[0]; n.data = a + v + z; } was.set(n, [k, v]); } else if (o) { n.data = n.data.replace(o[1], function () { return o[0]; }); was.delete(n); } } }
  function info(e) { var c = getComputedStyle(e); return { s: pathOf(e), f: mark(e), tag: e.tagName.toLowerCase(), look: { bg: c.backgroundColor, fg: c.color, cr: parseFloat(c.borderTopLeftRadius) || 0, pd: parseFloat(c.paddingLeft) || 0 }, src: e.tagName === 'IMG' ? e.currentSrc || e.src : '', href: e.tagName === 'A' ? e.getAttribute('href') : '' }; }
  var BOXES = '.card,.inner-card,.tidy-card,.pb-card,.mx-card,.blog-card,.studio-card,.studio-step,.case-fact,.lib-item,.faq-list details,.mk-start-card,.home-link-grid>a,.hero-feature,.hq-card,.tp-card,.timeline-item,.system-flow-card,.pro-contact-card,.hf-fact,.proof-stats>div';
  function pick(ev) {
    var t = ev.target; if (!t || !t.closest || !t.closest('main') || t.closest(SKIP)) return; ev.preventDefault(); ev.stopPropagation(); if (ev.type !== 'click') return;
    var cp = document.caretPositionFromPoint ? document.caretPositionFromPoint(ev.clientX, ev.clientY) : null, rg = !cp && document.caretRangeFromPoint ? document.caretRangeFromPoint(ev.clientX, ev.clientY) : null, node = cp ? cp.offsetNode : rg ? rg.startContainer : null; if (!node || node.nodeType !== 3 || !t.contains(node) || !tidy(node.data)) { node = null; var w = document.createTreeWalker(t, 4), n; while ((n = w.nextNode())) if (tidy(n.data)) { if (t.children.length < 3) node = n; break; } }
    var el = node ? node.parentElement : t, box = t.closest(BOXES), sec = t.closest('main>section') || t.closest('section'), img = t.closest('img,picture'), o = node && was.get(node); if (img && img.tagName === 'PICTURE') img = img.querySelector('img'); if (img) el = img;
    var baked = {}; try { baked = JSON.parse((document.getElementById('mk-baked') || {}).textContent || '{}'); } catch (e) {}
    say('mk-picked', { text: node && !img ? (o ? o[0] : tidy(node.data)) : '', now: node && !img ? tidy(node.data) : '', el: info(el), link: el.closest('a') ? info(el.closest('a')) : null, box: box ? info(box) : null, sec: sec ? info(sec) : null, baked: baked, slot: !!t.closest('[data-mk],[data-mk-slot],[data-mk-link]') });
  }
  function hoverOn(ev) { if (over) over.style.outline = over.__o || ''; over = null; var t = ev.target; if (!editing || !t.closest || !t.closest('main') || t.closest(SKIP)) return; over = t; over.__o = t.style.outline; t.style.outline = '2px solid #2f7bff'; t.style.outlineOffset = '2px'; }
  function editMode(on) { if (on === editing) return; editing = on; ['click', 'mousedown', 'pointerdown', 'mouseup', 'pointerup', 'submit'].forEach(function (k) { document[on ? 'addEventListener' : 'removeEventListener'](k, pick, true); }); document[on ? 'addEventListener' : 'removeEventListener']('mouseover', hoverOn, true); document.documentElement.style.cursor = on ? 'crosshair' : ''; if (!on) hoverOn({ target: document }); }
  function today() { var n = new Date(Date.now() + 198e5).toISOString().slice(0, 10), a = design.seasonFrom, z = design.seasonTo, D = /^\d{4}-\d\d-\d\d$/; return (!D.test(a || '') || n >= a) && (!D.test(z || '') || n <= z); }
  function effects(r) { var fx = { season: r.season && (preview || today()) ? r.season : '', cursor: r.cursor, bar: r.bar }; if (!fx.season && !fx.cursor && !fx.bar) { if (window.MKLookFx) window.MKLookFx(fx); return; } var go = function () { need('look-fx.js?v=e537b95e', 'MKLookFx').then(function (f) { f(fx); }).catch(function () {}); }; if (preview || document.readyState === 'complete') go(); else addEventListener('load', function () { setTimeout(go, 400); }, { once: true }); }

  function visitorOwns() { try { return !preview && design && design.visitor !== false && localStorage.getItem('mk:ownTheme') === String(design.stamp || 0); } catch (e) { return false; } }

  function paint() {
    if (!design) return;
    var h = document.documentElement, r = resolve(design), css = '';
    ATTRS.forEach(function (a) { h.removeAttribute('data-mk-' + a); });
    function set(a, v) { if (v) h.setAttribute('data-mk-' + a, v); }
    if (design.visitor === false) set('locked', '1');
    set('tpl', r.template !== 'original' ? r.template : '');
    set('head', r.head ? '1' : ''); set('body', r.body ? '1' : '');
    set('case', r.headCase); set('radius', r.radius); set('card', r.card); set('btn', r.btn); set('hero', r.hero); set('nav', r.nav);
    set('bg', r.bg === 'plain' ? '' : r.bg); set('width', r.width); set('space', r.space); set('size', r.size && r.size !== '100' ? r.size : '');
    ['shape', 'cols', 'flow', 'hover', 'sect', 'div', 'lay', 'title', 'weight', 'motion', 'img'].forEach(function (k) { set(k, r[k]); }); set('btnsize', r.btnSize);
    var nums = ''; Object.keys(SLIDERS).forEach(function (k) { if (r[k] === '') return; set(k, '1'); nums += '--lk-' + k + ':' + (k === 'hs' ? r[k] / 100 : r[k] + 'px') + ';'; });
    if (nums) css += 'html{' + nums + '}';
    css += homeCss(h, set);
    var plus = r.template !== 'original' || nums || ['shape', 'cols', 'flow', 'hover', 'sect', 'div', 'lay', 'title', 'weight', 'motion', 'img', 'btnSize', 'card', 'btn', 'nav', 'bg', 'radius', 'headCase'].some(function (k) { return r[k]; });
    set('on', plus ? '1' : ''); if (plus || h.hasAttribute('data-mk-box')) sheet();
    effects(r);
    if (r.head) css += 'html{--look-head:' + FONTS[r.head][1] + '}';
    if (r.body) css += 'html{--look-body:' + FONTS[r.body][1] + '}';
    if (r.radius) css += 'html{--look-r:' + r.radius + 'px}';
    css += fontCss([r.head, r.body]);
    if (!visitorOwns()) {
      var theme = r.theme, mode = null;
      if (r.colors) { var dark = lum(r.colors[0]) < .25; theme = dark ? 'midnight' : 'pearl'; mode = dark ? 'night' : 'day'; css += colorCss(r.colors); set('colors', '1'); }
      if (theme) [h, document.body].forEach(function (n) {
        if (!n) return;
        n.setAttribute('data-prince-theme', theme);
        n.setAttribute('data-prince-mode', mode || (theme === 'pearl' || theme === 'cream' ? 'day' : 'night'));
      });
      else if (preview && window.PrinceTheme) { [h, document.body].forEach(function (n) { if (n) { n.setAttribute('data-prince-theme', 'cream'); n.setAttribute('data-prince-mode', 'day'); } }); }
    }
    if (!styleEl) { styleEl = document.createElement('style'); styleEl.id = 'mk-look-vars'; }
    styleEl.textContent = css; document.head.appendChild(styleEl);
  }

  window.MKLook = { fonts: FONTS, options: OPTIONS, sliders: SLIDERS, sections: SECTIONS, parts: EXTRA_PARTS, templates: TEMPLATES, areas: AREAS, lum: lum, root: ROOT, need: need, stay: STAY, inside: inside, resolve: resolve, fontCss: fontCss };
  if (/^\/admin(\.html)?\/?$/.test(location.pathname)) return;

  preview = /[?&]mkpreview=1/.test(location.search) && window.parent !== window;
  function cached() { try { return JSON.parse(localStorage.getItem('mk:look') || 'null'); } catch (e) { return null; } }

  take(cached()); paint();
  /* themes.js repaints on DOMContentLoaded; run after it */
  document.addEventListener('DOMContentLoaded', function () { paint(); late(); setTimeout(edits, 900); });
  addEventListener('load', function () { setTimeout(edits, 1600); });
  document.addEventListener('themechange', function () {
    if (!design) return;
    if (design.visitor !== false) { try { localStorage.setItem('mk:ownTheme', String(design.stamp || 0)); } catch (e) {} }
    paint();
  });

  if (preview) {
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || e.source !== window.parent || !e.data || e.data.type !== 'mk-look') return;
      var had = JSON.stringify(boxCfg() || 0); design = base = e.data.design || {}; paint(); if (had !== JSON.stringify(boxCfg() || 0)) boxNow(); words = e.data.words || {}; wordsNow(); edits(); links(); editMode(!!e.data.edit); clearTimeout(window.__mkW); window.__mkW = setTimeout(function () { wordsNow(); edits(); }, 1200); if (e.data.show) { var at = document.querySelector(e.data.show); if (at) at.scrollIntoView({ block: 'start' }); }
    });
    window.parent.postMessage({ type: 'mk-look-ready' }, location.origin);
    return;
  }

  var cfg = window.MARKETERR_SUPABASE || { url: 'https://rybdsoprmsxbbbytdhev.supabase.co', anonKey: 'sb_publishable_OnMrysIkpeO2duYWi-VJHg_kEGPHaJA' };
  fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?key=eq.site_design&select=value', { headers: { apikey: cfg.anonKey, Accept: 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rows) {
      var next = (rows && rows[0] && rows[0].value) || {};
      var changed = JSON.stringify(next) !== JSON.stringify(base || {});
      try { localStorage.setItem('mk:look', JSON.stringify(next)); } catch (e) {}
      if (!changed) return;
      var had = design && design.template;
      take(next);
      if (had) try { window.PrinceTheme && document.documentElement.setAttribute('data-prince-theme', window.PrinceTheme.get()); document.body && document.body.setAttribute('data-prince-theme', window.PrinceTheme.get()); } catch (e) {}
      paint(); if (document.readyState !== 'loading') late();
    }).catch(function () {});
})();
/* shared polish layer and Nova's site guide */
(function(){var me=document.currentScript,base=me&&me.src?me.src.replace(/site-look\.js.*/,''):'/';if(window.__mkUp)return;window.__mkUp=1;if(!document.querySelector('link[href*="uplift.css"]')){var l=document.createElement('link');l.rel='stylesheet';l.href=base+'uplift.css?v=9f7767bd';document.head.appendChild(l)}['uplift.js?v=0c055daf','nova-guide.js?v=eb8faf8e'].forEach(function(f){var e=document.createElement('script');e.src=base+f;e.async=false;document.head.appendChild(e)})})();
/* section bar for long pages, and section names written as words instead of codes */
(function(){"use strict";function words(t){t=t.replace(/^\s*\d+\s*\/\s*/,"").trim();return t===t.toUpperCase()?t.charAt(0)+t.slice(1).toLowerCase().replace(/\b(seo|ai|ux|os|faq|aurelia)\b/g,function(m){return m.toUpperCase()}).replace(/\bi\b/g,"I"):t}
function go(){var main=document.querySelector("main"),head=document.querySelector("header.inner-top,header");if(!main||!head||document.body.dataset.page==="play"||document.body.dataset.page==="photo-studio")return;
main.querySelectorAll(".inner-label").forEach(function(l){if(!(l.nextElementSibling&&l.nextElementSibling.matches("h2"))){l.textContent=words(l.textContent);if(!l.hasAttribute("role")){l.setAttribute("role","heading");l.setAttribute("aria-level","2")}}});
var names={"at a glance":"At a glance","new here? start with what you need":"Start here","services and free tools":"Services","proof over promises.":"Projects","how a paid campaign is planned, run and read.":"Ad playbook","the e-commerce metrics i read first.":"Metrics","marketing and e-commerce terms, explained.":"Glossary","find your way around.":"Explore"},list=[];
main.querySelectorAll("section").forEach(function(s,i){if(s.parentElement.closest("section"))return;var h=s.querySelector("h2")||s.querySelector(".inner-label");if(!h||s.querySelector("h1")||s.offsetHeight<80)return;var t=h.textContent.replace(/\s+/g," ").trim(),n=names[t.toLowerCase()]||t.replace(/[.:]$/,"");if(n.length>26)n=n.slice(0,24).replace(/\s\S*$/,"")+"…";if(!s.id)s.id="part-"+(i+1);list.push([s,n,t])});
if(list.length<3){list=[];main.querySelectorAll("h2").forEach(function(h){if(h.closest("nav,aside,dialog,[aria-hidden=true],.resume-document")||!h.offsetHeight)return;var t=h.textContent.replace(/\s+/g," ").trim(),n=t.replace(/[.:]$/,"");if(!t)return;if(n.length>26)n=n.slice(0,24).replace(/\s\S*$/,"")+"…";if(!h.id)h.id="part-h"+(list.length+1);list.push([h,n,t])})}
if(list.length<3)return;var nav=document.createElement("nav"),ol=document.createElement("ol"),links=[];nav.className="mk-toc";nav.setAttribute("aria-label","On this page");list.forEach(function(x){var li=document.createElement("li"),a=document.createElement("a");a.href="#"+x[0].id;a.textContent=x[1];a.title=x[2];li.appendChild(a);ol.appendChild(li);links.push(a)});nav.appendChild(ol);head.after(nav);
var tick=false;function place(){tick=false;var top=Math.max(0,Math.round(head.getBoundingClientRect().bottom)),pinned=/fixed|sticky/.test(getComputedStyle(head).position),line=(pinned?top:0)+90,on=list[0][0].getBoundingClientRect().top<line+20,cur=-1;document.documentElement.style.setProperty("--fr-top",(pinned?top:0)+"px");nav.classList.toggle("on",on);list.forEach(function(x,i){if(x[0].getBoundingClientRect().top<=line+40)cur=i});links.forEach(function(a,i){if(i===cur){if(!a.hasAttribute("aria-current")){a.setAttribute("aria-current","true");if(on)ol.scrollTo({left:a.offsetLeft-ol.clientWidth/2+a.offsetWidth/2,behavior:"smooth"})}}else a.removeAttribute("aria-current")})}
function ask(){if(!tick){tick=true;requestAnimationFrame(place)}}addEventListener("scroll",ask,{passive:true});addEventListener("resize",ask);place()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(go,60)});else setTimeout(go,60)})();
