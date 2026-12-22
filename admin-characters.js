/* Admin > Nova look > Custom characters: import a ZIP (VRM / GLB / glTF or 2D sprite set), preview, tune, activate, delete.
   Writes are protected by Row Level Security and storage policies; the checks here only give early, readable errors. */
(function () {
  'use strict';
  const BUCKET = 'characters';
  const MAX_ZIP = 50 * 1048576, MAX_OUT = 120 * 1048576, MAX_FILE = 50 * 1048576, MAX_FILES = 300;
  const MIME = { fbx: 'application/octet-stream', glb: 'model/gltf-binary', vrm: 'model/gltf-binary', gltf: 'model/gltf+json', bin: 'application/octet-stream', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', json: 'application/json' };
  const SPRITES = ['idle', 'talk', 'blink', 'wave', 'happy', 'wink', 'surprised', 'love', 'thinking', 'excited', 'sad', 'confused'];
  const MOODS = ['idle', 'wave', 'happy', 'speaking', 'thinking'];
  const ext = (p) => (p.split('.').pop() || '').toLowerCase();
  const mb = (n) => (n / 1048576).toFixed(n < 1048576 ? 2 : 1) + ' MB';
  const clean = (p) => p.split('/').map((s) => s.replace(/[^A-Za-z0-9._ ()-]+/g, '_')).join('/');
  const load = () => (window.MKCustom ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'vendor/nova-custom.js?v=5'; s.onload = res; s.onerror = () => rej(new Error('The character viewer failed to load')); document.head.append(s); }));
  const json = (u8) => JSON.parse(new TextDecoder().decode(u8));

  /* ZIP -> { type, main, files:{path:bytes}, config, size } ; throws a readable Error */
  async function readZip(file) {
    if (ext(file.name) !== 'zip') throw new Error('Choose a .zip file.');
    if (file.size > MAX_ZIP) throw new Error('The ZIP is ' + mb(file.size) + '. The limit is ' + mb(MAX_ZIP) + '.');
    await load();
    const data = new Uint8Array(await file.arrayBuffer());
    let count = 0, total = 0, bad = null;
    const raw = await new Promise((res, rej) => window.MKCustom.unzip(data, {
      filter: (f) => {
        const n = f.name.replace(/\\/g, '/');
        if (bad || n.endsWith('/') || /(^|\/)(__MACOSX\/|\.DS_Store$|Thumbs\.db$)|\.(txt|md|pdf)$|(^|\/)LICEN[CS]E[^/]*$/i.test(n)) return false;
        const e = ext(n);
        if (n.startsWith('/') || /(^|\/)\.\.(\/|$)|^[A-Za-z]:/.test(n)) bad = 'Unsafe file path in the ZIP: ' + n;
        else if (e === 'moc3' || /\.model3\.json$/i.test(n)) bad = 'Live2D is not supported yet (it needs Live2D’s separately licensed runtime). Use VRM, GLB or a sprite set.';
        else if (e === 'zip') bad = 'A ZIP inside the ZIP is not allowed: ' + n;
        else if (!MIME[e]) bad = 'File type not allowed: ' + n;
        else if (++count > MAX_FILES) bad = 'Too many files. The limit is ' + MAX_FILES + '.';
        else if (f.originalSize > MAX_FILE) bad = n + ' is over ' + mb(MAX_FILE) + '.';
        else if ((total += f.originalSize) > MAX_OUT) bad = 'Unzipped size is over ' + mb(MAX_OUT) + '.';
        return !bad;
      }
    }, (err, out) => (err ? rej(new Error('Could not read the ZIP: ' + err.message)) : res(out))));
    if (bad) throw new Error(bad);
    let names = Object.keys(raw);
    if (!names.length) throw new Error('The ZIP has no usable files.');
    /* drop a single wrapping folder */
    const top = names[0].split('/')[0] + '/';
    const strip = names.every((n) => n.startsWith(top)) ? top.length : 0;
    const files = {};
    names.forEach((n) => { files[n.slice(strip).replace(/\\/g, '/')] = raw[n]; });
    names = Object.keys(files);

    let manifest = {};
    if (files['manifest.json']) { try { manifest = json(files['manifest.json']); } catch (_) { throw new Error('manifest.json is not valid JSON.'); } delete files['manifest.json']; names = Object.keys(files); }
    delete files['nova.json']; delete files['thumb.png']; names = Object.keys(files);

    const models = names.filter((n) => /\.(vrm|glb|gltf|fbx)$/i.test(n));
    const config = { name: String(manifest.name || file.name.replace(/\.zip$/i, '')).slice(0, 60), scale: Number(manifest.scale) || 1, x: Number(manifest.x) || 0, y: Number(manifest.y) || 0, rot: Number(manifest.rotation) || 0, anims: manifest.animations && typeof manifest.animations === 'object' ? manifest.animations : {} };

    /* storage only accepts plain ASCII names, so rename and fix the references inside .gltf files */
    const renamed = {};
    names.forEach((n) => { let to = clean(n), i = 1; while (renamed[to]) to = clean(n).replace(/(\.[^.]*)?$/, '_' + i++ + '$1'); renamed[to] = n; });
    const newName = {}; Object.keys(renamed).forEach((to) => { newName[renamed[to]] = to; });

    if (models.length) {
      const wanted = manifest.main && files[manifest.main] ? manifest.main : null;
      const main = wanted || models.find((n) => /\.vrm$/i.test(n)) || models.find((n) => /\.glb$/i.test(n)) || models.find((n) => /\.gltf$/i.test(n)) || models[0];
      if (ext(main) === 'vrm' || ext(main) === 'glb') {
        const b = files[main];
        if (b.length < 20 || new TextDecoder().decode(b.subarray(0, 4)) !== 'glTF') throw new Error(main + ' is not a valid ' + ext(main).toUpperCase() + ' file.');
      }
      const head = ext(main) === 'fbx' ? {} : ext(main) === 'gltf' ? json(files[main]) : json(files[main].subarray(20, 20 + new DataView(files[main].buffer, files[main].byteOffset).getUint32(12, true)));
      const need = (head.extensionsRequired || []).filter((x) => x === 'KHR_draco_mesh_compression' || x === 'KHR_texture_basisu');
      if (need.length) throw new Error('This model uses compression the site cannot read (' + need.join(', ') + '). Export it again without Draco or KTX2.');
      if (ext(main) === 'gltf') {
        const dir = main.includes('/') ? main.slice(0, main.lastIndexOf('/') + 1) : '';
        [...(head.buffers || []), ...(head.images || [])].forEach((r) => {
          if (!r.uri || /^data:/i.test(r.uri)) return;
          const path = new URL(r.uri, 'https://z/' + dir).pathname.slice(1);
          const real = decodeURIComponent(path);
          if (/^[a-z]+:|^\/\//i.test(r.uri) || !files[real]) throw new Error('The .gltf file points to a missing or outside file: ' + r.uri);
          const to = newName[real], from = newName[main].split('/').slice(0, -1), t = to.split('/');
          while (from.length && t.length > 1 && from[0] === t[0]) { from.shift(); t.shift(); }
          r.uri = [...from.map(() => '..'), ...t].map(encodeURIComponent).join('/');
        });
        files[main] = new TextEncoder().encode(JSON.stringify(head));
      }
      Object.assign(config, { type: '3d', main: newName[main] });
      if (ext(main) === 'fbx') config.assets = names.filter((n) => /\.(png|jpe?g|webp)$/i.test(n)).map((n) => newName[n]);
    } else {
      const map = {};
      SPRITES.forEach((k) => {
        const given = manifest.sprites && manifest.sprites[k];
        const hit = given && files[given] ? given : names.find((n) => new RegExp('(^|/)' + k + '\\.(png|webp|jpe?g)$', 'i').test(n));
        if (hit) map[k] = newName[hit];
      });
      if (!map.idle) throw new Error('No model (.vrm, .glb, .gltf, .fbx) and no idle.png / idle.webp found.');
      Object.assign(config, { type: 'sprite', files: map });
    }
    const out = {}; names.forEach((n) => { out[newName[n]] = files[n]; });
    return { config, files: out, size: Object.values(out).reduce((a, b) => a + b.length, 0) };
  }

  function card({ sb, el, msgBox, active, builtins = [], archived = [], onChange }) {
    const base = window.MARKETERR_SUPABASE.url.replace(/\/$/, '') + '/storage/v1/object/public/' + BUCKET + '/';
    const msg = msgBox(), list = el('div', { class: 'nc-grid' }), editor = el('div', {}), ready = el('div', { class: 'nc-grid' }), oldList = el('div', { class: 'nc-grid' });
    const shelf = el('details', { style: 'margin-top:14px' }, el('summary', {}, 'Archived models'), oldList);
    let gone = archived.slice();

    /* ready-made Nova models: archiving only hides them from the picker, so it can always be undone */
    async function setArchivedBuiltin(id, on) {
      const next = on ? [...new Set([...gone, id])] : gone.filter((x) => x !== id);
      must(await sb.from('site_settings').upsert({ key: 'nova_archived', value: { ids: next } }, { onConflict: 'key' }));
      if (on && active.split(':')[0] === id) await setActive('');
      gone = next; onChange();
    }
    async function setArchived(row, on, live) {
      must(await sb.from('nova_characters').update({ archived: on }).eq('id', row.id));
      if (on && live) await setActive('');
      if (on) closeEditor();
      msg.set(on ? 'Archived. You can restore it below.' : 'Restored.', 'ok');
      if (on && live) onChange(); else await refresh();
    }
    let handle = null;
    const closeEditor = () => { if (handle) handle.dispose(); handle = null; if (window.__nlc) window.__nlc = null; editor.replaceChildren(); };
    const must = (r) => { if (r.error) throw new Error(r.error.message); return r.data; };
    const put = async (path, body, type) => must(await sb.storage.from(BUCKET).upload(path, new Blob([body], { type }), { upsert: true, contentType: type, cacheControl: '3600' }));
    const writeConfig = (row) => put(row.id + '/nova.json', JSON.stringify(Object.assign({}, row.config, { name: row.name, rev: row.rev, base: base + row.id + '/' })), 'application/json');
    const key = (row) => 'custom:' + row.id + ':' + row.rev;

    /* point the site at a character ('' = built-in Nova) */
    async function setActive(model) {
      const cur = must(await sb.from('site_settings').select('value').eq('key', 'nova_look').maybeSingle());
      const value = Object.assign({}, (cur && cur.value) || {}, { v: 1, model });
      if (model) value.view = '3d';
      must(await sb.from('site_settings').upsert({ key: 'nova_look', value }, { onConflict: 'key' }));
      try { localStorage.removeItem('mk:nova'); } catch (_) {}
      active = model;
    }

    async function refresh() {
      const r = await sb.from('nova_characters').select('*').order('created_at', { ascending: false });
      if (r.error) return msg.set('Could not load characters: ' + r.error.message, 'err');
      const builtin = el('div', { class: active ? 'card' : 'card live' }, el('b', {}, 'Nova (built-in)'), el('p', { class: 'sub' }, active ? 'Always available' : 'Live on the site'),
        active ? el('button', { class: 'btn sm', type: 'button', onclick: () => run(async () => { await setActive(''); onChange(); }) }, 'Use built-in') : null);
      const small = (title, ...btns) => el('div', { class: 'card' }, el('b', {}, title), el('div', { class: 'row' }, ...btns));
      ready.replaceChildren(...builtins.filter((m) => !gone.includes(m.id)).map((m) => small(m.name + (active.split(':')[0] === m.id ? ' · LIVE' : ''),
        el('button', { class: 'btn ghost sm', type: 'button', onclick: () => run(() => setArchivedBuiltin(m.id, true)) }, 'Archive'))));
      const old = builtins.filter((m) => gone.includes(m.id)).map((m) => small(m.name, el('button', { class: 'btn sm', type: 'button', onclick: () => run(() => setArchivedBuiltin(m.id, false)) }, 'Restore')))
        .concat(r.data.filter((row) => row.archived).map((row) => small(row.name,
          el('button', { class: 'btn sm', type: 'button', onclick: () => run(() => setArchived(row, false)) }, 'Restore'),
          el('button', { class: 'btn danger sm', type: 'button', onclick: () => run(() => remove(row, false)) }, 'Delete'))));
      oldList.replaceChildren(...(old.length ? old : [el('p', { class: 'sub' }, 'Nothing archived.')]));
      list.replaceChildren(builtin, ...r.data.filter((row) => !row.archived).map((row) => {
        const live = active.startsWith('custom:' + row.id + ':');
        return el('div', { class: live ? 'card live' : 'card' },
          row.thumb ? el('img', { src: base + row.id + '/' + row.thumb.split('/').map(encodeURIComponent).join('/') + '?v=' + row.rev, alt: '' }) : null,
          el('b', {}, row.name), el('p', { class: 'sub' }, (row.type === 'sprite' ? '2D sprites' : '3D model') + ' · ' + mb(row.size_bytes) + (live ? ' · LIVE' : row.status === 'draft' ? ' · draft' : '')),
          el('div', { class: 'row' },
            live ? null : el('button', { class: 'btn sm', type: 'button', onclick: () => run(() => activate(row)) }, 'Activate'),
            el('button', { class: 'btn ghost sm', type: 'button', onclick: () => run(() => edit(row)) }, 'Edit'),
            el('button', { class: 'btn ghost sm', type: 'button', onclick: () => run(() => setArchived(row, true, live)) }, 'Archive'),
            el('button', { class: 'btn danger sm', type: 'button', onclick: () => run(() => remove(row, live)) }, 'Delete')));
      }));
    }
    async function run(fn) { try { await fn(); } catch (e) { msg.set(e.message, 'err'); } }

    async function activate(row) {
      await writeConfig(row);
      must(await sb.from('nova_characters').update({ status: 'ready' }).eq('id', row.id));
      await setActive(key(row)); onChange();
    }

    async function remove(row, live) {
      if (!confirm('Delete "' + row.name + '" and all its files? This cannot be undone.' + (live ? ' The site will go back to built-in Nova.' : ''))) return;
      if (live) await setActive('');
      const paths = row.files.concat(['nova.json', 'thumb.png']).map((p) => row.id + '/' + p);
      must(await sb.storage.from(BUCKET).remove(paths));
      must(await sb.from('nova_characters').delete().eq('id', row.id));
      closeEditor(); msg.set('Deleted.', 'ok');
      if (live) onChange(); else await refresh();
    }

    async function edit(row, fresh) {
      await load(); closeEditor();
      const stage = el('div', { style: 'position:relative;width:100%;max-width:320px;height:420px;margin:0 auto' });
      const name = el('input', { type: 'text', value: row.name, maxlength: 60, 'aria-label': 'Character name' });
      const anims = Object.assign({}, row.config.anims);
      const cfg = Object.assign({}, row.config, { anims, name: row.name, rev: row.rev, base: base + row.id + '/' });
      const slider = (k, label, min, max, step) => el('label', { style: 'display:block' }, el('span', {}, label), el('input', { type: 'range', min, max, step, value: cfg[k] == null ? (k === 'scale' ? 1 : 0) : cfg[k], style: 'width:100%', oninput: (e) => { cfg[k] = +e.target.value; handle && handle.tune({ [k]: cfg[k] }); } }));
      const tests = el('div', { class: 'chips' }, ['idle', 'happy', 'excited', 'love', 'wink', 'speaking', 'thinking', 'surprised', 'wave'].map((k) => el('button', { type: 'button', class: 'chip', onclick: () => { if (!handle) return; if (k === 'wave') handle.gesture('wave'); else handle.mood(k); } }, k)));
      const tints = Object.assign({}, row.config.tints), colours = el('div', {});
      cfg.tints = tints;
      const rigBox = el('div', {}), maps = el('div', {}), made = el('p', { class: 'sub' }, 'Generating animations…');
      const save = async () => {
        const next = Object.assign({}, row, { name: name.value.trim().slice(0, 60) || row.name, rev: row.rev + 1, config: Object.assign({}, row.config, { scale: cfg.scale, x: cfg.x, y: cfg.y, rot: cfg.rot, height: cfg.height || 'auto', tints, anims, motion: cfg.motion || 'auto', bones: cfg.bones || {} }) });
        const shot = handle && handle.snapshot();
        if (shot) { await put(row.id + '/thumb.png', await (await fetch(shot)).blob(), 'image/png'); next.thumb = 'thumb.png'; }
        await writeConfig(next);
        must(await sb.from('nova_characters').update({ name: next.name, rev: next.rev, config: next.config, thumb: next.thumb }).eq('id', row.id));
        const live = active.startsWith('custom:' + row.id + ':');
        Object.assign(row, next);
        if (live) await setActive(key(row));
        return live;
      };
      editor.replaceChildren(el('div', { class: 'card nc-edit' }, el('h3', {}, 'Preview and settings'), el('div', { class: 'nc-view' }, stage, tests, made), el('div', {},
        el('label', { style: 'display:block' }, el('span', {}, 'Name'), name),
        slider('scale', 'Size', 0.4, 2, 0.01), slider('x', 'Left / right', -50, 50, 1), slider('y', 'Down / up', -50, 50, 1), slider('rot', 'Turn', -180, 180, 1),
        el('label', { style: 'display:block' }, el('span', {}, 'Height '), el('select', { value: cfg.height || 'auto', onchange: (e) => { cfg.height = e.target.value; handle && handle.tune({ height: cfg.height }); } }, [['auto', 'Automatic (from the character)'], ['short', 'Short'], ['medium', 'Medium'], ['tall', 'Tall']].map(([v, t]) => el('option', { value: v }, t)))),
        rigBox, colours, maps,
        el('div', { class: 'row nc-actions' },
          el('button', { class: 'btn ghost', type: 'button', onclick: () => run(async () => { const live = await save(); closeEditor(); msg.set(live ? 'Saved. The site shows the change within about 5 minutes.' : 'Saved as draft.', 'ok'); await refresh(); }) }, fresh ? 'Save draft' : 'Save'),
          el('button', { class: 'btn', type: 'button', onclick: () => run(async () => { await save(); await activate(row); }) }, 'Save and activate'),
          el('button', { class: 'btn ghost', type: 'button', onclick: closeEditor }, 'Close')))));
      /* which animations to use, and which bones: changing either reloads the preview */
      const reload = () => run(async () => { if (handle) handle.dispose(); handle = null; made.textContent = 'Generating animations…'; await show(); });
      const rigControls = () => {
        if (row.type === 'sprite') return;
        const pickBone = (k, label) => el('label', { style: 'display:block' }, el('span', {}, label), el('select', { value: (cfg.bones && cfg.bones[k]) || '', onchange: (e) => { cfg.bones = Object.assign({}, cfg.bones); if (e.target.value) cfg.bones[k] = e.target.value; else delete cfg.bones[k]; reload(); } },
          el('option', { value: '' }, 'Automatic' + (handle.found && handle.found[k] ? ' (' + handle.found[k] + ')' : ' (not found)')), handle.bones.map((n) => el('option', { value: n }, n))));
        const status = !handle.bones.length ? (handle.made.join(' ').includes('breathing, wave') ? '' : 'This file has no skeleton, so only whole-body movement is possible. It needs rigging first (Mixamo can do it for free).') : 'Skeleton found: ' + handle.bones.length + ' bones. If an arm or the head does not move, choose its bone below.';
        rigBox.replaceChildren(
          el('label', { style: 'display:block' }, el('span', {}, 'Animation source'), el('select', { value: cfg.motion || 'auto', onchange: (e) => { cfg.motion = e.target.value; reload(); } },
            el('option', { value: 'auto' }, 'Automatic'), el('option', { value: 'generate' }, 'Generate from the skeleton'), handle.fileClips ? el('option', { value: 'file' }, 'Play the animations in the file') : null)),
          status ? el('p', { class: 'sub' }, status) : null,
          handle.bones.length ? el('details', {}, el('summary', {}, 'Bones'), pickBone('head', 'Head'), pickBone('spine', 'Spine'), pickBone('armR', 'Arm on the left of the screen'), pickBone('armL', 'Arm on the right of the screen')) : null);
      };
      const show = async () => {
      handle = await window.MKCustom.mountConfig(stage, cfg, { camera: 'full' });
      window.__nlc = handle;
      rigControls();
      made.textContent = 'Animations ready automatically: ' + handle.made.join(', ') + '.';
      /* outfit and hair colours: whatever parts this character has, without skin, face and eyes */
      const wear = (handle.parts || []).filter((p) => !/(skin|face|eye|mouth|brow|lash|highlight|iris|white|teeth|tongue|body_00)/i.test(p)).slice(0, 24);
      if (wear.length) {
        const label = (p) => p.replace(/^N\d+_\d+_\d+_/, '').replace(/_\d+_(CLOTH|HAIR)( \(Instance\))?$/i, '').replace(/_/g, ' ');
        const inputs = wear.map((p) => el('input', { type: 'color', value: tints[p] || '#ffffff', 'aria-label': label(p) + ' colour', oninput: (e) => { tints[p] = e.target.value; handle.tune({ tints }); } }));
        colours.replaceChildren(el('p', { class: 'sub' }, 'Outfit and hair colours (white keeps the original):'), ...wear.map((p, i) => el('label', { style: 'display:flex;gap:8px;align-items:center' }, inputs[i], el('span', {}, label(p)))),
          el('button', { class: 'btn ghost sm', type: 'button', onclick: () => { wear.forEach((p, i) => { delete tints[p]; inputs[i].value = '#ffffff'; }); handle.tune({ tints }); } }, 'Original colours'));
      }
      maps.replaceChildren();
      if (handle.clips && handle.clips.length) maps.replaceChildren(el('p', { class: 'sub' }, 'Animations in this file:'), ...MOODS.map((k) => el('label', { style: 'display:block' }, el('span', {}, k + ' '), el('select', { value: anims[k] || '', onchange: (e) => { if (e.target.value) anims[k] = e.target.value; else delete anims[k]; handle.tune({ anims }); } }, el('option', { value: '' }, 'Automatic'), handle.clips.map((c) => el('option', { value: c }, c))))));
      };
      await show();
      if (fresh) { await save(); await refresh(); }
    }

    async function importZip(file) {
      closeEditor(); msg.set('Checking the ZIP…');
      const pack = await readZip(file);
      const names = Object.keys(pack.files);
      editor.replaceChildren(el('div', { class: 'card', style: 'margin-top:12px' }, el('h3', {}, pack.config.name),
        el('p', { class: 'sub' }, (pack.config.type === 'sprite' ? '2D sprite set (' + Object.keys(pack.config.files).join(', ') + ')' : '3D model: ' + pack.config.main) + ' · ' + names.length + ' files · ' + mb(pack.size)),
        el('ul', { class: 'list' }, names.slice(0, 30).map((n) => el('li', {}, el('span', {}, n), el('span', {}, mb(pack.files[n].length))))),
        el('div', { class: 'row' },
          el('button', { class: 'btn', type: 'button', onclick: (e) => { e.currentTarget.disabled = true; run(() => upload(pack)); } }, 'Upload and preview'),
          el('button', { class: 'btn ghost', type: 'button', onclick: () => { closeEditor(); msg.set(''); } }, 'Cancel'))));
      msg.set('Checks passed.', 'ok');
    }

    async function upload(pack) {
      const id = crypto.randomUUID(), names = Object.keys(pack.files), done = [];
      const { name, scale, x, y, rot, ...rest } = pack.config;
      const row = { id, name, type: rest.type === 'sprite' ? 'sprite' : '3d', size_bytes: pack.size, files: names, rev: 1, status: 'draft', thumb: rest.type === 'sprite' ? rest.files.idle : null, config: Object.assign({ scale, x, y, rot }, rest) };
      try {
        for (const n of names) { msg.set('Uploading ' + (done.length + 1) + ' of ' + names.length + '…'); await put(id + '/' + n, pack.files[n], MIME[ext(n)]); done.push(id + '/' + n); }
        must(await sb.from('nova_characters').insert(row));
      } catch (e) { if (done.length) await sb.storage.from(BUCKET).remove(done); throw e; }
      msg.set('Uploaded as a draft. Check the preview, then activate.', 'ok');
      await refresh(); await edit(row, true);
    }

    const pickFile = (f) => { if (f) run(() => importZip(f)); };
    const input = el('input', { type: 'file', accept: '.zip,application/zip', style: 'display:none', onchange: (e) => { pickFile(e.target.files[0]); e.target.value = ''; } });
    const drop = el('button', { type: 'button', class: 'nc-drop', onclick: () => input.click(),
      ondragover: (e) => { e.preventDefault(); }, ondrop: (e) => { e.preventDefault(); pickFile(e.dataTransfer.files[0]); } }, 'Drop a character ZIP here, or click to choose');
    refresh();
    return el('div', { class: 'card', style: 'margin-top:14px' }, el('h2', {}, 'Custom characters'),
      el('p', { class: 'sub' }, 'ZIP with a .vrm, .glb, .gltf or .fbx model (textures as PNG, JPG or WebP), or 2D sprites named idle, talk, blink, wave (PNG or WebP). Up to 50 MB. Only use characters whose licence allows a business website.'),
      drop, input, msg, list, editor, builtins.length ? el('h3', { style: 'margin-top:14px' }, 'Ready-made Nova models') : '', ready, shelf);
  }
  window.MKCharacters = { card, readZip };
})();
