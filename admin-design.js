/* marketerr admin: Site design. Pick a template, adjust it, preview it live, then publish. */
(function () {
  'use strict';
  const L = () => window.MKLook;
  let draft = null, live = null, frame = null, page = './', width = 'desktop';

  async function render({ sb, el, view, header, toast }) {
    const { data, error } = await sb.from('site_settings').select('value').eq('key', 'site_design').maybeSingle();
    if (!view()) return;
    if (error) return view().replaceChildren(header('Site design'), el('p', { class: 'empty' }, 'Could not load: ' + error.message));
    live = (data && data.value) || { template: 'original', visitor: true };
    draft = JSON.parse(JSON.stringify(live));
    const fontsStyle = document.getElementById('mk-admin-fonts') || document.head.appendChild(el('style', { id: 'mk-admin-fonts' }));
    fontsStyle.textContent = L().fontCss(Object.keys(L().fonts));

    const status = el('p', { class: 'meta', role: 'status' });
    const send = () => {
      if (frame && frame.contentWindow) frame.contentWindow.postMessage({ type: 'mk-look', design: draft }, location.origin);
      status.textContent = JSON.stringify(draft) === JSON.stringify(live) ? 'Preview matches the live site.' : 'Unpublished changes. Visitors still see the old design.';
    };

    /* templates */
    const grid = el('div', { class: 'tpl-grid' });
    const drawTemplates = () => grid.replaceChildren(...Object.entries(L().templates).map(([id, t]) => {
      const c = t.colors || ['#F7F4EE', '#FFFEFB', '#181510', '#9A4B24'];
      const head = L().fonts[t.head || 'fraunces'][1];
      const radius = (t.radius || '14') + 'px';
      return el('button', { type: 'button', class: 'tpl', 'aria-pressed': String((draft.template || 'original') === id), onclick: () => {
        draft = { template: id, visitor: draft.visitor !== false, pages: draft.pages || {}, size: draft.size || '100' };
        drawTemplates(); drawControls(); send();
      } },
        el('span', { class: 'tpl-art', style: `background:${c[0]};color:${c[2]}` },
          el('b', { style: `font-family:${head}` }, 'Aa'),
          el('i', { style: `background:${c[1]};border:1px solid ${c[2]}33;border-radius:${radius}` }),
          el('i', { style: `background:${c[3]};border-radius:${t.btn === 'pill' ? '99px' : radius}` })),
        el('strong', {}, t.name), el('small', {}, t.note));
    }));

    /* controls */
    const controls = el('div', { class: 'ctl-grid' });
    const select = (label, value, options, onchange) => {
      const s = el('select', { onchange: (e) => { onchange(e.target.value); send(); } }, options.map(([v, l]) => el('option', { value: v }, l)));
      s.value = value;
      return el('label', {}, label, s);
    };
    const setKey = (k) => (v) => { if (v) draft[k] = v; else delete draft[k]; };
    function drawControls() {
      const O = L().options, t = L().templates[draft.template] || L().templates.original;
      const fontOpts = [['', 'Template default']].concat(Object.entries(L().fonts).map(([k, f]) => [k, f[0]]));
      const palettes = [['', 'Template colours'], ['custom', 'My own colours']].concat([['violet','Violet'],['midnight','Midnight'],['aurora','Aurora'],['cyber','Cyber'],['gold','Obsidian Gold'],['rose','Rose'],['graphite','Graphite'],['pearl','Pearl'],['cream','Cream']].map(([id, name]) => ['theme:' + id, name]));
      const custom = el('div', { class: 'ctl-colors', hidden: draft.palette !== 'custom' },
        ['Background', 'Cards', 'Text', 'Buttons and links', 'Second accent'].map((label, i) => {
          const base = t.colors || ['#F7F4EE', '#FFFEFB', '#181510', '#9A4B24', '#2F5D50'];
          return el('label', {}, label, el('input', { type: 'color', value: ((draft.colors || base)[i] || base[i]).toLowerCase(), oninput: (e) => { if (!draft.colors) draft.colors = base.slice(); draft.colors[i] = e.target.value; send(); } }));
        }));
      controls.replaceChildren(
        select('Heading font', draft.head || '', fontOpts, setKey('head')),
        select('Text font', draft.body || '', fontOpts, setKey('body')),
        select('Text size', draft.size || '100', O.size, setKey('size')),
        select('Heading letters', draft.headCase || '', O.headCase, setKey('headCase')),
        select('Colours', draft.palette || '', palettes, (v) => { setKey('palette')(v); if (v === 'custom' && !draft.colors) draft.colors = (t.colors || ['#F7F4EE', '#FFFEFB', '#181510', '#9A4B24', '#2F5D50']).slice(); if (v !== 'custom') delete draft.colors; drawControls(); }),
        custom,
        select('Corners', draft.radius || '', O.radius, setKey('radius')),
        select('Card style', draft.card || '', O.card, setKey('card')),
        select('Button style', draft.btn || '', O.btn, setKey('btn')),
        select('Top of page', draft.hero || '', O.hero, setKey('hero')),
        select('Header bar', draft.nav || '', O.nav, setKey('nav')),
        select('Background', draft.bg || '', O.bg, setKey('bg')),
        select('Page width', draft.width || '', O.width, setKey('width')),
        select('Spacing', draft.space || '', O.space, setKey('space')));
      const tplOpts = [['', 'Same as the whole site']].concat(Object.entries(L().templates).map(([k, v]) => [k, v.name]));
      perPage.replaceChildren(...L().areas.map(([k, label]) => select(label, (draft.pages || {})[k] || '', tplOpts, (v) => { draft.pages = draft.pages || {}; if (v) draft.pages[k] = v; else delete draft.pages[k]; })));
    }
    const perPage = el('div', { class: 'ctl-grid' });
    const visitor = el('input', { type: 'checkbox', onchange: (e) => { draft.visitor = e.target.checked; send(); } });
    visitor.checked = draft.visitor !== false;

    /* preview */
    frame = el('iframe', { title: 'Live preview of the website', src: page + (page.includes('?') ? '&' : '?') + 'mkpreview=1' });
    const box = el('div', { class: 'pv-box', 'data-w': width }, frame);
    const fit = () => {
      if (!box.isConnected) return;
      const w = width === 'desktop' ? 1280 : 390, k = Math.min(1, box.clientWidth / w), h = box.clientHeight;
      Object.assign(frame.style, { width: w + 'px', height: h / k + 'px', transform: `scale(${k})`, left: Math.max(0, (box.clientWidth - w * k) / 2) + 'px' });
    };
    const pages = [['./', 'Home'], ['about.html', 'About'], ['blog.html', 'Blog'], ['resume.html', 'Resume'], ['contact.html', 'Contact'], ['studio.html', 'Studio'], ['hire/', 'Hire pages'], ['work.html', 'Work'], ['play.html', 'Games']];
    const pageSel = select('Preview page', page, pages, (v) => { page = v; frame.src = v + '?mkpreview=1'; });
    const sizeBtn = (k, label) => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(width === k), onclick: (e) => { width = k; box.dataset.w = k; e.target.parentNode.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b === e.target))); fit(); } }, label);

    render.onMsg && window.removeEventListener('message', render.onMsg);
    render.onMsg = (e) => { if (e.origin === location.origin && frame && e.source === frame.contentWindow && e.data && e.data.type === 'mk-look-ready') send(); };
    window.addEventListener('message', render.onMsg);
    window.removeEventListener('resize', render.onResize || (() => {}));
    render.onResize = fit; window.addEventListener('resize', fit);

    const publish = el('button', { class: 'btn', type: 'button', onclick: async () => {
      publish.disabled = true;
      const value = Object.assign({}, draft, { stamp: Date.now() });
      const { error: er } = await sb.from('site_settings').upsert({ key: 'site_design', value }, { onConflict: 'key' });
      publish.disabled = false;
      if (er) return toast('Not saved: ' + er.message);
      live = value; draft = JSON.parse(JSON.stringify(value)); send();
      toast('Published. Visitors see it on their next page load.');
    } }, 'Publish to website');
    const discard = el('button', { class: 'btn ghost', type: 'button', onclick: () => render({ sb, el, view, header, toast }) }, 'Discard changes');

    view().replaceChildren(
      header('Site design', 'One place for the look of every page. Nothing changes for visitors until you press Publish.', el('div', { class: 'row' }, discard, publish)),
      el('div', { class: 'card' }, el('h2', {}, '1. Choose a template'), el('p', { class: 'sub' }, 'Picking a template resets the fine-tuning below. "Original" brings back the old design.'), grid),
      el('div', { class: 'design-split' },
        el('div', {},
          el('div', { class: 'card' }, el('h2', {}, '2. Fine-tune'), controls, el('label', { class: 'ctl-check' }, visitor, ' Let visitors change colours with the Theme button')),
          el('details', { class: 'card', style: 'margin-top:14px' }, el('summary', {}, 'Different template for one part of the site'), perPage)),
        el('div', { class: 'card pv' }, el('h2', {}, 'Live preview'), el('div', { class: 'pv-bar' }, pageSel, el('div', { class: 'chips', style: 'margin:0' }, sizeBtn('desktop', 'Desktop'), sizeBtn('phone', 'Phone'))), box, status)));
    drawTemplates(); drawControls(); send(); requestAnimationFrame(fit);
  }
  window.MKDesignAdmin = { render };
})();
