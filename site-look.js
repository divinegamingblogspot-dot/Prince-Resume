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
    card: [['', 'Template default'], ['filled', 'Filled'], ['outline', 'Outline'], ['rule', 'Top line only'], ['shadow', 'Soft shadow'], ['hard', 'Hard shadow'], ['glass', 'Glass']],
    btn: [['', 'Template default'], ['pill', 'Pill'], ['square', 'Square'], ['round', 'Rounded'], ['outline', 'Outline'], ['underline', 'Underline']],
    hero: [['', 'Template default'], ['left', 'Left aligned'], ['center', 'Centred']],
    nav: [['', 'Template default'], ['solid', 'Solid bar'], ['float', 'Floating pill'], ['line', 'Thick line']],
    bg: [['', 'Template default'], ['plain', 'Plain'], ['grid', 'Grid'], ['dots', 'Dots'], ['glow', 'Colour glow'], ['stripes', 'Stripes']],
    width: [['', 'Template default'], ['narrow', 'Narrow'], ['wide', 'Wide']],
    space: [['', 'Template default'], ['tight', 'Compact'], ['airy', 'Airy']],
    size: [['90', 'Small'], ['100', 'Normal'], ['108', 'Large'], ['116', 'Extra large']]
  };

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
    blueprint: T('Blueprint', 'Navy drafting paper', ['#0E2A4A', '#133458', '#EAF4FF', '#FFD166', '#8ED1FF'], { head: 'grotesk', body: 'inter', radius: '6', card: 'outline', btn: 'round', hero: 'left', nav: 'solid', bg: 'grid' })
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

  var ATTRS = ['tpl', 'colors', 'head', 'body', 'case', 'radius', 'card', 'btn', 'hero', 'nav', 'bg', 'width', 'space', 'size', 'locked'];
  var design = null, preview = false, styleEl = null;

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

  window.MKLook = { fonts: FONTS, options: OPTIONS, templates: TEMPLATES, areas: AREAS, resolve: resolve, fontCss: fontCss };
  if (/^\/admin(\.html)?\/?$/.test(location.pathname)) return;

  preview = /[?&]mkpreview=1/.test(location.search) && window.parent !== window;
  function cached() { try { return JSON.parse(localStorage.getItem('mk:look') || 'null'); } catch (e) { return null; } }

  design = cached(); paint();
  /* themes.js repaints on DOMContentLoaded; run after it */
  document.addEventListener('DOMContentLoaded', paint);
  document.addEventListener('themechange', function () {
    if (!design) return;
    if (design.visitor !== false) { try { localStorage.setItem('mk:ownTheme', String(design.stamp || 0)); } catch (e) {} }
    paint();
  });

  if (preview) {
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || e.source !== window.parent || !e.data || e.data.type !== 'mk-look') return;
      design = e.data.design || {}; paint();
    });
    window.parent.postMessage({ type: 'mk-look-ready' }, location.origin);
    return;
  }

  var cfg = window.MARKETERR_SUPABASE || { url: 'https://rybdsoprmsxbbbytdhev.supabase.co', anonKey: 'sb_publishable_OnMrysIkpeO2duYWi-VJHg_kEGPHaJA' };
  fetch(cfg.url.replace(/\/$/, '') + '/rest/v1/site_settings?key=eq.site_design&select=value', { headers: { apikey: cfg.anonKey, Accept: 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (rows) {
      var next = (rows && rows[0] && rows[0].value) || {};
      var changed = JSON.stringify(next) !== JSON.stringify(design || {});
      try { localStorage.setItem('mk:look', JSON.stringify(next)); } catch (e) {}
      if (!changed) return;
      var had = design && design.template;
      design = next;
      if (had) try { window.PrinceTheme && document.documentElement.setAttribute('data-prince-theme', window.PrinceTheme.get()); document.body && document.body.setAttribute('data-prince-theme', window.PrinceTheme.get()); } catch (e) {}
      paint();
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
