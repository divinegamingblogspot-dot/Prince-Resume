/* marketerr admin panel. Talks to Supabase with the public key + the admin's login.
   Every write is protected by Row Level Security (public.is_admin()), so this file holds no secrets.
   All user-supplied text is rendered with textContent (never innerHTML). */
(function () {
  'use strict';
  const cfg = window.MARKETERR_SUPABASE || {};
  const app = document.getElementById('app');
  if (!window.supabase || !cfg.url || !cfg.anonKey) { app.textContent = 'Supabase is not configured.'; return; }
  const sb = window.supabase.createClient(cfg.url, cfg.anonKey, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });

  /* ---------- helpers ---------- */
  function el(tag, props, ...kids) {
    const n = document.createElement(tag); let late = null;
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'value') late = v;
      else if (k === 'checked') n.checked = !!v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) { if (kid == null || kid === false) continue; n.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
    if (late !== null) n.value = late;
    return n;
  }
  const fmt = (d) => new Date(d).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  const safeUrl = (u) => { u = String(u || '').trim(); if (!u) return ''; if (/^\s*(javascript|data|vbscript):/i.test(u)) return null; return /^(https?:\/\/|mailto:|tel:|\/|[A-Za-z0-9_\-./#?=&%]+$)/.test(u) ? u : null; };
  function msgBox() { const m = el('div', { class: 'msg', role: 'status' }); m.set = (t, cls) => { m.textContent = t; m.className = 'msg' + (cls ? ' ' + cls : ''); }; return m; }
  async function copy(text, btn) { try { await navigator.clipboard.writeText(text); const o = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => (btn.textContent = o), 1200); } catch (_) { prompt('Copy this:', text); } }

  const state = { user: null, tab: 'dashboard', leads: [], filter: 'all', q: '' };
  let routing = 0;

  /* ---------- auth ---------- */
  sb.auth.onAuthStateChange((event, session) => {
    if (event === 'TOKEN_REFRESHED') return;
    setTimeout(() => route(session), 0); /* never await Supabase calls inside this callback */
  });

  async function route(session) {
    const id = ++routing;
    if (!session) { state.user = null; return showLogin(); }
    const { data, error } = await sb.rpc('is_admin');
    if (id !== routing) return;
    if (error || data !== true) { state.user = null; return showDenied(session.user); }
    state.user = session.user;
    try { localStorage.setItem('mk:noTrack', '1'); } catch (_) {}
    if (location.hash.includes('access_token')) history.replaceState(null, '', location.pathname);
    showApp();
  }

  function showLogin(note) {
    const mMail = msgBox(), mPass = msgBox();
    const email = el('input', { type: 'email', id: 'em', autocomplete: 'email', placeholder: 'you@gmail.com', required: true });
    const em2 = el('input', { type: 'email', autocomplete: 'email', placeholder: 'you@gmail.com', required: true });
    const pw = el('input', { type: 'password', autocomplete: 'current-password', placeholder: 'Password', required: true });
    const send = el('button', { class: 'btn', type: 'submit' }, 'Email me a login link');
    const form = el('form', { onsubmit: async (e) => {
      e.preventDefault(); send.disabled = true; mMail.set('Sending…');
      const { error } = await sb.auth.signInWithOtp({ email: email.value.trim(), options: { emailRedirectTo: location.origin + location.pathname } });
      send.disabled = false;
      mMail.set(error ? 'Could not send: ' + error.message : 'Check your inbox for the login link (it can take a minute).', error ? 'err' : 'ok');
    } }, el('label', { for: 'em' }, 'Admin email'), email, el('div', { class: 'row', style: 'margin-top:14px' }, send), mMail);
    const go = el('button', { class: 'btn ghost', type: 'submit' }, 'Sign in with password');
    const pform = el('form', { onsubmit: async (e) => {
      e.preventDefault(); go.disabled = true; mPass.set('Signing in…');
      const { error } = await sb.auth.signInWithPassword({ email: em2.value.trim(), password: pw.value });
      go.disabled = false; if (error) mPass.set(error.message, 'err');
    } }, el('label', {}, 'Email'), em2, el('label', {}, 'Password'), pw, el('div', { class: 'row', style: 'margin-top:14px' }, go), mPass);
    app.replaceChildren(el('div', { class: 'login wrap' }, el('div', { class: 'card' },
      el('h1', {}, 'marketerr admin'), el('p', {}, 'Private area. Only the admin email can sign in.'),
      form, el('div', { class: 'sep' }, 'or, if you have set a password'), pform,
      note ? el('div', { class: 'note' }, note) : null,
      el('div', { class: 'note' }, 'Login emails are sent by Supabase and are limited per hour. If one does not arrive, wait a few minutes before asking again.'))));
  }

  function showDenied(user) {
    app.replaceChildren(el('div', { class: 'login wrap' }, el('div', { class: 'card' },
      el('h1', {}, 'Not on the admin list'),
      el('p', {}, 'You are signed in as ' + (user && user.email) + ', but this account is not allowed to manage the site.'),
      el('div', { class: 'row', style: 'margin-top:14px' }, el('button', { class: 'btn', onclick: () => sb.auth.signOut() }, 'Sign out')))));
  }

  /* ---------- shell ---------- */
  const TABS = [['dashboard', 'Dashboard'], ['leads', 'Leads'], ['content', 'Site content'], ['testimonials', 'Testimonials'], ['updates', 'Updates'], ['media', 'Media'], ['account', 'Account']];
  let badge;
  function showApp() {
    badge = el('span', { class: 'badge', hidden: true });
    const tabs = el('nav', { class: 'tabs', 'aria-label': 'Admin sections' }, TABS.map(([k, l]) => {
      const b = el('button', { type: 'button', 'data-tab': k, onclick: () => go(k) }, l, k === 'leads' ? badge : null);
      return b;
    }));
    app.replaceChildren(
      el('header', { class: 'bar' }, el('div', { class: 'wrap' }, el('a', { class: 'brand', href: './' }, 'marketerr', el('span', {}, '.'), el('small', {}, 'admin')), tabs,
        el('span', { class: 'who' }, state.user.email), el('button', { class: 'btn ghost sm', onclick: () => sb.auth.signOut() }, 'Sign out'))),
      el('main', {}, el('div', { class: 'wrap', id: 'view' })));
    go(state.tab); refreshBadge();
    clearInterval(showApp.t); showApp.t = setInterval(refreshBadge, 90000);
  }
  async function refreshBadge() {
    const { count } = await sb.from('leads').select('id', { count: 'exact', head: true }).eq('status', 'new');
    if (!badge) return; badge.textContent = count || 0; badge.hidden = !count;
  }
  function go(tab) {
    state.tab = tab;
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.tab === tab)));
    const v = document.getElementById('view'); v.replaceChildren(el('p', { class: 'empty' }, 'Loading…'));
    ({ dashboard, leads: renderLeads, content: renderContent, testimonials: () => crud(TESTI), updates: () => crud(UPD), media: renderMedia, account: renderAccount }[tab])();
  }
  const view = () => document.getElementById('view');
  const header = (t, p, extra) => el('div', { class: 'head' }, el('div', {}, el('h1', {}, t), p ? el('p', {}, p) : null), extra || null);

  /* ---------- dashboard ---------- */
  async function dashboard() {
    const [{ data: s, error }, { data: recent }] = await Promise.all([
      sb.rpc('admin_stats'),
      sb.from('leads').select('*').order('created_at', { ascending: false }).limit(5)]);
    if (error) return view().replaceChildren(header('Dashboard'), el('p', { class: 'empty' }, 'Could not load stats: ' + error.message));
    const stat = (n, l) => el('div', { class: 'card stat' }, el('b', {}, n), el('span', {}, l));
    const max = Math.max(1, ...s.daily.map((d) => d.n));
    const bars = el('div', { class: 'bars', role: 'img', 'aria-label': 'Page views, last 14 days' }, s.daily.map((d) => el('div', { style: 'height:' + Math.max(2, Math.round((d.n / max) * 100)) + '%', 'data-t': d.d + ': ' + d.n })));
    const list = (rows) => rows.length ? el('ul', { class: 'list' }, rows.map((r) => el('li', {}, el('span', { title: r.k }, r.k), el('span', {}, r.n)))) : el('p', { class: 'empty' }, 'No data yet');
    view().replaceChildren(header('Dashboard', 'How the site and your enquiries are doing.', el('button', { class: 'btn ghost sm', onclick: dashboard }, 'Refresh')),
      el('div', { class: 'grid g4' }, stat(s.leads_new, 'New enquiries'), stat(s.leads_total, 'All enquiries'), stat(s.views_today, 'Views today'), stat(s.views_7, 'Views, 7 days'), stat(s.views_30, 'Views, 30 days')),
      el('div', { class: 'grid g2', style: 'margin-top:14px' },
        el('div', { class: 'card' }, el('h2', {}, 'Page views, last 14 days'), el('p', { class: 'sub' }, 'Your own visits are not counted on this browser.'), bars),
        el('div', { class: 'card' }, el('h2', {}, 'Latest enquiries'), recent && recent.length ? el('ul', { class: 'list' }, recent.map((l) => el('li', {}, el('span', {}, l.name + ' · ' + (l.service || 'no service')), el('span', { class: 'st-' + l.status }, l.status)))) : el('p', { class: 'empty' }, 'None yet'),
          el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { class: 'btn sm', onclick: () => go('leads') }, 'Open leads'))),
        el('div', { class: 'card' }, el('h2', {}, 'Top pages (30 days)'), list(s.top_pages)),
        el('div', { class: 'card' }, el('h2', {}, 'Where visitors come from (30 days)'), list(s.top_refs)),
        el('div', { class: 'card' }, el('h2', {}, 'Devices (30 days)'), list(s.devices))));
  }

  /* ---------- leads ---------- */
  const STATUSES = ['new', 'contacted', 'won', 'lost', 'spam'];
  async function renderLeads() {
    const { data, error } = await sb.from('leads').select('*').order('created_at', { ascending: false }).limit(500);
    if (error) return view().replaceChildren(header('Leads'), el('p', { class: 'empty' }, 'Could not load: ' + error.message));
    state.leads = data; drawLeads();
  }
  function drawLeads() {
    const counts = { all: state.leads.length }; STATUSES.forEach((s) => (counts[s] = state.leads.filter((l) => l.status === s).length));
    const q = state.q.toLowerCase();
    const rows = state.leads.filter((l) => (state.filter === 'all' || l.status === state.filter) && (!q || [l.name, l.email, l.message, l.service].join(' ').toLowerCase().includes(q)));
    const chips = el('div', { class: 'chips' }, ['all', ...STATUSES].map((s) => el('button', { class: 'chip', type: 'button', 'aria-pressed': String(state.filter === s), onclick: () => { state.filter = s; drawLeads(); } }, s + ' (' + counts[s] + ')')));
    const search = el('input', { type: 'text', placeholder: 'Search name, email or message', value: state.q, style: 'max-width:300px', oninput: (e) => { state.q = e.target.value; clearTimeout(search.t); search.t = setTimeout(() => { drawLeads(); const n = document.querySelector('input[placeholder^="Search"]'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 250); } });
    view().replaceChildren(header('Leads', 'Enquiries from the Start a project form.', el('div', { class: 'row' }, search, el('button', { class: 'btn ghost sm', onclick: renderLeads }, 'Refresh'), el('button', { class: 'btn ghost sm', onclick: () => exportLeads(rows) }, 'Export CSV'))), chips,
      rows.length ? rows.map(leadCard) : el('p', { class: 'empty' }, state.leads.length ? 'No enquiries match this filter.' : 'No enquiries yet. They will appear here the moment someone submits the form.'));
    refreshBadge();
  }
  function exportLeads(rows) {
    const cols = ['created_at', 'name', 'email', 'service', 'timing', 'budget', 'status', 'message', 'notes'];
    const q = (v) => { v = v == null ? '' : String(v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    const csv = [cols.join(',')].concat(rows.map((r) => cols.map((c) => q(r[c])).join(','))).join('\r\n');
    const a = el('a', { href: URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })), download: 'marketerr-leads-' + new Date().toISOString().slice(0, 10) + '.csv' });
    document.body.append(a); a.click(); a.remove();
  }
  function leadCard(l) {
    const m = msgBox();
    const status = el('select', { 'aria-label': 'Status', value: l.status, onchange: async (e) => {
      const { error } = await sb.from('leads').update({ status: e.target.value }).eq('id', l.id);
      if (error) { m.set(error.message, 'err'); e.target.value = l.status; return; }
      l.status = e.target.value; drawLeads();
    } }, STATUSES.map((s) => el('option', { value: s }, s)));
    const notes = el('textarea', { placeholder: 'Private notes (only you see these)', maxlength: 4000, onblur: async (e) => {
      if ((l.notes || '') === e.target.value) return;
      const { error } = await sb.from('leads').update({ notes: e.target.value }).eq('id', l.id);
      if (error) m.set(error.message, 'err'); else { l.notes = e.target.value; m.set('Notes saved', 'ok'); setTimeout(() => m.set(''), 1500); }
    } }); notes.value = l.notes || '';
    const subject = encodeURIComponent('Re: your enquiry' + (l.service ? ' about ' + l.service : ''));
    const del = el('button', { class: 'btn danger sm', onclick: async () => {
      if (!confirm('Delete the enquiry from ' + l.name + '? This cannot be undone.')) return;
      const { error } = await sb.from('leads').delete().eq('id', l.id);
      if (error) return m.set(error.message, 'err'); state.leads = state.leads.filter((x) => x.id !== l.id); drawLeads();
    } }, 'Delete');
    return el('article', { class: 'lead' + (l.status === 'new' ? ' new' : '') },
      el('div', { class: 'lead-top' }, el('div', {}, el('h3', {}, l.name), el('div', { class: 'meta' }, l.email + ' · ' + fmt(l.created_at))), status),
      el('div', { style: 'margin-top:8px' }, [l.service, l.timing, l.budget && 'Budget: ' + l.budget].filter(Boolean).map((t) => el('span', { class: 'tag' }, t))),
      el('div', { class: 'msgtext' }, l.message), notes,
      el('div', { class: 'row', style: 'margin-top:12px' }, el('a', { class: 'btn sm', href: 'mailto:' + encodeURIComponent(l.email).replace('%40', '@') + '?subject=' + subject }, 'Reply by email'),
        (() => { const b = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy email'); b.onclick = () => copy(l.email, b); return b; })(), del), m);
  }

  /* ---------- generic form fields ---------- */
  function field(def, val) {
    const id = 'f' + Math.random().toString(36).slice(2, 8);
    let input, wrap;
    if (def.t === 'check') {
      input = el('input', { type: 'checkbox', id, checked: !!val });
      wrap = el('label', { class: 'check', for: id }, input, def.l);
      return { wrap, get: () => input.checked };
    }
    if (def.t === 'area' || def.t === 'lines') {
      input = el('textarea', { id, maxlength: def.max || 1200, placeholder: def.p || '' }); input.value = def.t === 'lines' ? (val || []).join('\n') : val || '';
    } else if (def.t === 'image') {
      input = el('input', { type: 'text', id, placeholder: 'https://… or upload below', value: val || '' });
      const prev = el('img', { class: 'thumb', alt: '', src: val || '', hidden: !val });
      input.addEventListener('input', () => { prev.src = input.value; prev.hidden = !input.value; });
      const file = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif', onchange: async (e) => {
        const f = e.target.files[0]; if (!f) return; mm.set('Uploading…');
        const url = await uploadImage(f).catch((er) => { mm.set(er.message, 'err'); return null; });
        if (url) { input.value = url; prev.src = url; prev.hidden = false; mm.set('Uploaded. Remember to Save.', 'ok'); }
      } });
      const mm = msgBox();
      wrap = el('div', {}, el('label', { for: id }, def.l), el('div', { class: 'row' }, prev, el('div', { style: 'flex:1;min-width:200px' }, input, file)), mm);
      return { wrap, get: () => input.value.trim() };
    } else {
      input = el('input', { type: def.t === 'url' ? 'text' : def.t || 'text', id, maxlength: def.max || 300, placeholder: def.p || '', value: val == null ? '' : val });
    }
    wrap = el('div', {}, el('label', { for: id }, def.l), input);
    return {
      wrap,
      get: () => {
        const v = input.value.trim();
        if (def.t === 'lines') return v.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 5).map((x) => x.slice(0, 140));
        if (def.t === 'number') return parseInt(v, 10) || 0;
        if (def.t === 'url') { const s = safeUrl(v); if (s === null) throw new Error('"' + def.l + '" must be a normal link (https://…, a page like work.html, mailto: or tel:)'); return s; }
        return v;
      },
    };
  }
  async function uploadImage(file) {
    if (file.size > 5 * 1024 * 1024) throw new Error('Image is over 5 MB. Please resize it first.');
    const ext = (file.name.split('.').pop() || 'png').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5);
    const base = file.name.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'image';
    const path = Date.now() + '-' + base + '.' + ext;
    const { error } = await sb.storage.from('site-media').upload(path, file, { contentType: file.type, cacheControl: '31536000' });
    if (error) throw error;
    return sb.storage.from('site-media').getPublicUrl(path).data.publicUrl;
  }

  /* ---------- site content (settings) ---------- */
  const SETTINGS = [
    { key: 'announcement', title: 'Announcement bar', sub: 'A slim bar at the very top of every page. Good for a launch, an offer or "booking projects for January".', fields: [
      { n: 'enabled', t: 'check', l: 'Show the bar on the site' }, { n: 'text', l: 'Message', max: 160, p: 'Now booking website projects for January' }, { n: 'link', t: 'url', l: 'Link (optional)', p: 'start-a-project.html' }] },
    { key: 'availability', title: 'Availability line', sub: 'The small status line on the home page card.', fields: [{ n: 'text', l: 'Text', max: 120 }] },
    { key: 'booking', title: 'Book a call button', sub: 'Paste a Calendly, Cal.com or Google Calendar booking link. A "Book a call" button then appears on the home page and footer. Leave empty to hide it.', fields: [
      { n: 'url', t: 'url', l: 'Booking link', p: 'https://cal.com/yourname' }, { n: 'label', l: 'Button text', max: 30 }] },
    { key: 'socials', title: 'Social links', sub: 'Shown in the site footer when filled in. WhatsApp can be a phone number with country code or a wa.me link.', fields: [
      { n: 'linkedin', t: 'url', l: 'LinkedIn URL' }, { n: 'instagram', t: 'url', l: 'Instagram URL' }, { n: 'whatsapp', l: 'WhatsApp number or link', p: '+91 7007479113' }, { n: 'x', t: 'url', l: 'X / Twitter URL' }] },
    { key: 'featured', title: 'Featured work card (home page)', sub: 'The card beside the home page headline. Turn it on to replace the default Multybyte card with your own.', fields: [
      { n: 'enabled', t: 'check', l: 'Use my own featured card' }, { n: 'label', l: 'Small label', max: 40, p: 'Featured work' }, { n: 'title', l: 'Title', max: 100 },
      { n: 'desc', t: 'area', l: 'Short description', max: 300 }, { n: 'bullets', t: 'lines', l: 'Bullet points (one per line, up to 5)' }, { n: 'link', t: 'url', l: 'Link' }, { n: 'link_label', l: 'Link text', max: 40, p: 'Read the case study' }] },
  ];
  async function renderContent() {
    const { data, error } = await sb.from('site_settings').select('*');
    if (error) return view().replaceChildren(header('Site content'), el('p', { class: 'empty' }, error.message));
    const vals = {}; data.forEach((r) => (vals[r.key] = r.value));
    view().replaceChildren(header('Site content', 'Changes go live on the public site within a few minutes.'),
      el('div', { class: 'grid g2' }, SETTINGS.map((def) => {
        const fs = def.fields.map((f) => ({ f, c: field(f, (vals[def.key] || {})[f.n]) })); const m = msgBox();
        const save = el('button', { class: 'btn', type: 'submit' }, 'Save');
        const form = el('form', { class: 'card', onsubmit: async (e) => {
          e.preventDefault(); save.disabled = true;
          try {
            const value = {}; fs.forEach(({ f, c }) => (value[f.n] = c.get()));
            const { error: er } = await sb.from('site_settings').upsert({ key: def.key, value }, { onConflict: 'key' });
            m.set(er ? er.message : 'Saved. The site updates within a few minutes.', er ? 'err' : 'ok');
          } catch (er) { m.set(er.message, 'err'); }
          save.disabled = false;
        } }, el('h2', {}, def.title), el('p', { class: 'sub' }, def.sub), fs.map(({ c }) => c.wrap), el('div', { class: 'row', style: 'margin-top:14px' }, save), m);
        return form;
      })));
  }

  /* ---------- testimonials + updates (generic list editor) ---------- */
  const TESTI = { table: 'testimonials', title: 'Testimonials', blurb: 'Only add real feedback from real people, with their permission. Published ones appear on the home and Studio pages.', add: 'Add testimonial', order: [['sort', true], ['created_at', false]], blank: { name: '', role: '', company: '', quote: '', image_url: '', published: false, sort: 0 }, label: (r) => r.name || 'New testimonial', fields: [
    { n: 'name', l: 'Name', max: 120 }, { n: 'role', l: 'Role', max: 160 }, { n: 'company', l: 'Company', max: 160 }, { n: 'quote', t: 'area', l: 'What they said', max: 1200 },
    { n: 'image_url', t: 'image', l: 'Photo (optional)' }, { n: 'sort', t: 'number', l: 'Order (smaller shows first)' }, { n: 'published', t: 'check', l: 'Published on the site' }], required: ['name', 'quote'] };
  const UPD = { table: 'updates', title: 'Updates', blurb: 'Short news for the home page: a launch, a new case study, a certification. Pinned updates stay on top.', add: 'Add update', order: [['pinned', false], ['happened_on', false]], blank: { happened_on: new Date().toISOString().slice(0, 10), title: '', body: '', link: '', published: false, pinned: false }, label: (r) => r.title || 'New update', fields: [
    { n: 'happened_on', t: 'date', l: 'Date' }, { n: 'title', l: 'Title', max: 160 }, { n: 'body', t: 'area', l: 'Details (optional)', max: 1000 }, { n: 'link', t: 'url', l: 'Link (optional)' },
    { n: 'pinned', t: 'check', l: 'Pin to top' }, { n: 'published', t: 'check', l: 'Published on the site' }], required: ['title'] };

  async function crud(C) {
    let q = sb.from(C.table).select('*'); C.order.forEach(([c, asc]) => (q = q.order(c, { ascending: asc })));
    const { data, error } = await q;
    if (error) return view().replaceChildren(header(C.title), el('p', { class: 'empty' }, error.message));
    const list = el('div', {});
    const addBtn = el('button', { class: 'btn', onclick: () => list.prepend(card({ ...C.blank, __new: true })) }, C.add);
    function card(row) {
      const fs = C.fields.map((f) => ({ f, c: field(f, row[f.n]) })); const m = msgBox();
      const wrap = el('form', { class: 'item' + (row.published ? '' : ' off') });
      const save = el('button', { class: 'btn', type: 'submit' }, 'Save');
      const del = el('button', { class: 'btn danger', type: 'button', onclick: async () => {
        if (row.__new) return wrap.remove();
        if (!confirm('Delete "' + C.label(row) + '"? This cannot be undone.')) return;
        const { error: er } = await sb.from(C.table).delete().eq('id', row.id);
        if (er) m.set(er.message, 'err'); else wrap.remove();
      } }, row.__new ? 'Discard' : 'Delete');
      wrap.addEventListener('submit', async (e) => {
        e.preventDefault(); save.disabled = true;
        try {
          const rec = {}; fs.forEach(({ f, c }) => (rec[f.n] = c.get()));
          for (const r of C.required) if (!rec[r]) throw new Error('Please fill in: ' + C.fields.find((f) => f.n === r).l);
          ['role', 'company', 'image_url', 'body', 'link'].forEach((k) => { if (k in rec && rec[k] === '') rec[k] = null; });
          const res = row.__new ? await sb.from(C.table).insert(rec).select().single() : await sb.from(C.table).update(rec).eq('id', row.id).select().single();
          if (res.error) throw res.error;
          wrap.replaceWith(card(res.data));
        } catch (er) { m.set(er.message, 'err'); save.disabled = false; }
      });
      wrap.append(el('div', { class: 'cols' }, fs.map(({ c }) => c.wrap)), el('div', { class: 'row', style: 'margin-top:14px' }, save, del), m);
      return wrap;
    }
    data.forEach((r) => list.append(card(r)));
    view().replaceChildren(header(C.title, C.blurb, addBtn), list.children.length ? list : el('p', { class: 'empty' }, 'Nothing here yet. Click "' + C.add + '" to start.'));
    if (!list.children.length) { view().append(list); }
  }

  /* ---------- media ---------- */
  async function renderMedia() {
    const m = msgBox(), grid = el('div', { class: 'media' });
    const file = el('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/gif,image/svg+xml', multiple: true, onchange: async (e) => {
      for (const f of e.target.files) { m.set('Uploading ' + f.name + '…'); try { await uploadImage(f); } catch (er) { m.set(er.message, 'err'); return; } }
      m.set('Uploaded.', 'ok'); load();
    } });
    async function load() {
      const { data, error } = await sb.storage.from('site-media').list('', { limit: 200, sortBy: { column: 'created_at', order: 'desc' } });
      if (error) return grid.replaceChildren(el('p', { class: 'empty' }, error.message));
      const files = (data || []).filter((f) => f.name && !f.name.startsWith('.'));
      grid.replaceChildren(...(files.length ? files.map((f) => {
        const url = sb.storage.from('site-media').getPublicUrl(f.name).data.publicUrl;
        const cp = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy link'); cp.onclick = () => copy(url, cp);
        const rm = el('button', { class: 'btn danger sm', type: 'button', onclick: async () => {
          if (!confirm('Delete this image? Pages that use it will lose it.')) return;
          const { error: er } = await sb.storage.from('site-media').remove([f.name]); if (er) m.set(er.message, 'err'); else load();
        } }, 'Delete');
        return el('figure', {}, el('img', { src: url, alt: '', loading: 'lazy' }), el('figcaption', {}, f.name), el('div', { class: 'row' }, cp, rm));
      }) : [el('p', { class: 'empty' }, 'No images yet.')]));
    }
    view().replaceChildren(header('Media', 'Images you upload here get a public link you can use in testimonials and updates. Max 5 MB each.'),
      el('div', { class: 'card', style: 'margin-bottom:14px' }, el('label', {}, 'Upload images'), file, m), grid);
    load();
  }

  /* ---------- account ---------- */
  function renderAccount() {
    const m = msgBox(), pw = el('input', { type: 'password', autocomplete: 'new-password', minlength: 10, placeholder: 'At least 10 characters' });
    const form = el('form', { class: 'card', onsubmit: async (e) => {
      e.preventDefault(); if (pw.value.length < 10) return m.set('Use at least 10 characters.', 'err');
      const { error } = await sb.auth.updateUser({ password: pw.value });
      m.set(error ? error.message : 'Password saved. You can now also sign in with email + password.', error ? 'err' : 'ok'); if (!error) pw.value = '';
    } }, el('h2', {}, 'Password'), el('p', { class: 'sub' }, 'Optional. Lets you sign in without waiting for an email.'), el('label', {}, 'New password'), pw, el('div', { class: 'row', style: 'margin-top:14px' }, el('button', { class: 'btn', type: 'submit' }, 'Save password')), m);
    view().replaceChildren(header('Account'), el('div', { class: 'grid g2' }, el('div', { class: 'card' }, el('h2', {}, 'Signed in'), el('p', { class: 'sub' }, state.user.email),
      el('div', { class: 'row' }, el('button', { class: 'btn ghost', onclick: () => sb.auth.signOut() }, 'Sign out'), el('button', { class: 'btn ghost', onclick: () => sb.auth.signOut({ scope: 'global' }) }, 'Sign out everywhere'))), form));
  }
})();
