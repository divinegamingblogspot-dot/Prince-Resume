/* marketerr admin: Site design. Templates, box shapes, sizes, layout, effects, the Home box and the order of the Home page.
   Everything is shown live in the preview; visitors see it only after Publish. */
(function () {
  'use strict';
  const L = () => window.MKLook;
  let draft = null, live = null, frame = null, page = './', width = 'desktop', tab = 'tpl', past = [], ahead = [];
  /* these stay when another template is picked */
  const KEEP = ['visitor', 'pages', 'size', 'box', 'hide', 'order', 'looks', 'season', 'seasonFrom', 'seasonTo', 'cursor', 'bar'];
  const TABS = [['tpl', 'Templates'], ['colour', 'Colours and text'], ['boxes', 'Boxes'], ['layout', 'Layout'], ['bars', 'Header and buttons'], ['fx', 'Effects'], ['box', 'Home box'], ['home', 'Home sections'], ['mine', 'My looks']];
  const TYPES = [['tabs', '🗂️', 'Hire me box', 'The box as it was'], ['model', '🪐', '3D model', 'One of your 34 models'], ['slides', '🎞️', '3D slideshow', 'Several models in turn'], ['helix', '🧬', 'Helix', 'Your live 3D DNA'], ['aiko', '💃', 'Aiko', 'The 3D character, big'], ['sphere', '🔮', 'Skill sphere', 'Your skills on a 3D ball'], ['card', '💳', '3D card', 'A shiny card that turns over'], ['terminal', '⌨️', 'Terminal', 'Lines that type themselves'], ['game', '🎮', 'Aiko\'s Quest', 'Moving game scenes with a Play button'], ['stats', '🔢', 'Numbers', 'Counters that run up'], ['audit', '🔍', 'Website check', 'Visitors type their address'], ['clock', '🕒', 'Delhi clock', 'Live time where you are'], ['photo', '🖼️', 'Photo', 'Any picture'], ['video', '▶️', 'Video', 'Your intro, an MP4 or YouTube'], ['text', '📝', 'Own text', 'Your words'], ['mix', '🔀', 'Mix', 'Changes by itself'], ['none', '⬜', 'Nothing', 'Only the big title']];
  const FRAMES = [['none', 'No frame'], ['card', 'Card'], ['glass', 'Glass'], ['dark', 'Dark stage'], ['glow', 'Glow'], ['neon', 'Neon'], ['circle', 'Circle'], ['arch', 'Arch'], ['window', 'Window'], ['phone', 'Phone'], ['polaroid', 'Polaroid']];
  const WEAR = [['office', 'Office wear'], ['executive', 'Shirt and tie'], ['boss', 'Power suit'], ['casual', 'Casual'], ['active', 'Tee and leggings'], ['tracksuit', 'Tracksuit'], ['biker', 'Biker jacket'], ['jumpsuit', 'Satin jumpsuit'], ['dress', 'Red dress'], ['gown', 'Emerald gown'], ['saree', 'Saree'], ['lehenga', 'Lehenga'], ['kurti', 'Kurti and dupatta'], ['kimono', 'Kimono']];
  const copy = (o) => JSON.parse(JSON.stringify(o));

  async function render(ctx) {
    const { sb, el, view, header, toast, uploadImage } = ctx;
    const { data, error } = await sb.from('site_settings').select('value').eq('key', 'site_design').maybeSingle();
    if (!view()) return;
    if (error) return view().replaceChildren(header('Site design'), el('p', { class: 'empty' }, 'Could not load: ' + error.message));
    live = (data && data.value) || { template: 'original', visitor: true }; draft = copy(live); past = []; ahead = [];
    const fontsStyle = document.getElementById('mk-admin-fonts') || document.head.appendChild(el('style', { id: 'mk-admin-fonts' }));
    fontsStyle.textContent = L().fontCss(Object.keys(L().fonts));
    if (!window.MK3D) await new Promise((ok) => { const s = el('script', { src: '3d-lib.js?v=11' }); s.onload = s.onerror = ok; document.head.append(s); });
    const models = ((window.MK3D || {}).list || []).map((m) => [m.id, m.name]);

    const status = el('p', { class: 'meta', role: 'status' }), panel = el('div', { class: 'dz-panel' });
    let last = JSON.stringify(draft), timer = 0;
    const post = (show) => { if (frame && frame.contentWindow) frame.contentWindow.postMessage({ type: 'mk-look', design: draft, show }, location.origin); };
    /* note a step for Undo, then show it. Typing and sliding count as one step */
    const send = (show) => { const now = JSON.stringify(draft); if (now !== last) { if (!timer) past.push(last); if (past.length > 60) past.shift(); ahead = []; last = now; clearTimeout(timer); timer = setTimeout(() => { timer = 0; }, 700); } undoB.disabled = !past.length; redoB.disabled = !ahead.length; post(show); status.textContent = now === JSON.stringify(live) ? 'Preview matches the live site.' : 'Unpublished changes. Visitors still see the old design.'; };
    const step = (from, to) => { if (!from.length) return; to.push(JSON.stringify(draft)); draft = JSON.parse(from.pop()); last = JSON.stringify(draft); timer = 0; draw(); send(); };
    const undoB = el('button', { type: 'button', class: 'btn ghost small', onclick: () => step(past, ahead) }, '↶ Undo'), redoB = el('button', { type: 'button', class: 'btn ghost small', onclick: () => step(ahead, past) }, '↷ Redo');

    /* ---------- building blocks ---------- */
    const tpl = () => L().templates[draft.template] || L().templates.original;
    const put = (o, k, v) => { if (v === '' || v == null) delete o[k]; else o[k] = v; };
    const select = (label, value, options, on, o = {}) => { const s = el('select', { onchange: (e) => { on(e.target.value); send(o.show); } }, options.map(([v, l]) => el('option', { value: v }, l))); s.value = value; return el('label', {}, label, s); };
    /* a row of small pictures to press */
    const tiles = (label, key, o = {}) => {
      const list = o.list || L().options[key], obj = o.obj || draft, now = obj[key] || o.first || '', own = tpl()[key], box = el('div', { class: 'opts', role: 'group', 'aria-label': label });
      list.forEach(([v, name]) => { const b = el('button', { type: 'button', class: 'opt' + (o.art ? ' art' : ''), 'aria-pressed': String(now === v), onclick: () => { put(obj, key, v); box.querySelectorAll('.opt').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); send(o.show); if (o.after) o.after(); } }, o.art ? el('i', { class: 'oa a-' + o.art + ' v-' + (v || (o.obj ? 'none' : own) || 'none'), 'aria-hidden': 'true' }, el('u'), el('u'), el('u')) : null, el('span', {}, name)); box.append(b); });
      return el('div', { class: 'dz-row' }, el('h3', {}, label), o.note ? el('p', { class: 'sub' }, o.note) : null, box);
    };
    const slider = (key, obj, def, o = {}) => {
      const [label, unit, a, z, st, base] = def, has = () => obj[key] != null && obj[key] !== '', out = el('output', {}), r = el('input', { type: 'range', min: a, max: z, step: st, 'aria-label': label });
      const show = () => { r.value = has() ? obj[key] : o.base != null ? o.base : base; out.textContent = has() || o.always ? r.value + unit : 'Default'; back.hidden = !has() || o.always; };
      const back = el('button', { type: 'button', class: 'dz-reset', onclick: () => { delete obj[key]; show(); send(o.show); } }, 'Reset');
      r.oninput = () => { obj[key] = Number(r.value); show(); send(o.show); }; show(); return el('div', { class: 'dz-slide' }, el('div', {}, el('span', {}, label), out, back), r);
    };
    const text = (label, obj, key, o = {}) => { const f = el(o.lines ? 'textarea' : 'input', { placeholder: o.ph || '', maxlength: o.max || 300, rows: o.lines || null, oninput: (e) => { put(obj, key, o.parse ? o.parse(e.target.value) : e.target.value.trim()); clearTimeout(f.t); f.t = setTimeout(() => send(o.show), 450); } }); f.value = o.show2 ? o.show2(obj[key]) : obj[key] || ''; return el('label', { class: o.wide || o.lines ? 'wide' : '' }, label, f, o.note ? el('small', {}, o.note) : null); };
    const check = (label, on, change) => { const c = el('input', { type: 'checkbox', onchange: (e) => { change(e.target.checked); send(); } }); c.checked = on; return el('label', { class: 'ctl-check' }, c, ' ' + label); };
    const colour = (label, obj, key, base) => el('label', {}, label, el('div', { class: 'dz-col' }, el('input', { type: 'color', value: obj[key] || base, oninput: (e) => { obj[key] = e.target.value; send(); } }), el('button', { type: 'button', class: 'dz-reset', onclick: () => { delete obj[key]; draw(); send(); } }, 'Reset')));
    const S = (k) => slider(k, draft, L().sliders[k]);

    /* ---------- the pages of the panel ---------- */
    const DRAW = {
      tpl() {
        const grid = el('div', { class: 'tpl-grid' });
        const paint = () => grid.replaceChildren(...Object.entries(L().templates).map(([id, t]) => {
          const c = t.colors || ['#F7F4EE', '#FFFEFB', '#181510', '#9A4B24'], head = L().fonts[t.head || 'fraunces'][1], R = (t.radius || '14') + 'px';
          return el('button', { type: 'button', class: 'tpl', 'aria-pressed': String((draft.template || 'original') === id), onclick: () => { const keep = {}; KEEP.forEach((k) => { if (draft[k] !== undefined) keep[k] = draft[k]; }); draft = Object.assign({ template: id }, keep); paint(); send(); } },
            el('span', { class: 'tpl-art', style: `background:${c[0]};color:${c[2]}` }, el('b', { style: `font-family:${head}` }, 'Aa'), el('i', { style: `background:${c[1]};border:1px solid ${c[2]}33;border-radius:${R}` }), el('i', { style: `background:${c[3]};border-radius:${t.btn === 'pill' ? '99px' : R}` })), el('strong', {}, t.name), el('small', {}, t.note));
        })); paint();
        return [el('p', { class: 'sub' }, 'A template changes the whole site. Picking one clears your fine-tuning, but your Home box, sections and effects stay.'),
          el('button', { type: 'button', class: 'btn', onclick: () => { surprise(); paint(); send(); } }, '🎲 Surprise me'), grid,
          el('details', { class: 'dz-more' }, el('summary', {}, 'Different template for one part of the site'), el('div', { class: 'ctl-grid' }, L().areas.map(([k, label]) => select(label, (draft.pages || {})[k] || '', [['', 'Same as the whole site']].concat(Object.entries(L().templates).map(([i, v]) => [i, v.name])), (v) => { draft.pages = draft.pages || {}; put(draft.pages, k, v); }))))];
      },
      colour() {
        const t = tpl(), base = t.colors || ['#F7F4EE', '#FFFEFB', '#181510', '#9A4B24', '#2F5D50'], fontOpts = [['', 'Template default']].concat(Object.entries(L().fonts).map(([k, f]) => [k, f[0]]));
        const palettes = [['', 'Template colours'], ['custom', 'My own colours']].concat([['violet', 'Violet'], ['midnight', 'Midnight'], ['aurora', 'Aurora'], ['cyber', 'Cyber'], ['gold', 'Obsidian Gold'], ['rose', 'Rose'], ['graphite', 'Graphite'], ['pearl', 'Pearl'], ['cream', 'Cream']].map(([id, n]) => ['theme:' + id, n]));
        const warn = el('p', { class: 'dz-warn', role: 'status' }), ratio = (a, b) => { const x = L().lum(a), y = L().lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
        const test = () => { const c = draft.palette === 'custom' && draft.colors; warn.textContent = c && ratio(c[0], c[2]) < 4.5 ? '⚠ Text and background are too similar. People will struggle to read it.' : c && ratio(c[0], c[3]) < 3 ? '⚠ Buttons and links are hard to see on this background.' : ''; }; test();
        return [el('div', { class: 'ctl-grid' }, select('Colours', draft.palette || '', palettes, (v) => { put(draft, 'palette', v); if (v === 'custom' && !draft.colors) draft.colors = base.slice(); if (v !== 'custom') delete draft.colors; draw(); }),
          el('div', { class: 'ctl-colors', hidden: draft.palette !== 'custom' }, ['Background', 'Boxes', 'Text', 'Buttons and links', 'Second accent'].map((label, i) => el('label', {}, label, el('input', { type: 'color', value: ((draft.colors || base)[i] || base[i]).toLowerCase(), oninput: (e) => { if (!draft.colors) draft.colors = base.slice(); draft.colors[i] = e.target.value; test(); send(); } })))), warn,
          select('Heading font', draft.head || '', fontOpts, (v) => put(draft, 'head', v)), select('Text font', draft.body || '', fontOpts, (v) => put(draft, 'body', v)), select('Heading letters', draft.headCase || '', L().options.headCase, (v) => put(draft, 'headCase', v)), select('Text size', draft.size || '100', L().options.size, (v) => put(draft, 'size', v))),
          S('hs'), tiles('Big title style', 'title', { art: 'title' }), tiles('Heading thickness', 'weight'),
          check('Let visitors change colours with the Theme button', draft.visitor !== false, (v) => { draft.visitor = v; })];
      },
      boxes: () => [tiles('Box style', 'card', { art: 'card', show: '.mk-start' }), tiles('Box shape', 'shape', { art: 'shape', show: '.mk-start' }), S('cr'), S('pd'), S('bw'), tiles('When the mouse is over a box', 'hover'), tiles('Pictures', 'img')],
      layout: () => [tiles('Top of the Home page', 'lay', { art: 'lay', show: '#home' }), tiles('Text at the top', 'hero', { show: '#home' }), tiles('How boxes sit together', 'flow', { art: 'flow', show: '.portfolio-featured' }), tiles('Boxes in a row', 'cols', { show: '.portfolio-featured' }), S('gp'), tiles('Sections', 'sect', { art: 'sect', show: '.mk-start' }), tiles('Edge between sections', 'div', { show: '.mk-start' }), S('sy'), S('mw')],
      bars: () => [tiles('Header bar', 'nav', { art: 'nav' }), tiles('Buttons', 'btn', { art: 'btn', show: '#home' }), tiles('Button size', 'btnSize', { show: '#home' })],
      fx() {
        const day = (label, key) => el('label', {}, label, el('input', { type: 'date', value: draft[key] || '', onchange: (e) => { put(draft, key, e.target.value); send(); } }));
        return [tiles('Page background', 'bg', { art: 'bg' }), tiles('Boxes arrive while scrolling', 'motion', { note: 'Seen in Chrome, Edge and new Safari. Other browsers show the boxes at once.' }), tiles('In the air', 'season', { note: 'Give it dates and it starts and stops by itself, for example snow in December or diyas for Diwali.' }), el('div', { class: 'ctl-grid' }, day('From (optional)', 'seasonFrom'), day('Until (optional)', 'seasonTo')), tiles('Mouse pointer', 'cursor'), tiles('Reading line at the top', 'bar'), el('p', { class: 'sub' }, 'Moving effects are switched off for people who asked their device for less motion.')];
      },
      box() {
        const b = draft.box || (draft.box = { type: 'tabs' }), all = b.set || (b.set = {}), t = b.type || 'tabs', s = all[t] || (all[t] = {}), G = (...x) => el('div', { class: 'ctl-grid' }, ...x), list = (v) => v.split('\n').map((x) => x.trim()).filter(Boolean), join = (v) => (v || []).join('\n');
        const pick = el('div', { class: 'opts types' }, TYPES.map(([id, icon, name, note]) => el('button', { type: 'button', class: 'opt type', 'aria-pressed': String(t === id), onclick: () => { b.type = id; draw(); send('#home'); } }, el('i', { 'aria-hidden': 'true' }, icon), el('span', {}, name), el('small', {}, note))));
        const many = (key, options, max) => el('div', { class: 'dz-many' }, options.map(([v, n]) => { const c = el('input', { type: 'checkbox', onchange: () => { const now = (s[key] || []).filter((x) => x !== v); if (c.checked) { if (now.length >= max) { c.checked = false; return toast('Up to ' + max + ' at a time.'); } now.push(v); } s[key] = now; send(); } }); c.checked = (s[key] || []).includes(v); return el('label', {}, c, ' ' + n); }));
        const every = (obj, base) => slider('every', obj, ['Seconds for each', ' s', 4, 60, 1, base]);
        const own = {
          tabs: () => [el('p', { class: 'sub' }, 'Hire me, Start a project and Ask Nova, as before.')],
          model: () => [G(select('Model', s.id || 'spiral-galaxy', models, (v) => { s.id = v; }), colour('Colour 1', s, 'c1', '#2f7bff'), colour('Colour 2', s, 'c2', '#ff6a8a')), slider('zoom', s, ['Model size', '%', 40, 180, 5, 100])],
          slides: () => [el('p', { class: 'sub' }, 'Pick up to 8.'), many('ids', models, 8), every(s, 8), check('Start with a different one at every visit', !!s.random, (v) => { s.random = v; })],
          helix: () => [G(select('Colours', s.palette || 'neon', [['neon', 'Neon'], ['aurora', 'Aurora'], ['ember', 'Ember']], (v) => { s.palette = v; }), select('Detail', s.quality || '', [['', 'Automatic'], ['low', 'Low'], ['mid', 'Medium'], ['high', 'High']], (v) => put(s, 'quality', v))), el('p', { class: 'sub' }, 'Helix is dark, so "Dark stage" or "Circle" looks best. It loads after the rest of the page.')],
          aiko: () => [G(select('Clothes', s.outfit || 'office', WEAR, (v) => { s.outfit = v; }), select('Hair', s.hair || 'long', [['long', 'Long'], ['bob', 'Bob'], ['ponytail', 'Ponytail'], ['twintails', 'Twin tails']], (v) => { s.hair = v; }), select('What she does', s.act || 'happy', [['happy', 'Waves, claps and laughs'], ['wave', 'Waves'], ['namaste', 'Namaste'], ['dance', 'Dances'], ['calm', 'Stands still']], (v) => { s.act = v; })), el('p', { class: 'sub' }, 'She also stands in the corner as Nova. You can hide the corner one under Home sections, but then visitors on Home cannot open the chat.')],
          sphere: () => [G(text('Words, one on each line', s, 'words', { lines: 7, max: 900, parse: list, show2: join, ph: 'SEO\nAutomation\nWebsites' }))],
          card: () => [G(text('Name', s, 'name', { ph: 'Prince Dixit' }), text('Top right', s, 'brand', { ph: 'marketerr.' }), text('What you do', s, 'role', { wide: true, ph: 'E-commerce operations, SEO and automation' }), text('Status line', s, 'status', { wide: true, ph: 'Open to roles and projects · Delhi, India' }))],
          terminal: () => [G(text('Lines', s, 'lines', { lines: 8, max: 1600, parse: list, show2: join, ph: '$ whoami\nPrince Dixit, marketerr', note: 'Start a line with $ and it is typed letter by letter.' }))],
          game: () => [G(text('Button text', s, 'label', { ph: 'Play Aiko\'s Quest free' }))],
          stats: () => [G(text('Numbers, one on each line', s, 'rows', { lines: 5, max: 500, parse: (v) => list(v).map((x) => x.split('|').map((y) => y.trim()).slice(0, 2)), show2: (v) => (v || []).map((x) => x.join(' | ')).join('\n'), ph: '4 | roles since 2024\n6 | case studies', note: 'Number, then | and the words. Empty: the numbers from "At a glance". Only use numbers that are true.' }))],
          audit: () => [G(text('Title', s, 'title', { wide: true, ph: 'How good is your website?' }), text('Text', s, 'text', { lines: 3 }), text('Button', s, 'label', { ph: 'Check my website' }))],
          clock: () => [G(text('Line under the clock', s, 'note', { wide: true, ph: 'Send a message any time' }))],
          photo: () => { const file = el('input', { type: 'file', accept: 'image/*', onchange: async () => { if (!file.files[0]) return; try { s.url = await uploadImage(file.files[0]); draw(); send('#home'); toast('Picture uploaded.'); } catch (e) { toast('Not uploaded: ' + e.message); } } }); return [G(el('label', {}, 'Upload a picture', file), text('Or its address', s, 'url', { ph: 'https://…' }), text('What the picture shows', s, 'alt', { wide: true, note: 'For people who cannot see it.' })), check('Tilts with the mouse', s.tilt !== false, (v) => { s.tilt = v; })]; },
          video: () => [G(text('Address', s, 'url', { wide: true, ph: 'Empty = your 30-second intro. Or an .mp4 or YouTube link' })), check('Starts by itself without sound (not for YouTube)', s.auto !== false, (v) => { s.auto = v; })],
          text: () => [G(text('Heading', s, 'title', { wide: true }), text('Text', s, 'text', { lines: 6, max: 900, note: 'Start a line with - for a bullet.' }))],
          mix: () => { b.mix = b.mix || ['card', 'model', 'sphere']; const c = TYPES.filter((x) => !['tabs', 'mix', 'none'].includes(x[0])); return [el('p', { class: 'sub' }, 'Pick what should take turns. Each one uses the settings you gave it on its own page.'), el('div', { class: 'dz-many' }, c.map(([v, , n]) => { const i = el('input', { type: 'checkbox', onchange: () => { b.mix = b.mix.filter((x) => x !== v); if (i.checked) b.mix.push(v); send(); } }); i.checked = b.mix.includes(v); return el('label', {}, i, ' ' + n); })), every(b, 12)]; },
          none: () => [el('p', { class: 'sub' }, 'The title gets the whole width.')]
        };
        const common = t === 'tabs' ? [] : [el('h3', {}, 'Frame and size'), tiles('Frame', 'frame', { obj: b, list: FRAMES, art: 'frame', first: 'none', show: '#home' }), tiles('Width of the box', 'size', { obj: b, list: [['s', 'Small'], ['m', 'Medium'], ['l', 'Large'], ['xl', 'Extra large']], first: 'm', show: '#home' }), slider('h', b, ['Height', 'px', 260, 820, 10, 480], { show: '#home' }), tiles('Where it stands', 'lay', { list: L().options.lay, art: 'lay', show: '#home' }),
          G(colour('Colour behind it', b, 'back', '#9a4b24'), select('On phones', b.phone || 'show', [['show', 'Show it'], ['tabs', 'Show the Hire me box instead'], ['hide', 'Show nothing']], (v) => { b.phone = v; }), text('Line under it', b, 'cap', { wide: true, ph: 'Optional' }), text('Button text', b, 'btn', { ph: 'Optional' }), text('Button goes to', b, 'url', { ph: '/start-a-project' })), check('Keep the Hire me box below it', !!b.keep, (v) => { b.keep = v; })];
        return [el('p', { class: 'sub' }, 'Choose what stands on the right side of your Home page.'), pick, t === 'tabs' ? null : el('h3', {}, (TYPES.find((x) => x[0] === t) || [])[2] + ' settings'), ...own[t](), ...common];
      },
      home() {
        const secs = L().sections, hide = () => draft.hide || (draft.hide = []), order = () => { const o = (draft.order || []).filter((k) => secs.some((x) => x[0] === k)); secs.forEach((x) => { if (!o.includes(x[0])) o.push(x[0]); }); return o; };
        const eye = (k, name) => { const c = el('input', { type: 'checkbox', 'aria-label': 'Show ' + name, onchange: () => { draft.hide = hide().filter((x) => x !== k); if (!c.checked) draft.hide.push(k); send(); } }); c.checked = !(draft.hide || []).includes(k); return c; };
        const move = (i, d) => () => { const o = order(), j = i + d; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; draft.order = o; draw(); send((secs.find((x) => x[0] === o[j]) || [])[2]); };
        return [el('p', { class: 'sub' }, 'Tick what visitors see, and move parts up or down.'), el('ol', { class: 'dz-order' }, order().map((k, i, a) => { const x = secs.find((y) => y[0] === k); return el('li', {}, eye(k, x[1]), el('span', {}, x[1]), el('button', { type: 'button', class: 'btn ghost small', disabled: i === 0, 'aria-label': 'Move ' + x[1] + ' up', onclick: move(i, -1) }, '↑'), el('button', { type: 'button', class: 'btn ghost small', disabled: i === a.length - 1, 'aria-label': 'Move ' + x[1] + ' down', onclick: move(i, 1) }, '↓')); })),
          el('h3', {}, 'Other parts'), el('ul', { class: 'dz-order' }, L().parts.map((x) => el('li', {}, eye(x[0], x[1]), el('span', {}, x[1])))), el('button', { type: 'button', class: 'btn ghost', onclick: () => { delete draft.hide; delete draft.order; draw(); send(); } }, 'Back to the normal order')];
      },
      mine() {
        const only = (d) => { const o = copy(d); ['looks', 'stamp', 'box', 'hide', 'order', 'pages', 'visitor'].forEach((k) => delete o[k]); return o; }, name = el('input', { placeholder: 'Name, for example Diwali look', maxlength: 40, 'aria-label': 'Name of this look' }), looks = () => draft.looks || [];
        const store = async (list, msg) => { const value = Object.assign({}, live, { looks: list }); const { error: er } = await sb.from('site_settings').upsert({ key: 'site_design', value }, { onConflict: 'key' }); if (er) return toast('Not saved: ' + er.message); live = value; draft.looks = list; last = JSON.stringify(draft); draw(); send(); toast(msg); };
        const wear = (d) => { const keep = {}; ['visitor', 'pages', 'box', 'hide', 'order', 'looks'].forEach((k) => { if (draft[k] !== undefined) keep[k] = draft[k]; }); draft = Object.assign(only(d), keep); draw(); send(); };
        const code = el('textarea', { rows: 3, placeholder: 'Paste a look code here', 'aria-label': 'Look code' });
        return [el('p', { class: 'sub' }, 'Keep looks you like and put them on again later. Saving here does not change the live site.'), el('div', { class: 'row' }, name, el('button', { type: 'button', class: 'btn', onclick: () => { const n = name.value.trim(); if (!n) return toast('Give it a name first.'); if (looks().length >= 12) return toast('Up to 12 looks. Remove one first.'); store(looks().concat({ name: n, d: only(draft) }), 'Look saved.'); } }, 'Save this look')),
          looks().length ? el('ul', { class: 'dz-order' }, looks().map((x, i) => el('li', {}, el('span', {}, x.name), el('button', { type: 'button', class: 'btn small', onclick: () => { wear(x.d); toast('Shown in the preview. Press Publish to make it live.'); } }, 'Use'), el('button', { type: 'button', class: 'btn ghost small', onclick: () => { if (confirm('Remove "' + x.name + '" from your looks?')) store(looks().filter((_, j) => j !== i), 'Removed.'); } }, 'Remove')))) : el('p', { class: 'empty' }, 'No saved looks yet.'),
          el('h3', {}, 'Look code'), el('p', { class: 'sub' }, 'Copy your look as text, to keep it somewhere or move it to another site.'), code, el('div', { class: 'row' }, el('button', { type: 'button', class: 'btn ghost', onclick: () => { code.value = JSON.stringify(only(draft)); code.select(); if (navigator.clipboard) navigator.clipboard.writeText(code.value).then(() => toast('Copied.'), () => {}); } }, 'Copy mine'), el('button', { type: 'button', class: 'btn ghost', onclick: () => { let d; try { d = JSON.parse(code.value); } catch (e) { d = null; } if (!d || typeof d !== 'object' || Array.isArray(d)) return toast('This is not a look code.'); wear(d); toast('Shown in the preview.'); } }, 'Use this code'))];
      }
    };
    function surprise() {
      const any = (a) => a[Math.floor(Math.random() * a.length)], T = L().templates, O = L().options, ids = Object.keys(T).filter((k) => k !== 'original' && k !== draft.template), keep = {}; KEEP.forEach((k) => { if (draft[k] !== undefined) keep[k] = draft[k]; });
      draft = Object.assign({ template: any(ids) }, keep); [['card', .6], ['btn', .5], ['shape', .35], ['title', .45], ['hover', .7], ['motion', .7], ['flow', .4], ['sect', .4], ['bg', .4], ['lay', .3]].forEach(([k, p]) => { if (Math.random() < p) draft[k] = any(O[k].slice(1))[0]; }); if (Math.random() < .4) draft.cr = any([0, 8, 18, 28, 40]); if (draft.lay === 'behind' && !(draft.box && draft.box.type !== 'tabs')) delete draft.lay; if (Math.random() < .35) { const c = T[any(ids)].colors; draft.palette = 'custom'; draft.colors = c.slice(); }
    }

    /* ---------- preview ---------- */
    frame = el('iframe', { title: 'Live preview of the website', src: page + '?mkpreview=1' });
    const box = el('div', { class: 'pv-box', 'data-w': width }, frame);
    const fit = () => { if (!box.isConnected) return; const w = width === 'desktop' ? 1280 : 390, k = Math.min(1, box.clientWidth / w), h = box.clientHeight; Object.assign(frame.style, { width: w + 'px', height: h / k + 'px', transform: `scale(${k})`, left: Math.max(0, (box.clientWidth - w * k) / 2) + 'px' }); };
    const pages = [['./', 'Home'], ['about.html', 'About'], ['blog.html', 'Blog'], ['resume.html', 'Resume'], ['contact.html', 'Contact'], ['studio.html', 'Studio'], ['hire/', 'Hire pages'], ['work.html', 'Work'], ['play.html', 'Games']];
    const go = (v) => { page = v; frame.src = v + '?mkpreview=1'; }, pageSel = el('label', {}, 'Preview page', el('select', { onchange: (e) => go(e.target.value) }, pages.map(([v, l]) => el('option', { value: v }, l)))); pageSel.querySelector('select').value = page;
    const sizeBtn = (k, label) => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(width === k), onclick: (e) => { width = k; box.dataset.w = k; e.target.parentNode.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b === e.target))); fit(); } }, label);
    render.onMsg && window.removeEventListener('message', render.onMsg);
    render.onMsg = (e) => { if (e.origin === location.origin && frame && e.source === frame.contentWindow && e.data && e.data.type === 'mk-look-ready') post(); };
    window.addEventListener('message', render.onMsg); window.removeEventListener('resize', render.onResize || (() => {})); render.onResize = fit; window.addEventListener('resize', fit);

    const publish = el('button', { class: 'btn', type: 'button', onclick: async () => {
      publish.disabled = true; const value = Object.assign({}, draft, { stamp: Date.now() }), { error: er } = await sb.from('site_settings').upsert({ key: 'site_design', value }, { onConflict: 'key' }); publish.disabled = false;
      if (er) return toast('Not saved: ' + er.message); live = value; draft = copy(value); last = JSON.stringify(draft); draw(); send(); toast('Published. Visitors see it on their next page load.');
    } }, 'Publish to website');
    const discard = el('button', { class: 'btn ghost', type: 'button', onclick: () => render(ctx) }, 'Discard changes');
    const bar = el('div', { class: 'dz-tabs', role: 'tablist', 'aria-label': 'Parts of the design' }, TABS.map(([id, name]) => el('button', { type: 'button', role: 'tab', id: 'dz-' + id, 'aria-selected': String(tab === id), onclick: () => { tab = id; bar.querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b.id === 'dz-' + id))); if ((id === 'box' || id === 'home') && page !== './') { go('./'); pageSel.querySelector('select').value = './'; } draw(); } }, name)));
    function draw() { panel.replaceChildren(...DRAW[tab]().filter(Boolean)); }

    view().replaceChildren(header('Site design', 'Change the whole look of the site. Nothing changes for visitors until you press Publish.', el('div', { class: 'row' }, undoB, redoB, discard, publish)), bar,
      el('div', { class: 'design-split' }, el('div', { class: 'card' }, panel), el('div', { class: 'card pv' }, el('div', { class: 'pv-bar' }, pageSel, el('div', { class: 'chips', style: 'margin:0' }, sizeBtn('desktop', 'Desktop'), sizeBtn('phone', 'Phone'))), box, status)));
    draw(); send(); requestAnimationFrame(fit);
  }
  window.MKDesignAdmin = { render };
})();
