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
  let toastT;
  function toast(text, undo) {
    document.querySelectorAll('.toast').forEach((t) => t.remove()); clearTimeout(toastT);
    const t = el('div', { class: 'toast', role: 'status' }, el('span', {}, text),
      undo ? el('button', { class: 'btn sm', type: 'button', onclick: async () => { t.remove(); try { await undo(); } catch (e) { alert(e.message); } } }, 'Undo') : null,
      el('button', { class: 'btn ghost sm', type: 'button', 'aria-label': 'Dismiss', onclick: () => t.remove() }, '\u00d7'));
    document.body.append(t); toastT = setTimeout(() => t.remove(), 9000);
  }
  const nowIso = () => new Date().toISOString();
  async function copy(text, btn) { try { await navigator.clipboard.writeText(text); const o = btn.textContent; btn.textContent = 'Copied'; setTimeout(() => (btn.textContent = o), 1200); } catch (_) { prompt('Copy this:', text); } }

  let savedView = 'board'; try { savedView = localStorage.getItem('mk:leadview') || (innerWidth < 760 ? 'list' : 'board'); } catch (_) {}
  const state = { user: null, tab: 'dashboard', leads: [], filter: 'all', q: '', view: savedView, sel: new Set() };
  let routing = 0;

  function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); }
  function toggleTheme() { const n = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'; applyTheme(n); try { localStorage.setItem('mk:admin-theme', n); } catch (_) {} }
  try { applyTheme(localStorage.getItem('mk:admin-theme') || 'light'); } catch (_) {}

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
    const acc = await sb.rpc('my_access'); state.access = (acc && acc.data) || { role: 'member', tabs: [] };
    if (id !== routing) return;
    try { localStorage.setItem('mk:noTrack', '1'); } catch (_) {}
    if (location.hash.includes('access_token')) history.replaceState(null, '', location.pathname);
    showApp();
  }

  function showLogin(note) {
    const m = msgBox();
    let target = null; /* { kind: 'email'|'phone', value } once a code was sent */
    const who = el('input', { type: 'text', id: 'who', autocomplete: 'username', inputmode: 'email', placeholder: 'you@gmail.com or 98765 43210', required: true });
    const send = el('button', { class: 'btn', type: 'submit' }, 'Send me a code');
    const code = el('input', { type: 'text', id: 'otp', autocomplete: 'one-time-code', inputmode: 'numeric', pattern: '[0-9]*', maxlength: 10, placeholder: 'Enter the code', required: true });
    const verify = el('button', { class: 'btn', type: 'submit' }, 'Sign in');
    const again = el('button', { class: 'btn ghost', type: 'button', onclick: () => { target = null; codeForm.hidden = true; form.hidden = false; m.set(''); who.focus(); } }, 'Use a different email or number');
    const asTarget = (raw) => {
      const v = raw.trim();
      if (v.includes('@')) return { kind: 'email', value: v.toLowerCase() };
      let d = v.replace(/[^0-9]/g, ''); if (d.length === 10) d = '91' + d; else if (d.length === 11 && d[0] === '0') d = '91' + d.slice(1);
      return d.length >= 8 && d.length <= 15 ? { kind: 'phone', value: '+' + d } : null;
    };
    const form = el('form', { onsubmit: async (e) => {
      e.preventDefault(); const t = asTarget(who.value);
      if (!t) return m.set('Enter a valid email address or mobile number.', 'err');
      send.disabled = true; m.set('Sending…');
      const { error } = await sb.auth.signInWithOtp(t.kind === 'email' ? { email: t.value, options: { shouldCreateUser: false, emailRedirectTo: location.origin + location.pathname } } : { phone: t.value, options: { shouldCreateUser: false } });
      send.disabled = false;
      if (error) {
        const msg = /sms|provider|phone/i.test(error.message) && t.kind === 'phone' ? 'Phone codes are not switched on yet. Sign in with your email for now.' : /signups not allowed|not found|invalid/i.test(error.message) ? 'This email or number is not on the list.' : 'Could not send the code: ' + error.message;
        return m.set(msg, 'err');
      }
      target = t; form.hidden = true; codeForm.hidden = false; sentTo.textContent = t.kind === 'email' ? 'We sent a code to ' + t.value + '. Enter it below, or tap the link in the email.' : 'We sent a code by SMS to ' + t.value + '. Enter it below.';
      m.set(''); code.value = ''; code.focus();
    } }, el('label', { for: 'who' }, 'Email or mobile number'), who, el('div', { class: 'row', style: 'margin-top:14px' }, send));
    const sentTo = el('p', { class: 'meta' });
    const codeForm = el('form', { hidden: true, onsubmit: async (e) => {
      e.preventDefault(); if (!target) return; verify.disabled = true; m.set('Checking…');
      const token = code.value.replace(/[^0-9]/g, '');
      const { error } = await sb.auth.verifyOtp(target.kind === 'email' ? { email: target.value, token, type: 'email' } : { phone: target.value, token, type: 'sms' });
      verify.disabled = false; if (error) m.set(/expired|invalid/i.test(error.message) ? 'That code is wrong or has expired. Check it, or ask for a new one.' : error.message, 'err');
    } }, sentTo, el('label', { for: 'otp' }, 'One-time code'), code, el('div', { class: 'row', style: 'margin-top:14px;flex-wrap:wrap;gap:8px' }, verify, again));
    app.replaceChildren(el('div', { class: 'login wrap' }, el('div', { class: 'card' },
      el('h1', {}, 'marketerr admin'), el('p', {}, 'Private area for the owner and invited members. Sign in with a one-time code.'),
      form, codeForm, m,
      note ? el('div', { class: 'note' }, note) : null,
      el('div', { class: 'note' }, 'Codes expire after a short time. Emails are sent by Supabase and are limited per hour, so if one does not arrive, wait a few minutes before asking again.'))));
  }

  function showDenied(user) {
    app.replaceChildren(el('div', { class: 'login wrap' }, el('div', { class: 'card' },
      el('h1', {}, 'Not on the admin list'),
      el('p', {}, 'You are signed in as ' + (user && user.email) + ', but this account is not allowed to manage the site.'),
      el('div', { class: 'row', style: 'margin-top:14px' }, el('button', { class: 'btn', onclick: () => sb.auth.signOut() }, 'Sign out')))));
  }

  /* ---------- shell ---------- */
  const TABS = [['dashboard', 'Dashboard'], ['analytics', 'Analytics'], ['weekly', 'Weekly summary'], ['funnel', 'Visitor funnel'], ['search', 'Google search'], ['speed', 'Page speed'], ['leads', 'Leads'], ['bookings', 'Calls'], ['clients', 'Clients'], ['portals', 'Client portals'], ['money', 'Money'], ['posts', 'Blog'], ['cases', 'Case studies'], ['content', 'Site content'], ['pagetext', 'Page text'], ['abtest', 'Headline test'], ['gprofile', 'Google profile'], ['design', 'Site design'], ['pages', 'Page maker'], ['shop', 'Shop'], ['sheetprices', 'Sheet prices'], ['sheetfiles', 'Sheet files'], ['watch', 'Client site watch'], ['report', 'Client report'], ['refer', 'Refer and earn'], ['clicks', 'Click map'], ['igposts', 'Instagram posts'], ['three', '3D elements'], ['novalook', 'Nova look'], ['games', 'Game library'], ['quest', "Aiko's Quest"], ['gali', 'Gali Monsters'], ['gamescores', 'Leaderboards'], ['testimonials', 'Testimonials'], ['updates', 'Updates'], ['media', 'Media'], ['health', 'Site health'], ['activity', 'Activity'], ['trash', 'Trash'], ['members', 'Members'], ['account', 'Account']];
  const GROUPS = [['Overview', ['dashboard', 'weekly', 'analytics', 'funnel', 'clicks', 'search', 'speed']], ['Inbox', ['leads', 'bookings', 'clients', 'refer', 'watch', 'report', 'portals', 'money']], ['Website', ['design', 'pages', 'shop', 'sheetprices', 'sheetfiles', 'pagetext', 'abtest', 'posts', 'cases', 'igposts', 'content', 'gprofile', 'three', 'novalook', 'testimonials', 'updates', 'media']], ['Games', ['games', 'quest', 'gali', 'gamescores']], ['System', ['health', 'activity', 'trash', 'members', 'account']]];
  const ICONS = { sheetprices: '₹', sheetfiles: '▤', report: '▤', refer: '☺', clicks: '◍', igposts: '▣', pages: '▧', shop: '⛁', watch: '◉', speed: '⚡', abtest: '⇄', funnel: '▽', search: '⌕', money: '₹', pagetext: '¶', gprofile: '◎', health: '♥', dashboard: '▦', analytics: '◔', weekly: '▤', leads: '✉', bookings: '☎', clients: '☺', portals: '⌂', posts: '✎', cases: '❖', content: '⚙', design: '◐', three: '◈', novalook: '✿', games: '♞', gamescores: '♛', gameset: '⚒', quest: '❀', gali: '❂', testimonials: '❝', updates: '✦', media: '▣', activity: '↻', trash: '✕', members: '☻', account: '◉' };
  let badge;
  const allowed = (t) => { const a = state.access || {}; if (t === 'gamescores' || t === 'gameset' || t === 'quest' || t === 'gali') t = 'games'; if (t === 'funnel' || t === 'search' || t === 'speed') t = 'analytics'; if (t === 'abtest') t = 'content'; if (t === 'money') t = 'clients'; if (t === 'pagetext' || t === 'gprofile') t = 'content'; if (t === 'health' || t === 'pages' || t === 'shop' || t === 'watch') return a.role === 'owner'; if (t === 'account') return true; if (t === 'members') return a.role === 'owner'; if (t === 'novalook' || t === 'design') return a.role === 'owner' || (a.tabs || []).includes('content') || (a.tabs || []).includes('three'); return a.role === 'owner' || (a.tabs || []).includes(t); };
  const firstAllowed = () => (TABS.map((t) => t[0]).find((t) => allowed(t) && t !== 'account')) || 'account';
  function showApp() {
    if (!allowed(state.tab)) state.tab = firstAllowed();
    badge = el('span', { class: 'badge', hidden: true });
    const label = Object.fromEntries(TABS); let was = []; try { was = JSON.parse(localStorage.getItem('mk:admin:shut')) || []; } catch (e) { /* first visit */ } const shut = new Set(was);
    const side = el('aside', { class: 'side', id: 'side', 'aria-label': 'Admin sections' },
      el('a', { class: 'brand', href: './' }, 'marketerr', el('span', {}, '.'), el('small', {}, 'admin')),
      GROUPS.map(([g, keys]) => [g, keys.filter(allowed)]).filter(([, keys]) => keys.length).map(([g, keys]) => el('nav', { class: 'navgrp' + (shut.has(g) && !keys.includes(state.tab) ? ' shut' : ''), 'aria-label': g }, el('h3', {}, el('button', { type: 'button', class: 'navcap', 'aria-expanded': String(!shut.has(g)), onclick: (e) => { const n = e.currentTarget.closest('.navgrp'), now = n.classList.toggle('shut'); e.currentTarget.setAttribute('aria-expanded', String(!now)); now ? shut.add(g) : shut.delete(g); try { localStorage.setItem('mk:admin:shut', JSON.stringify([...shut])); } catch (x) { /* private window */ } } }, g)), keys.map((k) => el('button', { type: 'button', 'data-tab': k, onclick: () => { go(k); document.body.classList.remove('nav-open'); } }, el('i', { 'aria-hidden': 'true' }, ICONS[k] || '•'), el('span', {}, label[k]), k === 'leads' ? badge : null)))),
      el('div', { class: 'sidefoot' }, el('span', { class: 'who', title: state.user.email || state.user.phone }, ((state.access && state.access.name) || state.user.email || state.user.phone) + ((state.access && state.access.role === 'owner') ? ' · owner' : ' · member')), el('button', { class: 'btn ghost sm', onclick: () => sb.auth.signOut() }, 'Sign out')));
    const top = el('header', { class: 'top' },
      el('button', { class: 'btn ghost sm menu', type: 'button', 'aria-label': 'Open menu', onclick: () => document.body.classList.toggle('nav-open') }, '☰ Menu'),
      el('span', { class: 'crumb', id: 'crumb' }, ''),
      el('div', { class: 'row' }, el('button', { class: 'btn ghost sm topsearch', type: 'button', 'aria-label': 'Search everything (Ctrl or Cmd + K)', onclick: openSearch }, el('span', {}, 'Search everything'), el('kbd', {}, '⌘K')), el('button', { class: 'btn ghost sm', type: 'button', 'aria-label': 'Toggle light or dark mode', onclick: toggleTheme }, 'Theme'), el('a', { class: 'btn ghost sm', href: '/', target: '_blank', rel: 'noopener' }, 'View site')));
    app.replaceChildren(el('div', { class: 'shell' }, side, el('div', { class: 'shellmain' }, top, el('main', {}, el('p', { class: 'wrap tabhint', id: 'hint' }), el('div', { class: 'wrap', id: 'view' }))), el('div', { class: 'scrim', onclick: () => document.body.classList.remove('nav-open') })));
    go(state.tab); refreshBadge();
    clearInterval(showApp.t); showApp.t = setInterval(refreshBadge, 90000);
  }
  async function refreshBadge() {
    if (!allowed('leads')) return;
    const { count } = await sb.from('leads').select('id', { count: 'exact', head: true }).eq('status', 'new').is('deleted_at', null);
    document.title = (count ? '(' + count + ') ' : '') + 'Admin | marketerr';
    if (!badge) return; badge.textContent = count || 0; badge.hidden = !count;
  }
  const HINTS = { sheetfiles: 'Excel sheets and Apps Scripts to deliver.', sheetprices: 'Prices of your Google Sheets and automations.', report: 'A PDF for your client: up, speed and broken links.', refer: 'People send you clients with their own link.', clicks: 'Where visitors click on each page.', igposts: 'Blog post or project in, ready pictures out.', pages: 'Build new pages from ready blocks.', shop: 'Sell templates, sheets and other files.', watch: 'Know at once when a client\'s website is down.', speed: 'How fast pages feel for real visitors.', abtest: 'Try two headings and keep the better one.', funnel: 'How many visitors act, write to you and become clients.', search: 'What people search on Google before they see your site.', money: 'Invoices, repeat invoices and expenses in one place.', pagetext: 'Change the words on any page.', gprofile: 'Get your business on Google Maps.', health: 'Reminders, backups and broken links.', dashboard: 'Today at a glance: new enquiries, calls and what needs attention.', analytics: 'Visitor numbers for the website.', weekly: 'What happened in the last seven days.', leads: 'Every enquiry from the website forms. Open one to reply or change its status.', bookings: 'Calls that visitors have booked.', clients: 'People you work with and their details.', portals: 'Private progress pages you share with a client by secret link.', posts: 'Write and publish blog articles.', cases: 'Write and publish case studies.', content: 'Edit text and settings shown on the website.', design: 'Change the template, fonts and colours of the whole website, with a live preview.', three: 'Choose the 3D elements shown on pages.', novalook: 'Choose how Nova and Aiko look.', games: 'Turn games on or off and edit their names.', gali: 'Events, rates, gift codes and the app of Gali Monsters.', gamescores: 'Check and clean up game scores.', gameset: 'Speed and settings for the 3D games.', quest: 'Pity, bosses, resets, rewards and characters for Aiko\'s Quest.', testimonials: 'Ask clients for feedback and publish what they allow.', updates: 'Short news items shown on the site.', media: 'Images and files you have uploaded.', activity: 'A record of changes made here.', trash: 'Deleted items you can restore.', members: 'Who can sign in here and what they can do.', account: 'Your own sign-in details.' };
  /* the big parts of the admin are fetched when their tab opens, so the first screen is quick. The rest is fetched quietly afterwards */
  const PARTS = { look: 'site-look.js?v=b68400d2', design: 'admin-design.js?v=b7e320c0', build: 'admin-build.js?v=2ac15889', extra: 'admin-extra.js?v=4e8fe55a', growth: 'admin-growth.js?v=cfa62e02', games: 'admin-games.js?v=77e7d946', quest: 'admin-quest.js?v=4e28296a', gali: 'admin-gali.js?v=7fc46302', people: 'admin-characters.js?v=09438083' }, loadingPart = {};
  const NEEDS = { design: ['look', 'design'], pages: ['look', 'build'], shop: ['build'], watch: ['build'], sheetprices: ['extra'], sheetfiles: ['extra'], report: ['extra'], refer: ['extra'], clicks: ['extra'], igposts: ['extra'], games: ['games'], gamescores: ['games'], quest: ['people', 'quest'], gali: ['gali'], three: ['people'], novalook: ['people'], funnel: ['growth'], search: ['growth'], money: ['growth'], pagetext: ['growth'], gprofile: ['growth'], health: ['growth'], posts: ['growth'], cases: ['growth'], portals: ['growth'], testimonials: ['growth'], updates: ['growth'], gameset: ['games', 'people'] };
  const part = (k) => loadingPart[k] || (loadingPart[k] = new Promise((yes, no) => { const s = document.createElement('script'); s.src = PARTS[k]; s.onload = yes; s.onerror = () => { delete loadingPart[k]; s.remove(); no(new Error('This part did not load. Check the internet and open the tab again.')); }; document.head.appendChild(s); }));
  const quiet = () => { const list = Object.keys(PARTS).filter((k) => !loadingPart[k]); const one = () => { const k = list.shift(); if (!k) return; const l = document.createElement('link'); l.rel = 'prefetch'; l.as = 'script'; l.href = PARTS[k]; l.onload = l.onerror = one; document.head.appendChild(l); }; one(); };
  setTimeout(() => (window.requestIdleCallback || setTimeout)(quiet), 5000);
  function go(tab) {
    if (!allowed(tab)) tab = firstAllowed();
    state.tab = tab; const cr = document.getElementById('crumb'); if (cr) { const g = GROUPS.find((x) => x[1].includes(tab)); cr.textContent = (g ? g[0] + '  /  ' : '') + (Object.fromEntries(TABS)[tab] || ''); const n = document.querySelector('[data-tab="' + tab + '"]'); if (n) { const box = n.closest('.navgrp'); if (box) box.classList.remove('shut'); if (n.scrollIntoViewIfNeeded) n.scrollIntoViewIfNeeded(); } } const ht = document.getElementById('hint'); if (ht) { ht.textContent = HINTS[tab] || ''; ht.style.animation = 'none'; void ht.offsetWidth; ht.style.animation = ''; }
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-current', String(b.dataset.tab === tab)));
    const v = document.getElementById('view'), hit = TAB_CACHE[tab] && Date.now() - TAB_CACHE[tab].t < 600000;
    /* revisiting a tab shows the last view at once and refreshes it in the background */
    if (hit) v.replaceChildren(...TAB_CACHE[tab].nodes); else v.replaceChildren(el('p', { class: 'empty' }, 'Loading…'));
    const done = () => { if (state.tab === tab && !NO_CACHE.has(tab) && v.firstElementChild && !v.querySelector(':scope > p.empty:only-child')) TAB_CACHE[tab] = { t: Date.now(), nodes: [...v.childNodes] }; };
    const run = () => ({ dashboard, analytics: renderAnalytics, weekly: renderWeekly, leads: renderLeads, clients: renderClients, portals: () => crud(PORTALS), bookings: renderBookings, posts: () => crud(POSTS), cases: () => crud(CASES), content: renderContent, design: () => window.MKDesignAdmin.render({ sb, el, view: () => (state.tab === 'design' ? view() : null), header, toast, uploadImage }), pages: () => window.MKBuild.pages(bctx('pages')), shop: () => window.MKBuild.shop(bctx('shop')), watch: () => window.MKBuild.watch(bctx('watch')), sheetprices: () => window.MKExtra.prices(bctx('sheetprices')), sheetfiles: () => window.MKExtra.files(bctx('sheetfiles')), report: () => window.MKExtra.report(bctx('report')), refer: () => window.MKExtra.refer(bctx('refer')), clicks: () => window.MKExtra.clicks(bctx('clicks')), igposts: () => window.MKExtra.ig(bctx('igposts')), three: renderThree, novalook: renderNovaLook, games: () => gamesTab('games', 'games'), gamescores: () => gamesTab('gamescores', 'scores'), quest: () => window.MKQuestAdmin.render({ sb, el, view: () => (state.tab === 'quest' ? view() : null), header, toast, upload: uploadImage }), gali: () => window.MKGaliAdmin.render({ sb, el, view: () => (state.tab === 'gali' ? view() : null), header, toast }), testimonials: async () => { await crud(TESTI); view().prepend(feedbackCard()); }, updates: () => crud(UPD), media: renderMedia, speed: () => window.MKTools.speed(tctx('speed')), abtest: () => window.MKTools.abtest(tctx('abtest')), funnel: () => grow('funnel'), search: () => grow('search'), money: () => grow('money'), pagetext: () => grow('pagetext'), gprofile: () => grow('gprofile'), health: () => grow('health'), activity: renderActivity, trash: renderTrash, account: renderAccount, members: renderMembers }[tab])();
    const need = (NEEDS[tab] || []).filter((k) => !(loadingPart[k] && loadingPart[k].ok));
    const out = need.length ? Promise.all(need.map((k) => part(k).then(() => { loadingPart[k].ok = true; }))).then(() => (state.tab === tab ? run() : null), (e) => { if (state.tab === tab) v.replaceChildren(el('p', { class: 'empty' }, e.message)); throw e; }) : run();
    Promise.resolve(out).then(done, () => {});
    return out;
  }
  const gamesTab = (tab, part) => window.MKGamesAdmin.render({ sb, el, view: () => (state.tab === tab ? view() : null), header, toast, part });
  const bctx = (tab) => ({ sb, el, view: () => (state.tab === tab ? view() : null), header, toast, uploadImage });
  const tctx = (tab) => ({ sb, el, view: () => (!tab || state.tab === tab ? view() : null), header, toast });
  const grow = (tab) => window.MKGrowth[tab]({ sb, el, view: () => (state.tab === tab ? view() : null), header, toast });
  const TAB_CACHE = {}, NO_CACHE = new Set(['sheetprices', 'sheetfiles', 'report', 'refer', 'clicks', 'igposts', 'pages', 'shop', 'watch', 'funnel', 'search', 'money', 'pagetext', 'gprofile', 'health', 'games', 'gamescores', 'gameset', 'quest', 'gali', 'content', 'design', 'three', 'novalook', 'account', 'trash', 'weekly', 'members']);
  const view = () => document.getElementById('view');
  const header = (t, p, extra) => el('div', { class: 'head' }, el('div', {}, el('h1', {}, t), p ? el('p', {}, p) : null), extra || null);

  /* ---------- dashboard ---------- */
  async function dashboard() {
    const [{ data: s, error }, { data: recent }, { data: openLeads }, { data: invs }] = await Promise.all([
      sb.rpc('admin_stats'),
      sb.from('leads').select('*').is('deleted_at', null).order('created_at', { ascending: false }).limit(5),
      sb.from('leads').select('id,name,value,follow_up,status').is('deleted_at', null).in('status', OPEN).limit(500),
      sb.from('invoices').select('amount,currency,status').in('status', ['sent', 'overdue'])]);
    if (error) return view().replaceChildren(header('Dashboard'), el('p', { class: 'empty' }, 'Could not load stats: ' + error.message));
    const stat = (n, l) => el('div', { class: 'card stat' }, el('b', {}, n), el('span', {}, l));
    const max = Math.max(1, ...s.daily.map((d) => d.n));
    const bars = el('div', { class: 'bars', role: 'img', 'aria-label': 'Page views, last 14 days' }, s.daily.map((d) => el('div', { style: 'height:' + Math.max(2, Math.round((d.n / max) * 100)) + '%', 'data-t': d.d + ': ' + d.n })));
    const list = (rows) => rows.length ? el('ul', { class: 'list' }, rows.map((r) => el('li', {}, el('span', { title: r.k }, r.k), el('span', {}, r.n)))) : el('p', { class: 'empty' }, 'No data yet');
    view().replaceChildren(header('Dashboard', 'How the site and your enquiries are doing.', el('button', { class: 'btn ghost sm', onclick: dashboard }, 'Refresh')),
      el('div', { class: 'grid g5' }, stat(s.leads_new, 'New enquiries'), stat(s.leads_total, 'All enquiries'), stat(s.views_today, 'Views today'), stat(s.views_7, 'Views, 7 days'), stat(s.views_30, 'Views, 30 days')),
      el('div', { class: 'grid g4', style: 'margin-top:14px' }, stat(s.bookings_upcoming || 0, 'Upcoming calls'), stat(inr((openLeads || []).reduce((a, l) => a + Number(l.value || 0), 0)), 'Open pipeline'),
        stat((openLeads || []).filter((l) => l.follow_up && l.follow_up <= todayStr()).length, 'Follow-ups due'),
        stat((() => { const o = {}; (invs || []).forEach((i) => (o[i.currency] = (o[i.currency] || 0) + Number(i.amount))); return Object.entries(o).map(([c, n]) => money(n, c)).join(' + ') || '₹0'; })(), 'Invoices outstanding')),
      el('div', { class: 'grid g2', style: 'margin-top:14px' },
        el('div', { class: 'card' }, el('h2', {}, 'Page views, last 14 days'), el('p', { class: 'sub' }, 'Your own visits are not counted on this browser.'), bars),
        el('div', { class: 'card' }, el('h2', {}, 'Latest enquiries'), recent && recent.length ? el('ul', { class: 'list' }, recent.map((l) => el('li', {}, el('span', {}, l.name + ' · ' + (l.service || 'no service')), el('span', { class: 'st-' + l.status }, l.status)))) : el('p', { class: 'empty' }, 'None yet'),
          el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { class: 'btn sm', onclick: () => go('leads') }, 'Open leads'))),
        el('div', { class: 'card' }, el('h2', {}, 'Top pages (30 days)'), list(s.top_pages)),
        el('div', { class: 'card' }, el('h2', {}, 'Where visitors come from (30 days)'), list(s.top_refs)),
        el('div', { class: 'card' }, el('h2', {}, 'Devices (30 days)'), list(s.devices)),
        el('div', { class: 'card' }, el('h2', {}, 'Where enquiries come from (90 days)'), el('p', { class: 'sub' }, 'Source and how many became clients.'), list((s.lead_sources || []).map((r) => ({ k: r.k + (r.won ? ' \u00b7 ' + r.won + ' won' : ''), n: r.n })))),
        el('div', { class: 'card' }, el('h2', {}, 'Pages that bring enquiries (90 days)'), el('p', { class: 'sub' }, 'The first page a visitor landed on before enquiring.'), list(s.lead_pages || []))));
  }



  /* ---------- weekly summary ---------- */
  async function renderWeekly() {
    const since = new Date(Date.now() - 14 * 864e5).toISOString(), today = todayStr();
    const [{ data: s, error }, { data: ls }, { data: bk }, { data: invs }, { data: openL }] = await Promise.all([
      sb.rpc('admin_stats'),
      sb.from('leads').select('created_at,status,service,source,value,updated_at').is('deleted_at', null).gte('created_at', since).limit(2000),
      sb.from('bookings').select('name,slot,status').eq('status', 'confirmed').gte('slot', new Date().toISOString()).lte('slot', new Date(Date.now() + 7 * 864e5).toISOString()).order('slot').limit(20),
      sb.from('invoices').select('amount,currency,status').in('status', ['sent', 'overdue']),
      sb.from('leads').select('name,follow_up,value').is('deleted_at', null).in('status', OPEN).not('follow_up', 'is', null).lte('follow_up', today).limit(50)]);
    if (error) return view().replaceChildren(header('Weekly summary'), el('p', { class: 'empty' }, 'Could not load: ' + error.message));
    const daily = (s.daily || []).map((d) => Number(d.n) || 0), sum = (arr) => arr.reduce((x, y) => x + y, 0);
    const thisW = sum(daily.slice(-7)), prevW = sum(daily.slice(-14, -7));
    const cut = Date.now() - 7 * 864e5, mine = (ls || []).filter((l) => new Date(l.created_at).getTime() >= cut), before = (ls || []).length - mine.length;
    const won = (ls || []).filter((l) => l.status === 'won' && new Date(l.updated_at).getTime() >= cut);
    const delta = (a, b) => (b ? (a >= b ? '▲ ' : '▼ ') + Math.round(Math.abs(a - b) / b * 100) + '% vs last week' : a ? 'no data last week' : 'no data yet');
    const stat = (n, l, sub) => el('div', { class: 'card stat' }, el('b', {}, n), el('span', {}, l), sub ? el('span', { class: 'sub', style: 'display:block' }, sub) : null);
    const bySrc = {}; mine.forEach((l) => { const k = (l.service || 'Other').replace(/^Estimator: .*/, 'Estimator'); bySrc[k] = (bySrc[k] || 0) + 1; });
    const kinds = Object.entries(bySrc).sort((x, y) => y[1] - x[1]).slice(0, 6);
    const list = (rows) => rows && rows.length ? el('ul', { class: 'list' }, rows.map((r) => el('li', {}, el('span', { title: r.k }, r.k), el('span', {}, r.n)))) : el('p', { class: 'empty' }, 'Nothing yet.');
    const last7 = (s.daily || []).slice(-7), max = Math.max(1, ...last7.map((d) => Number(d.n) || 0));
    const bars = el('div', { class: 'bars', role: 'img', 'aria-label': 'Page views, last 7 days' }, last7.map((d) => el('div', { style: 'height:' + Math.max(2, Math.round((Number(d.n) || 0) / max * 100)) + '%', 'data-t': d.d + ': ' + d.n })));
    const out = {}; (invs || []).forEach((i) => (out[i.currency] = (out[i.currency] || 0) + Number(i.amount)));
    const owed = Object.entries(out).map(([c, n]) => money(n, c)).join(' + ');
    const due = (openL || []).length, wonVal = inr(won.reduce((x, l) => x + Number(l.value || 0), 0));
    const txt = ['marketerr weekly summary · ' + today, 'Visits (7 days): ' + thisW + ' (' + delta(thisW, prevW) + ')', 'New enquiries: ' + mine.length + ' (' + before + ' the week before)', 'Won this week: ' + won.length + (won.length ? ' · ' + wonVal : ''),
      'Follow-ups due: ' + due, 'Calls in the next 7 days: ' + (bk || []).length, 'Invoices outstanding: ' + (owed || 'none'), 'Top pages (30 days): ' + ((s.top_pages || []).slice(0, 3).map((r) => r.k + ' ' + r.n).join(', ') || 'no data')].join('\n');
    const cb = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy summary'); cb.onclick = () => copy(txt, cb);
    view().replaceChildren(header('Weekly summary', 'The last 7 days at a glance. Nothing is sent anywhere; copy it or email it to yourself.', el('div', { class: 'row' }, cb, el('a', { class: 'btn ghost sm', href: 'mailto:' + state.user.email + '?subject=' + encodeURIComponent('marketerr weekly summary ' + today) + '&body=' + encodeURIComponent(txt) }, 'Email it to me'), el('button', { class: 'btn ghost sm', onclick: renderWeekly }, 'Refresh'))),
      el('div', { class: 'grid g4' }, stat(thisW, 'Page views, 7 days', delta(thisW, prevW)), stat(mine.length, 'New enquiries', before + ' the week before'), stat(won.length, 'Won this week', won.length ? wonVal : ''), stat(due, 'Follow-ups due', due ? 'Open Leads to work through them' : 'All clear')),
      el('div', { class: 'grid g2', style: 'margin-top:14px' },
        el('div', { class: 'card' }, el('h2', {}, 'Page views by day'), bars),
        el('div', { class: 'card' }, el('h2', {}, 'Calls in the next 7 days'), (bk || []).length ? el('ul', { class: 'list' }, bk.map((b) => el('li', {}, el('span', {}, b.name), el('span', {}, new Date(b.slot).toLocaleString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }))))) : el('p', { class: 'empty' }, 'No calls booked.')),
        el('div', { class: 'card' }, el('h2', {}, 'What enquiries were about'), list(kinds.map(([k, n]) => ({ k, n })))),
        el('div', { class: 'card' }, el('h2', {}, 'Invoices outstanding'), el('p', { class: owed ? '' : 'empty' }, owed || 'Nothing outstanding.')),
        el('div', { class: 'card' }, el('h2', {}, 'Top pages (30 days)'), list(s.top_pages)),
        el('div', { class: 'card' }, el('h2', {}, 'Where visitors come from (30 days)'), list(s.top_refs))));
  }

  /* ---------- ask a client for feedback (testimonials tab) ---------- */
  function feedbackCard() {
    const link = new URL('share-feedback.html', location.href.replace(/admin(\.html)?(\?.*)?(#.*)?$/, '')).href;
    const msg = 'Hi! Thank you for working with me. If you have a minute, I would really value a few honest words about how it went. You choose whether it is shown on my website: ' + link;
    const cb = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy message'); cb.onclick = () => copy(msg, cb);
    return el('div', { class: 'card', style: 'margin-bottom:14px' }, el('h2', {}, 'Ask a real client for feedback'), el('p', { class: 'sub' }, 'Send this link to a client you have actually worked with. They write their feedback and tick a permission box. It arrives in Leads as "Testimonial submission"; open it and press "Save as testimonial draft". Nothing is published until you switch the testimonial to Published.'),
      el('p', { style: 'word-break:break-all;font-size:13px' }, link), el('div', { class: 'row', style: 'margin-top:10px;flex-wrap:wrap;gap:8px' }, cb, el('a', { class: 'btn ghost sm', href: 'https://wa.me/?text=' + encodeURIComponent(msg), target: '_blank', rel: 'noopener' }, 'Send on WhatsApp'), el('a', { class: 'btn ghost sm', href: 'mailto:?subject=' + encodeURIComponent('A few words about working together?') + '&body=' + encodeURIComponent(msg) }, 'Write an email'), el('a', { class: 'btn ghost sm', href: link, target: '_blank', rel: 'noopener' }, 'Open the form')));
  }

  /* ---------- analytics (Google Analytics 4 + own page counter) ---------- */
  const GA_DEFAULT = { enabled: true, ga_id: 'G-RTMJSHCSL8', property: 'a420688555p569949454', report_url: '' };
  async function renderAnalytics() {
    const [{ data: row }, { data: st }] = await Promise.all([sb.from('site_settings').select('value').eq('key', 'analytics').maybeSingle(), sb.rpc('admin_stats')]);
    const v = Object.assign({}, GA_DEFAULT, (row && row.value) || {}), m = msgBox();
    const en = el('input', { type: 'checkbox' }); en.checked = !!v.enabled;
    const id = el('input', { type: 'text', value: v.ga_id, placeholder: 'G-XXXXXXXXXX', maxlength: 20, autocomplete: 'off' });
    const prop = el('input', { type: 'text', value: v.property, placeholder: 'a420688555p569949454', maxlength: 40, autocomplete: 'off' });
    const rep = el('input', { type: 'url', value: v.report_url || '', placeholder: 'https://lookerstudio.google.com/embed/reporting/…' });
    const form = el('form', { class: 'card', onsubmit: async (e) => {
      e.preventDefault();
      const gid = id.value.trim().toUpperCase(), pr = prop.value.trim(), url = rep.value.trim();
      if (!/^G-[A-Z0-9]{6,14}$/.test(gid)) return m.set('The Measurement ID looks like G-AB12CD34EF.', 'err');
      if (pr && !/^a\d+p\d+$/.test(pr)) return m.set('The property code looks like a420688555p569949454 (copy it from the Analytics address bar).', 'err');
      if (url && !/^https:\/\/lookerstudio\.google\.com\//.test(url)) return m.set('Only a lookerstudio.google.com embed link is accepted.', 'err');
      const { error } = await sb.from('site_settings').upsert({ key: 'analytics', value: { enabled: en.checked, ga_id: gid, property: pr, report_url: url } }, { onConflict: 'key' });
      m.set(error ? error.message : 'Saved. Visitors pick up the change within a few minutes.', error ? 'err' : 'ok'); if (!error) setTimeout(renderAnalytics, 600);
    } }, el('h2', {}, 'Google Analytics'), el('p', { class: 'sub' }, 'Tracking only runs for visitors who press Accept on the cookie banner.'),
      el('label', { class: 'check' }, en, ' Track visitors who accept'), el('label', {}, 'GA4 Measurement ID'), id,
      el('label', {}, 'Property code (for the shortcut buttons)'), prop, el('label', {}, 'Looker Studio embed link (optional)'), rep, el('div', { class: 'row', style: 'margin-top:14px' }, el('button', { class: 'btn', type: 'submit' }, 'Save')), m);
    const base = 'https://analytics.google.com/analytics/web/#/' + (v.property || '');
    const link = (t, path) => el('a', { class: 'btn ghost sm', href: base + path, target: '_blank', rel: 'noopener' }, t);
    const links = el('div', { class: 'card' }, el('h2', {}, 'Open in Google Analytics'), el('p', { class: 'sub' }, 'Opens your Marketerr property in a new tab. You need to be signed in to the right Google account.'),
      v.property ? el('div', { class: 'row', style: 'flex-wrap:wrap;gap:8px' }, link('Realtime', '/realtime/overview'), link('Reports home', '/reports/intelligenthome'), link('Acquisition', '/reports/explorer?params=_u..nav%3Dmaui&r=lifecycle-acquisition-overview'), link('Events', '/admin/events'), link('Key events', '/admin/conversions')) : el('p', { class: 'empty' }, 'Add the property code to get shortcut buttons.'),
      el('p', { class: 'sub', style: 'margin-top:12px' }, 'Reports fill in 24–48 hours after the first visit. Realtime is instant. Tracked actions: generate_lead (enquiry sent), book_click, nova_book_click, cta_start_project.'));
    const list = (rows) => rows && rows.length ? el('ul', { class: 'list' }, rows.map((r) => el('li', {}, el('span', {}, r.path || r.name || r.k || '-'), el('b', {}, String(r.n || r.views || r.count || 0))))) : el('p', { class: 'empty' }, 'No data yet.');
    const own = el('div', { class: 'card' }, el('h2', {}, 'Your own counter (no cookies)'), el('p', { class: 'sub' }, 'Counts every visit, including people who decline the banner. Views today: ' + ((st && st.views_today) || 0) + ' · last 7 days: ' + ((st && st.views_7) || 0)), el('h3', {}, 'Top pages, 30 days'), list(st && st.top_pages));
    const embed = v.report_url && /^https:\/\/lookerstudio\.google\.com\//.test(v.report_url) ? el('div', { class: 'card', style: 'margin-top:14px' }, el('h2', {}, 'Your report'), el('iframe', { src: v.report_url, title: 'Looker Studio report', style: 'width:100%;height:640px;border:0;border-radius:12px', loading: 'lazy', referrerpolicy: 'no-referrer', sandbox: 'allow-scripts allow-same-origin allow-popups' })) : null;
    view().replaceChildren(header('Analytics', 'Google Analytics 4 plus your own cookie-free counter.'), el('div', { class: 'grid g2' }, form, links), el('div', { style: 'margin-top:14px' }, own), ...(embed ? [embed] : []));
  }

  /* ---------- leads (board + list) ---------- */
  const STATUSES = ['new', 'contacted', 'proposal', 'won', 'lost', 'spam'];
  const BOARD = ['new', 'contacted', 'proposal', 'won', 'lost'];
  const OPEN = ['new', 'contacted', 'proposal'];
  const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
  const todayStr = () => new Date().toISOString().slice(0, 10);
  const money = (n, c) => ({ INR: '₹', EUR: '€', USD: '$', GBP: '£', AED: 'AED ' }[c] || '') + Number(n || 0).toLocaleString('en-IN');
  let templates = null;
  async function getTemplates() {
    if (templates) return templates;
    const { data } = await sb.from('site_settings').select('value').eq('key', 'templates').maybeSingle();
    templates = Array.isArray(data && data.value) ? data.value : []; return templates;
  }
  async function renderLeads() {
    const { data, error } = await sb.from('leads').select('*').is('deleted_at', null).order('created_at', { ascending: false }).limit(500);
    if (error) return view().replaceChildren(header('Leads'), el('p', { class: 'empty' }, 'Could not load: ' + error.message));
    state.leads = data; state.sel = new Set(); drawLeads();
  }
  function visibleLeads() {
    const q = state.q.toLowerCase();
    return state.leads.filter((l) => (state.view === 'board' ? l.status !== 'spam' : state.filter === 'all' || l.status === state.filter) && (!q || [l.name, l.email, l.message, l.service, l.source].join(' ').toLowerCase().includes(q)));
  }
  function drawLeads() {
    const rows = visibleLeads(); if (state.hotFirst) rows.sort((a, b) => window.MKTools.score(b).p - window.MKTools.score(a).p);
    const viewBtn = (k, l) => el('button', { class: 'chip', type: 'button', 'aria-pressed': String(state.view === k), onclick: () => { state.view = k; try { localStorage.setItem('mk:leadview', k); } catch (_) {} drawLeads(); } }, l);
    const searchBox = el('input', { type: 'text', id: 'lsearch', placeholder: 'Search name, email, message', value: state.q, style: 'max-width:260px', oninput: (e) => { state.q = e.target.value; clearTimeout(searchBox.t); searchBox.t = setTimeout(() => { drawLeads(); const n = document.getElementById('lsearch'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 250); } });
    const open = state.leads.filter((l) => OPEN.includes(l.status));
    const due = open.filter((l) => l.follow_up && l.follow_up <= todayStr()).length;
    view().replaceChildren(
      header('Leads', open.length + ' open · ' + inr(open.reduce((s, l) => s + Number(l.value || 0), 0)) + ' in pipeline' + (due ? ' · ' + due + ' follow-up' + (due > 1 ? 's' : '') + ' due' : ''),
        el('div', { class: 'row' }, el('div', { class: 'chips', style: 'margin:0' }, viewBtn('board', 'Board'), viewBtn('list', 'List')), searchBox,
          el('button', { class: 'btn ghost sm', onclick: renderLeads }, 'Refresh'), el('button', { class: 'btn ghost sm', onclick: () => exportLeads(rows) }, 'Export CSV'), el('button', { class: 'btn ghost sm', onclick: () => window.MKTools.importLeads(tctx(), state.leads, renderLeads) }, 'Import'), el('button', { class: 'chip', type: 'button', 'aria-pressed': String(!!state.hotFirst), onclick: () => { state.hotFirst = !state.hotFirst; drawLeads(); } }, 'Hot first'))),
      state.view === 'board' ? drawBoard(rows) : drawList(rows));
    refreshBadge();
  }
  async function setStatus(l, status) {
    if (l.status === status) return;
    const { error } = await sb.from('leads').update({ status }).eq('id', l.id);
    if (error) return alert(error.message);
    l.status = status; drawLeads();
  }
  function drawBoard(rows) {
    const cols = BOARD.map((s) => {
      const items = rows.filter((l) => l.status === s);
      const total = items.reduce((a, l) => a + Number(l.value || 0), 0);
      const col = el('div', { class: 'kcol', 'data-s': s },
        el('div', { class: 'khead' }, el('b', { class: 'st-' + s }, s), el('span', {}, items.length + (total ? ' · ' + inr(total) : ''))),
        items.length ? items.map(kcard) : el('p', { class: 'empty small' }, 'Drop here'));
      col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('over'); });
      col.addEventListener('dragleave', () => col.classList.remove('over'));
      col.addEventListener('drop', (e) => { e.preventDefault(); col.classList.remove('over'); const l = state.leads.find((x) => x.id === e.dataTransfer.getData('text/plain')); if (l) setStatus(l, s); });
      return col;
    });
    return el('div', { class: 'board' }, cols);
  }
  function kcard(l) {
    const overdue = l.follow_up && l.follow_up < todayStr() && OPEN.includes(l.status);
    const c = el('article', { class: 'kcard' + (l.status === 'new' ? ' new' : ''), draggable: 'true', tabindex: '0', role: 'button', 'aria-label': 'Open lead ' + l.name },
      el('b', {}, l.name), el('small', {}, l.service || 'No service chosen'),
      el('div', { class: 'kmeta' }, OPEN.includes(l.status) ? window.MKTools.heat(el, l) : null, l.value > 0 ? el('span', { class: 'tag' }, inr(l.value)) : null, l.follow_up ? el('span', { class: 'tag' + (overdue ? ' bad' : '') }, (overdue ? 'Overdue ' : 'Follow up ') + l.follow_up) : null, el('span', { class: 'ago' }, ago(l.created_at))),
      (() => { const sel = el('select', { class: 'kmove', 'aria-label': 'Move ' + l.name + ' to another column' }, el('option', { value: '' }, 'Move to…'), BOARD.filter((x) => x !== l.status).map((x) => el('option', { value: x }, x))); sel.addEventListener('click', (e) => e.stopPropagation()); sel.addEventListener('keydown', (e) => e.stopPropagation()); sel.addEventListener('change', () => { if (sel.value) setStatus(l, sel.value); }); return sel; })());
    c.addEventListener('dragstart', (e) => { e.dataTransfer.setData('text/plain', l.id); e.dataTransfer.effectAllowed = 'move'; });
    c.addEventListener('click', () => openLead(l));
    c.addEventListener('keydown', (e) => { if (e.key === 'Enter') openLead(l); });
    return c;
  }
  function ago(d) { const m = Math.round((Date.now() - new Date(d)) / 60000); if (m < 60) return Math.max(m, 1) + 'm'; if (m < 1440) return Math.round(m / 60) + 'h'; return Math.round(m / 1440) + 'd'; }
  function drawList(rows) {
    const counts = { all: state.leads.length }; STATUSES.forEach((s) => (counts[s] = state.leads.filter((l) => l.status === s).length));
    const chips = el('div', { class: 'chips' }, ['all', ...STATUSES].map((s) => el('button', { class: 'chip', type: 'button', 'aria-pressed': String(state.filter === s), onclick: () => { state.filter = s; drawLeads(); } }, s + ' (' + counts[s] + ')')));
    const bulkSel = el('select', { 'aria-label': 'Bulk status' }, STATUSES.map((s) => el('option', { value: s }, 'Mark ' + s)));
    const bulk = el('div', { class: 'bulk', hidden: !state.sel.size }, el('b', {}, state.sel.size + ' selected'), bulkSel,
      el('button', { class: 'btn sm', onclick: async () => { const ids = [...state.sel]; const { error } = await sb.from('leads').update({ status: bulkSel.value }).in('id', ids); if (error) return alert(error.message); renderLeads(); } }, 'Apply'),
      el('button', { class: 'btn danger sm', onclick: async () => { const ids = [...state.sel]; const { error } = await sb.from('leads').update({ deleted_at: nowIso() }).in('id', ids); if (error) return alert(error.message); renderLeads(); toast(ids.length + ' moved to Trash', async () => { await sb.from('leads').update({ deleted_at: null }).in('id', ids); renderLeads(); }); } }, 'Move to Trash'));
    const list = rows.length ? rows.map((l) => {
      const cb = el('input', { type: 'checkbox', 'aria-label': 'Select ' + l.name, checked: state.sel.has(l.id), onchange: (e) => { e.target.checked ? state.sel.add(l.id) : state.sel.delete(l.id); bulk.hidden = !state.sel.size; bulk.firstChild.textContent = state.sel.size + ' selected'; } });
      return el('article', { class: 'lead' + (l.status === 'new' ? ' new' : ''), style: 'cursor:pointer' },
        el('div', { class: 'lead-top' }, el('label', { class: 'check', onclick: (e) => e.stopPropagation() }, cb), el('div', { style: 'flex:1', onclick: () => openLead(l) }, el('h3', {}, l.name), el('div', { class: 'meta' }, l.email + ' · ' + fmt(l.created_at) + (l.source ? ' · ' + l.source : ''))), el('span', { class: 'st-' + l.status }, l.status)),
        el('div', { style: 'margin:8px 0 0 30px', onclick: () => openLead(l) }, OPEN.includes(l.status) ? window.MKTools.heat(el, l) : null, ' ', [l.service, l.timing, l.budget && 'Budget: ' + l.budget, l.value > 0 && inr(l.value)].filter(Boolean).map((t) => el('span', { class: 'tag' }, t)), el('div', { class: 'msgtext' }, l.message)));
    }) : el('p', { class: 'empty' }, state.leads.length ? 'No enquiries match.' : 'No enquiries yet. They appear here the moment someone submits the form.');
    return el('div', {}, chips, bulk, list);
  }
  function exportLeads(rows) {
    const cols = ['created_at', 'name', 'email', 'service', 'timing', 'budget', 'status', 'value', 'follow_up', 'source', 'message', 'notes'];
    const q = (v) => { v = v == null ? '' : String(v); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
    const csv = [cols.join(',')].concat(rows.map((r) => cols.map((c) => q(r[c])).join(','))).join('\r\n');
    const a = el('a', { href: URL.createObjectURL(new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' })), download: 'marketerr-leads-' + todayStr() + '.csv' });
    document.body.append(a); a.click(); a.remove();
  }
  function fill(t, l) { return String(t || '').replace(/\{name\}/g, (l.name || '').split(' ')[0] || 'there').replace(/\{service\}/g, l.service || 'your project'); }
  async function openLead(l) {
    const m = msgBox();
    const dlg = el('dialog', { class: 'modal' });
    const status = el('select', { 'aria-label': 'Status' }, STATUSES.map((s) => el('option', { value: s }, s))); status.value = l.status;
    const value = el('input', { type: 'number', min: 0, step: 100, placeholder: '0', value: l.value || '' });
    const fu = el('input', { type: 'date', value: l.follow_up || '' });
    const notes = el('textarea', { maxlength: 4000, placeholder: 'Private notes (only you see these)' }); notes.value = l.notes || '';
    const tsel = el('select', { 'aria-label': 'Reply template' }, el('option', { value: '' }, 'Reply with template…'));
    getTemplates().then((t) => t.forEach((x, i) => tsel.append(el('option', { value: i }, x.name))));
    const reply = el('div', { class: 'reply', hidden: true });
    tsel.addEventListener('change', async () => {
      const t = (await getTemplates())[tsel.value]; if (!t) return;
      const subj = el('input', { type: 'text', value: fill(t.subject, l), 'aria-label': 'Subject', maxlength: 200 });
      const body = el('textarea', { 'aria-label': 'Message', rows: 8, maxlength: 4000 }); body.value = fill(t.body, l);
      const qs = () => 'to=' + encodeURIComponent(l.email) + '&su=' + encodeURIComponent(subj.value) + '&body=' + encodeURIComponent(body.value);
      const done = () => { if (l.status === 'new') { status.value = 'contacted'; m.set('Marked as contacted. Press Save to keep it.', 'ok'); } };
      const cp = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy message'); cp.onclick = () => copy(body.value, cp);
      reply.hidden = false;
      reply.replaceChildren(el('label', {}, 'Reply to ' + l.email), subj, body, el('div', { class: 'row' },
        el('a', { class: 'btn sm', target: '_blank', rel: 'noopener', href: 'https://mail.google.com/mail/?view=cm&fs=1&' + qs(), onclick: done }, 'Open in Gmail'),
        el('a', { class: 'btn ghost sm', href: 'mailto:' + l.email + '?subject=' + encodeURIComponent(subj.value) + '&body=' + encodeURIComponent(body.value), onclick: done }, 'Open in mail app'), cp));
      reply.querySelectorAll('a').forEach((a) => a.addEventListener('mouseenter', () => { if (a.href.startsWith('https://mail.google')) a.href = 'https://mail.google.com/mail/?view=cm&fs=1&' + qs(); else a.href = 'mailto:' + l.email + '?subject=' + encodeURIComponent(subj.value) + '&body=' + encodeURIComponent(body.value); }));
      tsel.value = '';
    });
    const aiReply = (x) => {
      const body = el('textarea', { 'aria-label': 'Message', rows: 9, maxlength: 4000 }), cp = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy message'), ph = window.MKTools.phone(l), subj = 'Your enquiry: ' + (l.service || 'marketerr'); body.value = x; cp.onclick = () => copy(body.value, cp); reply.hidden = false;
      const go = (h) => () => { window.open(h(), '_blank', 'noopener'); if (l.status === 'new') { status.value = 'contacted'; m.set('Marked as contacted. Press Save to keep it.', 'ok'); } };
      reply.replaceChildren(el('label', {}, 'Reply to ' + l.email), body, el('div', { class: 'row' }, /@/.test(l.email) ? el('button', { class: 'btn sm', type: 'button', onclick: go(() => 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(l.email) + '&su=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body.value)) }, 'Open in Gmail') : null, ph ? el('button', { class: 'btn sm', type: 'button', onclick: go(() => 'https://wa.me/' + ph + '?text=' + encodeURIComponent(body.value)) }, 'Open in WhatsApp') : null, cp)); reply.scrollIntoView({ block: 'nearest' });
    };
    const save = el('button', { class: 'btn', type: 'submit' }, 'Save');
    const form = el('form', { onsubmit: async (e) => {
      e.preventDefault(); save.disabled = true;
      const patch = { status: status.value, value: Number(value.value) || 0, follow_up: fu.value || null, notes: notes.value };
      const { error } = await sb.from('leads').update(patch).eq('id', l.id);
      save.disabled = false; if (error) return m.set(error.message, 'err');
      Object.assign(l, patch); dlg.close(); drawLeads();
    } },
      el('div', { class: 'lead-top' }, el('div', {}, el('h2', {}, l.name), el('div', { class: 'meta' }, l.email + ' · ' + fmt(l.created_at) + (l.source ? ' · from ' + l.source : ''))), el('button', { class: 'btn ghost sm', type: 'button', onclick: () => dlg.close() }, 'Close')),
      el('div', { style: 'margin:10px 0' }, [l.service, l.timing, l.budget && 'Budget: ' + l.budget].filter(Boolean).map((t) => el('span', { class: 'tag' }, t))),
      window.MKTools.why(el, l), el('div', { class: 'msgtext' }, l.message),
      el('div', { class: 'cols', style: 'margin-top:14px' }, el('div', {}, el('label', {}, 'Status'), status), el('div', {}, el('label', {}, 'Deal value (₹)'), value), el('div', {}, el('label', {}, 'Follow up on'), fu)),
      el('label', {}, 'Notes'), notes,
      el('div', { class: 'row', style: 'margin-top:14px' }, save, tsel, el('button', { class: 'btn ghost sm', type: 'button', onclick: () => window.MKTools.write(tctx(), { job: 'reply', title: 'Reply to ' + l.name, useLabel: 'Use as my reply', text: () => 'Name: ' + l.name + '\nService: ' + (l.service || '') + '\nTiming: ' + (l.timing || '') + '\nBudget: ' + (l.budget || '') + '\nMessage:\n' + l.message, use: (x) => aiReply(x) }) }, '✦ AI reply'),
        window.MKTools.phone(l) ? el('a', { class: 'btn ghost sm', target: '_blank', rel: 'noopener', href: 'https://wa.me/' + window.MKTools.phone(l) }, 'WhatsApp') : null, el('button', { class: 'btn ghost sm', type: 'button', onclick: () => quoteDialog(l) }, 'Make quote (PDF)'),
        el('a', { class: 'btn ghost sm', href: 'mailto:' + l.email }, 'Email'),
        (() => { const b = el('button', { class: 'btn ghost sm', type: 'button' }, 'Copy email'); b.onclick = () => copy(l.email, b); return b; })(),
        l.service === 'Testimonial submission' ? el('button', { class: 'btn sm', type: 'button', onclick: async () => {
          const mm = String(l.message || ''), ok = /permission[^\n]*:\s*YES/i.test(mm), rl = ((mm.match(/Role and company:\s*([^\n]*)/) || [])[1] || '').trim(), q = mm.split(/\n\s*\n/).slice(1).join('\n\n').trim();
          if (!q) return m.set('Could not find the feedback text in this message.', 'err');
          if (!ok && !confirm('This person did NOT give permission to publish. Save a private draft anyway? (It stays unpublished.)')) return;
          const bits = rl.split(','), { error } = await sb.from('testimonials').insert({ name: l.name.slice(0, 120), role: (bits.shift() || '').trim().slice(0, 160) || null, company: bits.join(',').trim().slice(0, 160) || null, quote: q.slice(0, 1200), published: false });
          if (error) return m.set(error.message, 'err'); m.set('Saved as an unpublished draft in Testimonials. Review it there, then publish.', 'ok');
        } }, 'Save as testimonial draft') : null,
        l.client_id ? el('button', { class: 'btn ghost sm', type: 'button', onclick: () => { dlg.close(); go('clients'); } }, 'View client')

          : el('button', { class: 'btn ghost sm', type: 'button', onclick: async () => {
            if (!confirm('Create a client from this lead and mark it won?')) return;
            const { data: c, error } = await sb.from('clients').insert({ name: l.name, email: l.email, project: l.service || null, lead_id: l.id, notes: l.message.slice(0, 1000) }).select().single();
            if (error) return m.set(error.message, 'err');
            const { error: e2 } = await sb.from('leads').update({ status: 'won', client_id: c.id }).eq('id', l.id);
            if (e2) return m.set(e2.message, 'err'); dlg.close(); go('clients');
          } }, 'Convert to client'),
        el('button', { class: 'btn danger sm', type: 'button', onclick: async () => {
          const { error } = await sb.from('leads').update({ deleted_at: nowIso() }).eq('id', l.id); if (error) return m.set(error.message, 'err');
          state.leads = state.leads.filter((x) => x.id !== l.id); dlg.close(); drawLeads();
          toast('Enquiry moved to Trash', async () => { await sb.from('leads').update({ deleted_at: null }).eq('id', l.id); renderLeads(); });
        } }, 'Move to Trash')), m);
    form.append(reply);
    dlg.append(form); dlg.addEventListener('close', () => dlg.remove()); document.body.append(dlg); dlg.showModal();
  }

  /* ---------- clients + invoices ---------- */
  async function renderClients() {
    const [{ data: cl, error }, { data: inv }] = await Promise.all([sb.from('clients').select('*').is('deleted_at', null).order('created_at', { ascending: false }), sb.from('invoices').select('*').order('created_at', { ascending: false })]);
    if (error) return view().replaceChildren(header('Clients'), el('p', { class: 'empty' }, error.message));
    const invs = inv || [];
    const sum = (f) => { const o = {}; invs.filter(f).forEach((i) => (o[i.currency] = (o[i.currency] || 0) + Number(i.amount))); const t = Object.entries(o).map(([c, n]) => money(n, c)).join(' + '); return t || '₹0'; };
    const monthStart = new Date().toISOString().slice(0, 7);
    const stat = (n, l) => el('div', { class: 'card stat' }, el('b', {}, n), el('span', {}, l));
    const list = el('div', {});
    const addBtn = el('button', { class: 'btn', onclick: () => list.prepend(clientCard({ status: 'active', __new: true }, [])) }, 'Add client');
    cl.forEach((c) => list.append(clientCard(c, invs.filter((i) => i.client_id === c.id))));
    view().replaceChildren(header('Clients', 'People you are working with, their projects and invoices.', addBtn),
      el('div', { class: 'grid g4', style: 'margin-bottom:14px' }, stat(cl.filter((c) => c.status === 'active').length, 'Active clients'), stat(sum((i) => i.status === 'paid' && (i.paid_on || '').startsWith(monthStart)), 'Paid this month'), stat(sum((i) => i.status === 'sent' || i.status === 'overdue'), 'Outstanding'), stat(sum((i) => i.status === 'paid'), 'Paid, all time')),
      cl.length ? list : el('div', {}, el('p', { class: 'empty' }, 'No clients yet. Convert a won lead, or click Add client.'), list));
  }
  function clientCard(c, invs) {
    const defs = [{ n: 'name', l: 'Name', max: 120 }, { n: 'email', t: 'text', l: 'Email', max: 200 }, { n: 'phone', l: 'Phone', max: 40 }, { n: 'company', l: 'Company', max: 160 }, { n: 'project', l: 'Project', max: 300 }, { n: 'status', t: 'select', l: 'Status', opts: ['active', 'paused', 'done'] }, { n: 'notes', t: 'area', l: 'Notes (private)', max: 4000 }];
    const fs = defs.map((f) => ({ f, c: field(f, c[f.n]) })); const m = msgBox();
    const wrap = el('form', { class: 'item' });
    const save = el('button', { class: 'btn', type: 'submit' }, 'Save');
    wrap.addEventListener('submit', async (e) => {
      e.preventDefault(); save.disabled = true;
      try {
        const rec = {}; fs.forEach(({ f, c: x }) => (rec[f.n] = x.get())); if (!rec.name) throw new Error('Please enter a name');
        ['email', 'phone', 'company', 'project', 'notes'].forEach((k) => { if (rec[k] === '') rec[k] = null; });
        const r = c.__new ? await sb.from('clients').insert(rec).select().single() : await sb.from('clients').update(rec).eq('id', c.id).select().single();
        if (r.error) throw r.error; wrap.replaceWith(clientCard(r.data, invs));
      } catch (er) { m.set(er.message, 'err'); save.disabled = false; }
    });
    const del = el('button', { class: 'btn danger', type: 'button', onclick: async () => {
      if (c.__new) return wrap.remove();
      const { error } = await sb.from('clients').update({ deleted_at: nowIso() }).eq('id', c.id); if (error) return m.set(error.message, 'err');
      wrap.remove(); toast('Client moved to Trash', async () => { await sb.from('clients').update({ deleted_at: null }).eq('id', c.id); renderClients(); });
    } }, c.__new ? 'Discard' : 'Move to Trash');
    wrap.append(el('div', { class: 'cols' }, fs.map(({ c: x }) => x.wrap)), el('div', { class: 'row', style: 'margin-top:14px' }, save, del), m);
    if (!c.__new) wrap.append(invoiceBlock(c, invs));
    return wrap;
  }
  function invoiceBlock(c, invs) {
    const box = el('div', { class: 'inv' }, el('h3', {}, 'Invoices'));
    const body = el('div', {}); box.append(body);
    const m = msgBox();
    function draw() {
      body.replaceChildren(...(invs.length ? invs.map((i) => {
        const st = el('select', { 'aria-label': 'Invoice status', onchange: async (e) => {
          const patch = { status: e.target.value, paid_on: e.target.value === 'paid' ? todayStr() : null };
          const { error } = await sb.from('invoices').update(patch).eq('id', i.id); if (error) return m.set(error.message, 'err'); Object.assign(i, patch); draw();
        } }, ['draft', 'sent', 'paid', 'overdue'].map((s) => el('option', { value: s }, s))); st.value = i.status;
        return el('div', { class: 'invrow' }, el('b', {}, i.title), el('span', {}, money(i.amount, i.currency)), el('span', { class: 'meta' }, i.due_on ? 'due ' + i.due_on : ''), st,
          el('button', { class: 'btn ghost sm', type: 'button', onclick: () => printDoc('Invoice', { client: c, title: i.title, amount: i.amount, currency: i.currency, due: i.due_on, status: i.status, id: i.id }) }, 'PDF'),
          el('button', { class: 'btn danger sm', type: 'button', onclick: async () => { if (!confirm('Delete invoice "' + i.title + '"?')) return; const keep = { ...i }; const { error } = await sb.from('invoices').delete().eq('id', i.id); if (!error) toast('Invoice deleted', async () => { await sb.from('invoices').insert(keep); go('clients'); }); if (error) return m.set(error.message, 'err'); invs.splice(invs.indexOf(i), 1); draw(); } }, 'Delete'));
      }) : [el('p', { class: 'empty small' }, 'No invoices yet.')]));
    }
    draw();
    const title = el('input', { type: 'text', placeholder: 'Invoice title, e.g. Website phase 1', maxlength: 200 });
    const amt = el('input', { type: 'number', min: 0, step: 1, placeholder: 'Amount' });
    const cur = el('select', { 'aria-label': 'Currency' }, ['INR', 'EUR', 'USD', 'GBP', 'AED'].map((x) => el('option', { value: x }, x)));
    const due = el('input', { type: 'date', 'aria-label': 'Due date' });
    box.append(el('form', { class: 'row', style: 'margin-top:10px', onsubmit: async (e) => {
      e.preventDefault(); if (!title.value.trim()) return m.set('Add a title', 'err');
      const { data, error } = await sb.from('invoices').insert({ client_id: c.id, title: title.value.trim(), amount: Number(amt.value) || 0, currency: cur.value, due_on: due.value || null }).select().single();
      if (error) return m.set(error.message, 'err'); invs.unshift(data); title.value = ''; amt.value = ''; due.value = ''; m.set(''); draw();
    } }, title, amt, cur, due, el('button', { class: 'btn sm', type: 'submit' }, 'Add invoice')), m);
    return box;
  }

  /* ---------- generic form fields ---------- */
  function field(def, val) {
    const id = 'f' + Math.random().toString(36).slice(2, 8);
    let input, wrap;
    if (def.t === 'hidden') return { wrap: el('span', { hidden: true }), get: () => val || '' };
    if (def.t === 'check') {
      input = el('input', { type: 'checkbox', id, checked: !!val });
      wrap = el('label', { class: 'check', for: id }, input, def.l);
      return { wrap, get: () => input.checked };
    }
    if (def.t === 'when') { input = el('input', { type: 'datetime-local', id, value: window.MKTools.toLocal(val) }); return { wrap: el('div', {}, el('label', { for: id }, def.l), input), get: () => (input.value ? new Date(input.value).toISOString() : null) }; }
    if (def.t === 'select') {
      const O = def.opts.map((o) => (Array.isArray(o) ? o : [o, o]));
      input = el('select', { id }, O.map(([v, t]) => el('option', { value: v }, t))); input.value = val || O[0][0];
      return { wrap: el('div', {}, el('label', { for: id }, def.l), input), get: () => input.value };
    }
    if (def.t === 'list') {
      const rows = []; const box = el('div', { class: 'rep' }); const max = def.max || 6;
      const add = el('button', { class: 'btn ghost sm', type: 'button', onclick: () => addRow({}) }, def.add || 'Add item');
      function addRow(v) {
        if (rows.length >= max) return;
        const fs = def.sub.map((f) => ({ f, c: field(f, v[f.n]) }));
        const item = el('div', { class: 'repitem' }, el('div', { class: 'cols' }, fs.map(({ c }) => c.wrap)));
        const r = { fs, item }; rows.push(r);
        item.append(el('div', { class: 'row' }, el('button', { class: 'btn danger sm', type: 'button', onclick: () => { rows.splice(rows.indexOf(r), 1); item.remove(); add.hidden = false; } }, 'Remove')));
        box.append(item); add.hidden = rows.length >= max;
      }
      (Array.isArray(val) ? val : []).slice(0, max).forEach(addRow);
      return { wrap: el('div', {}, el('label', {}, def.l), box, el('div', { class: 'row', style: 'margin-top:8px' }, add)),
        get: () => rows.map((r) => { const o = {}; r.fs.forEach(({ f, c }) => (o[f.n] = c.get())); return o; }).filter((o) => Object.values(o).some((x) => (Array.isArray(x) ? x.length : x))) };
    }
    if (def.t === 'area' || def.t === 'lines') {
      input = el('textarea', { id, maxlength: def.max || 1200, placeholder: def.p || '', rows: def.rows || 4 }); input.value = def.t === 'lines' ? (val || []).join('\n') : val || '';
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
        if (def.t === 'money') return parseFloat(v) || 0;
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
    { key: 'availability', title: 'Availability line', sub: 'The small status line on the home page card. Tick the badge option to show it on the other main pages too. Change the text any time, for example when you are fully booked.', fields: [{ n: 'text', l: 'Text', max: 120, p: 'Booking website projects for January' }, { n: 'badge', t: 'check', l: 'Also show it as a small green "available" badge above the main heading (home, Studio, Contact, Start a project, Book, How I work)' }] },
    { key: 'booking', title: 'Book a call button', sub: 'Paste a Calendly, Cal.com or Google Calendar booking link. A "Book a call" button then appears on the home page and footer. Leave empty to hide it.', fields: [
      { n: 'url', t: 'url', l: 'Booking link', p: 'https://cal.com/yourname' }, { n: 'label', l: 'Button text', max: 30 }] },
    { key: 'socials', title: 'Social links', sub: 'Shown in the site footer when filled in. WhatsApp can be a phone number with country code or a wa.me link.', fields: [
      { n: 'linkedin', t: 'url', l: 'LinkedIn URL' }, { n: 'instagram', t: 'url', l: 'Instagram URL' }, { n: 'whatsapp', l: 'WhatsApp number or link', p: '+91 7007479113' }, { n: 'wa_float', t: 'check', l: 'Show a floating WhatsApp button on every page' }, { n: 'x', t: 'url', l: 'X / Twitter URL' }] },
    { key: 'pricing', title: 'Pricing packages (Studio page)', sub: 'Shown on the Studio page when switched on. Prices are your call; keep them honest and scoped.', fields: [
      { n: 'enabled', t: 'check', l: 'Show pricing on the Studio page' }, { n: 'heading', l: 'Heading', max: 80 }, { n: 'note', l: 'Note under the heading', max: 200 },
      { n: 'items', t: 'list', l: 'Packages', max: 4, add: 'Add package', sub: [{ n: 'name', l: 'Name', max: 60 }, { n: 'price', l: 'Price text', max: 40, p: 'From ₹15,000' }, { n: 'desc', t: 'area', l: 'Short description', max: 240 }, { n: 'bullets', t: 'lines', l: 'What is included (one per line)' }, { n: 'cta', l: 'Button text', max: 30, p: 'Start a project' }, { n: 'link', t: 'url', l: 'Button link', p: 'start-a-project.html' }] }] },
    { key: 'faq', title: 'FAQ (Studio page)', sub: 'Questions people ask before hiring you. Also helps Google show your answers.', fields: [
      { n: 'enabled', t: 'check', l: 'Show FAQ on the Studio page' }, { n: 'items', t: 'list', l: 'Questions', max: 10, add: 'Add question', sub: [{ n: 'q', l: 'Question', max: 160 }, { n: 'a', t: 'area', l: 'Answer', max: 700 }] }] },
    { key: 'estimator_rates', title: 'Cost estimator prices (/quote-estimator)', sub: 'Set the price range for each service, in rupees. Visitors see these ranges on the cost estimator page. Add-ons add to both ends of the range. "Rush" raises the range by a percentage when the visitor needs it within 1 to 2 weeks. These are guide prices, not fixed quotes.',
      defaults: { services: [
        { name: 'Website or landing page', min: 5000, max: 25000, note: 'Static or lightly dynamic site, mobile-first, with on-page SEO basics.' },
        { name: 'Technical SEO and discoverability', min: 5000, max: 20000, note: 'Audit, fixes, structured data, sitemap and indexing set-up.' },
        { name: 'Workflow / spreadsheet automation', min: 5000, max: 30000, note: 'Google Sheets and Apps Script flows around your existing process.' },
        { name: 'E-commerce or product-data workflow', min: 8000, max: 35000, note: 'SKU, inventory and listing data systems.' },
        { name: 'Performance / UX review', min: 3000, max: 12000, note: 'Written review with a prioritised fix list.' }],
        pages_mid_min: 3000, pages_mid_max: 8000, pages_big_min: 8000, pages_big_max: 18000,
        extras: [{ label: 'Admin panel to edit content', min: 4000, max: 10000 }, { label: 'Lead forms and database', min: 2000, max: 6000 }, { label: 'Full on-page SEO set-up', min: 2000, max: 6000 }, { label: 'Content writing help', min: 2000, max: 8000 }, { label: 'Monthly maintenance', min: 1500, max: 4000 }],
        rush_low: 15, rush_high: 30 },
      fields: [
        { n: 'services', t: 'list', l: 'Services and their price range (Rs)', max: 8, add: 'Add service', sub: [{ n: 'name', l: 'Service name', max: 80 }, { n: 'min', t: 'number', l: 'Lowest price (Rs)' }, { n: 'max', t: 'number', l: 'Highest price (Rs)' }, { n: 'note', t: 'area', l: 'What this covers (one line)', max: 200 }] },
        { n: 'pages_mid_min', t: 'number', l: 'Size 4-8 pages: add to lowest (Rs)' }, { n: 'pages_mid_max', t: 'number', l: 'Size 4-8 pages: add to highest (Rs)' },
        { n: 'pages_big_min', t: 'number', l: 'Size 9+ pages: add to lowest (Rs)' }, { n: 'pages_big_max', t: 'number', l: 'Size 9+ pages: add to highest (Rs)' },
        { n: 'extras', t: 'list', l: 'Add-ons', max: 8, add: 'Add add-on', sub: [{ n: 'label', l: 'Add-on name', max: 80 }, { n: 'min', t: 'number', l: 'Adds to lowest (Rs)' }, { n: 'max', t: 'number', l: 'Adds to highest (Rs)' }] },
        { n: 'rush_low', t: 'number', l: 'Rush (1-2 weeks): raise lowest price by %' }, { n: 'rush_high', t: 'number', l: 'Rush (1-2 weeks): raise highest price by %' }] },
    { key: 'templates', asArray: true, title: 'Email reply templates', sub: 'One-click replies in the lead window. Use {name} and {service} to fill in the lead details. Only you can see these.', fields: [
      { n: 'items', t: 'list', l: 'Templates', max: 8, add: 'Add template', sub: [{ n: 'name', l: 'Name', max: 60 }, { n: 'subject', l: 'Subject', max: 150 }, { n: 'body', t: 'area', l: 'Message', max: 1500 }] }] },
    { key: 'booking_slots', title: 'Call booking slots (/book page)', sub: 'Visitors pick a free time on the Book a call page. Times are India Standard Time. Untick everything or turn off to pause booking.',
      fromDb: (v) => ({ ...v, d0: (v.days || []).includes(0), d1: (v.days || []).includes(1), d2: (v.days || []).includes(2), d3: (v.days || []).includes(3), d4: (v.days || []).includes(4), d5: (v.days || []).includes(5), d6: (v.days || []).includes(6) }),
      toDb: (v) => { const days = [1, 2, 3, 4, 5, 6, 0].filter((d) => v['d' + d]); const o = { enabled: !!v.enabled, days, start: v.start || '11:00', end: v.end || '18:00', duration: Math.max(15, Number(v.duration) || 30), notice_hours: Number(v.notice_hours) || 12, ahead_days: Math.min(60, Number(v.ahead_days) || 21), intro: v.intro || '' }; return o; },
      fields: [{ n: 'enabled', t: 'check', l: 'Accept bookings on /book' }, { n: 'intro', l: 'Intro line', max: 160 },
        { n: 'd1', t: 'check', l: 'Monday' }, { n: 'd2', t: 'check', l: 'Tuesday' }, { n: 'd3', t: 'check', l: 'Wednesday' }, { n: 'd4', t: 'check', l: 'Thursday' }, { n: 'd5', t: 'check', l: 'Friday' }, { n: 'd6', t: 'check', l: 'Saturday' }, { n: 'd0', t: 'check', l: 'Sunday' },
        { n: 'start', l: 'First slot starts (24h, e.g. 11:00)', max: 5 }, { n: 'end', l: 'Last slot ends (24h, e.g. 18:00)', max: 5 }, { n: 'duration', t: 'number', l: 'Minutes per call (multiple of 15)' }, { n: 'notice_hours', t: 'number', l: 'Minimum notice (hours)' }, { n: 'ahead_days', t: 'number', l: 'How many days ahead (max 60)' }] },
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
        const src = def.fromDb ? def.fromDb(vals[def.key] || {}) : (vals[def.key] || def.defaults || {}); const fs = def.fields.map((f) => ({ f, c: field(f, def.asArray ? vals[def.key] : src[f.n]) })); const m = msgBox();
        const save = el('button', { class: 'btn', type: 'submit' }, 'Save');
        const form = el('form', { class: 'card', onsubmit: async (e) => {
          e.preventDefault(); save.disabled = true;
          try {
            let value = {}; fs.forEach(({ f, c }) => (value[f.n] = c.get())); if (def.asArray) value = value.items; if (def.toDb) value = def.toDb(value);
            const { error: er } = await sb.from('site_settings').upsert({ key: def.key, value }, { onConflict: 'key' });
            m.set(er ? er.message : 'Saved. The site updates within a few minutes.', er ? 'err' : 'ok');
          } catch (er) { m.set(er.message, 'err'); }
          save.disabled = false;
        } }, el('h2', {}, def.title), el('p', { class: 'sub' }, def.sub), fs.map(({ c }) => c.wrap), el('div', { class: 'row', style: 'margin-top:14px' }, save), m);
        return form;
      })));
  }


  /* ---------- 3D elements: choose which 3D pieces show on which page ---------- */
  const THREE_BUILTIN = [['dna', 'DNA double helix', 'Work page, top'], ['gyro', 'Gimbal machine', 'Work page, "Three layers, one machine"'], ['rubik', 'Cube you can solve', 'Work page, "Solve the cube"'], ['orbit', 'Career orbit', 'Experience page']];
  let threeLibP = null;
  function loadThreeLib() {
    if (window.MK3D) return Promise.resolve();
    if (!threeLibP) threeLibP = new Promise((ok, no) => {
      const l = el('link', { rel: 'stylesheet', href: '3d-lib.css?v=3b12e191' }); document.head.append(l);
      const s = el('script', { src: '3d-lib.js?v=df351c51' }); s.onload = ok; s.onerror = () => no(new Error('Could not load the 3D library.')); document.head.append(s);
    });
    return threeLibP;
  }
  /* ---------- Nova look: choose how the site assistant looks; saved to site_settings key "nova_look" ---------- */
  function loadNovaLib() {
    if (window.NovaLook) return Promise.resolve();
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'nova-girl.js?v=' + Date.now(); s.onload = res; s.onerror = () => rej(new Error('Nova library failed to load')); document.head.append(s); });
  }
  async function renderNovaLook() {
    if (window.__nl3) { try { window.__nl3.dispose(); } catch (_) {} window.__nl3 = null; }
    if (window.__nlc) { try { window.__nlc.dispose(); } catch (_) {} window.__nlc = null; }
    const [{ data, error }] = await Promise.all([sb.from('site_settings').select('value').eq('key', 'nova_look').maybeSingle(), loadNovaLib().catch((e) => e)]);
    if (error) return view().replaceChildren(header('Nova look'), el('p', { class: 'empty' }, error.message));
    const NL = window.NovaLook;
    if (!NL) return view().replaceChildren(header('Nova look'), el('p', { class: 'empty' }, 'The Nova drawing library could not load. Refresh and try again.'));
    NL.injectCss();
    try { await new Promise((res, rej) => { if (window.MKModel) return res(); const s = el('script', { src: 'nova-models.js?v=347a0112' }); s.onload = res; s.onerror = rej; document.head.append(s); }); } catch (_) {}
    const hasGL = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (_) { return false; } })();
    const AIKO = window.MKModel && window.MKModel.list.find((x) => x.id === 'aiko');
    let cfg = NL.clean(data && data.value), saving = false;
    let model = (data && data.value && data.value.model) || '';
    if (model && !(window.MKModel && window.MKModel.has(model))) model = '';
    let saved = model, lastAiko = model.startsWith('aiko') ? model : 'aiko';
    const imported = model.startsWith('custom:') ? model : '';
    const kind = () => (!model ? 'nova' : model.startsWith('custom:') ? 'custom' : 'aiko');
    const NAME = { nova: 'Nova', aiko: 'Aiko', custom: 'your imported character' };

    const dot = el('span', { class: 'th-dirty', hidden: true }, 'Unsaved changes');
    const saveBtn = el('button', { class: 'btn', type: 'button', disabled: true }, 'Save look'); const m = msgBox();
    const touch = () => { dot.hidden = false; dot.textContent = 'Unsaved changes'; saveBtn.disabled = false; m.set(''); };
    const chip = (text, on, click) => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(!!on), onclick: click }, text);
    const card = (title, ...kids) => el('div', { class: 'card nl-card' }, el('h2', {}, title), ...kids);
    const row = (title, ...kids) => el('div', { class: 'nl-g' }, el('h3', {}, title), ...kids);

    /* ---- preview ---- */
    const stageBot = el('div', { class: 'bot-character' }), stage = el('div', { class: 'nl-stage', id: 'pageBot', 'data-mood': 'idle' }, stageBot);
    const stage3 = el('div', { class: 'nl-stage3' });
    let h3 = null, shown = null, move = 'idle';
    let cam = 'full';
    const camRow = el('div', { class: 'chips nl-cam' });
    const paintCam = () => camRow.replaceChildren(...[['full', 'Full body'], ['upper', 'Upper body'], ['face', 'Face']].map(([v, t]) => chip(t, cam === v, () => { cam = v; h3 && h3.cam(v); paintCam(); })));
    /* one list of moves for both characters: [key, label, 2D face, 2D motion] */
    const MOVES = [['idle', 'Calm', 'idle', ''], ['happy', 'Smile', 'happy', ''], ['flirty', 'Flirty wink', 'wink', 'sway'], ['love', 'Blush', 'love', ''], ['surprised', 'Wow', 'surprised', 'pop'],
      ['thinking', 'Think', 'thinking', ''], ['wave', 'Wave', 'happy', 'sway'], ['excited', 'Jump', 'excited', 'jump'], ['spin', '360 spin', 'happy', 'spin'], ['dance', 'Dance', 'excited', 'dance'],
      ['laugh', 'Laugh', 'excited', 'shake'], ['clap', 'Clap', 'happy', 'pop'], ['namaste', 'Namaste', 'happy', 'bow'], ['angry', 'Angry', 'thinking', 'shake'], ['sad', 'Sad', 'thinking', 'droop'], ['speaking', 'Talk', 'speaking', '']];
    const moveRow = el('div', { class: 'chips' });
    const playMove = () => {
      if (kind() === 'nova') {
        const d = MOVES.find((x) => x[0] === move);
        stage.dataset.mood = d[2]; stageBot.className = 'bot-character'; void stageBot.offsetWidth; if (d[3]) stageBot.classList.add('nl-mv-' + d[3]);
      } else if (h3) h3.mood(move);
    };
    const paintMoves = () => moveRow.replaceChildren(...MOVES.map(([k, t]) => chip(t, move === k, () => { move = k; paintMoves(); playMove(); })));
    const preview = async () => {
      const is3 = kind() !== 'nova';
      stage.hidden = is3; stage3.hidden = !is3; camRow.hidden = !is3;
      if (!is3) { if (h3) { h3.dispose(); h3 = null; shown = null; } stage3.replaceChildren(); stageBot.innerHTML = NL.svg(cfg, 'a'); playMove(); return; }
      if (h3 && shown === model) return;
      const want = model;
      if (h3) { h3.dispose(); h3 = null; }
      stage3.replaceChildren();
      try {
        const h = await window.MKModel.mount(stage3, want, { camera: 'full' });
        if (want !== model || h3) { h.dispose(); return; }
        h3 = h; shown = want; window.__nl3 = h; if (cam !== 'full') h.cam(cam); h.mood(move);
      } catch (e) { m.set(e.message + '. Please refresh and try again.', 'err'); }
    };

    /* ---- step 1: who is on the website ---- */
    const who = el('div', { class: 'nl-who' });
    const pickWho = (next) => {
      if (next && !hasGL) return m.set('This browser has WebGL turned off, so 3D characters cannot run.', 'err');
      model = next; move = 'idle'; touch(); render();
    };
    const whoBtn = (title, sub, on, live, click) => el('button', { type: 'button', class: 'nl-whobtn', 'aria-pressed': String(on), onclick: click },
      el('b', {}, title), el('span', {}, sub), live ? el('em', {}, 'Live on your site') : '');
    const paintWho = () => who.replaceChildren(
      whoBtn('Nova', '2D drawing', kind() === 'nova', !saved, () => pickWho('')),
      AIKO ? whoBtn('Aiko', '3D character', kind() === 'aiko', saved.startsWith('aiko'), () => pickWho(lastAiko)) : '',
      imported ? whoBtn('Imported', '3D character you added', kind() === 'custom', saved === imported, () => pickWho(imported)) : '');

    /* ---- step 3: options for the chosen character only, in the same order for both ---- */
    const options = el('div', { class: 'nl-ctrls' });
    const LABEL = { chin: 'Hand on chin all the time', relaxed: 'Normal arms (chin only when thinking)', straight: 'Long straight (new)', vest: 'School sweater vest', vneck: 'V-neck blouse', vblazer: 'V-neck blazer', clip: 'Gold hair clips', long: 'Long layered', twin: 'Twin tails', bob: 'Bob cut', ponytail: 'Ponytail', braids: 'Twin braids', buns: 'Odango buns', round: 'Big & round', sharp: 'Sharp (tsurime)', gentle: 'Soft (tareme)', petite: 'Petite', slim: 'Slim', dress: 'Evening dress', gown: 'Evening gown', cocktail: 'Cocktail dress', qipao: 'Silk qipao', monokini: 'Plunge monokini', street: 'Street crop set', sport: 'Sport set', blazer: 'Power blazer', swimsuit: 'Swimsuit', bikini: 'Beach bikini', curvy: 'Curvy', average: 'Average', jacket: 'Cropped jacket', sailor: 'Sailor uniform', hoodie: 'Hoodie', kimono: 'Kimono', sweater: 'Knit sweater', star: 'Star pin', ribbon: 'Ribbon bow', catears: 'Cat ears', headphones: 'Headphones', flower: 'Flower clip', none: 'None' };
    const SW = {
      hairColor: ['#3a2b30', '#4b3fc4', '#f58ab4', '#1d1b2e', '#e9a23b', '#cfe6ff', '#2e9a73', '#b4322f', '#7a4a2b', '#f2e9d8', '#2b6fd6'],
      eyeColor: ['#8d6cf0', '#4a6fe0', '#3fbf8a', '#d6405a', '#8a6af0', '#f0b429', '#2fb8d6', '#7a4a2b', '#e07ab0'],
      skin: ['#fff0e8', '#ffe3d3', '#f6d2b8', '#e9bf9f', '#c99874', '#8d5a3c'],
      outfitColor: ['#2b3560', '#6aa6ff', '#c0407a', '#2f3d8f', '#ff7a59', '#1f6f5c', '#7b2d5c', '#2b2b3c', '#f2f2f7'],
      accentColor: ['#ffd45e', '#63e6ec', '#ff5d8a', '#ffb6d0', '#2b2b3c', '#8a6af0', '#ff9ec2']
    };
    const changed = () => { touch(); render(); };
    const pick = (key, title) => row(title, el('div', { class: 'chips' }, NL.options[key].map((v) => chip(LABEL[v] || v, cfg[key] === v, () => { cfg[key] = v; changed(); }))));
    const colour = (key, title) => row(title, el('div', { class: 'nl-sw' },
      SW[key].map((c) => el('button', { type: 'button', class: 'nl-dot', style: 'background:' + c, 'aria-label': title + ' ' + c, 'aria-pressed': String(cfg[key] === c), onclick: () => { cfg[key] = c; changed(); } })),
      el('input', { type: 'color', value: cfg[key], 'aria-label': title + ' custom colour', onchange: (e) => { cfg[key] = e.target.value; changed(); } })));
    const toggle = (key, title) => el('label', { class: 'th-b' }, el('input', { type: 'checkbox', checked: cfg[key], onchange: (e) => { cfg[key] = e.target.checked; changed(); } }), el('span', {}, el('b', {}, title)));
    const AIKO_LOOKS = [['Office day', 'aiko:office:ponytail:curvy'], ['Boss lady', 'aiko:boss:bob:curvy'], ['Party night', 'aiko:party:long:curvy'], ['Red carpet', 'aiko:gown:ponytail:curvy'], ['Festive', 'aiko:saree:long:curvy'], ['Wedding guest', 'aiko:lehenga:bob:curvy'], ['Weekend', 'aiko:sassy:twintails:curvy'], ['Cosy morning', 'aiko:bathrobe:ponytail:curvy'], ['Beach day', 'aiko:swimsuit:ponytail:athletic'], ['Gym', 'aiko:active:ponytail:athletic'], ['Night out', 'aiko:jumpsuit:long:curvy'], ['Succubus', 'aiko:succubus:long:curvy'], ['Warrior queen', 'aiko:rani:long:curvy'], ['Sky captain', 'aiko:captain:bun:curvy'], ['Star mage', 'aiko:mage:ponytail:curvy'], ['Snow princess', 'aiko:snow:bun:curvy'], ['Anarkali', 'aiko:anarkali:bun:curvy'], ['Cosy hoodie', 'aiko:hoodie:ponytail:curvy']];
    const setAiko = (id) => { model = lastAiko = id; changed(); };
    /* sizes and colours change on the running character, without reloading her */
    const retune = (chosen, x) => {
      model = lastAiko = window.MKModel.make(chosen, x); touch();
      if (h3 && h3.tune) { shown = model; h3.tune(window.MKModel.fit(chosen, x)); paintWho(); } else preview();
    };
    const bodyCard = (chosen) => {
      const x = window.MKModel.extras(model);
      const sliders = window.MKModel.sizes.map(([k, t]) => {
        const out = el('output', {}, String(x.sizes[k]));
        const input = el('input', { type: 'range', min: '-100', max: '100', step: '5', value: String(x.sizes[k]), 'aria-label': t, oninput: (e) => { x.sizes[k] = +e.target.value; out.textContent = e.target.value; retune(chosen, x); } });
        return el('label', { class: 'nl-range' }, el('span', {}, t), input, out);
      });
      return card('Body sizes', el('p', { class: 'sub' }, '0 is her normal shape. Drag left for smaller, right for bigger.'), ...sliders,
        el('button', { class: 'btn ghost sm', type: 'button', onclick: () => { window.MKModel.sizes.forEach(([k]) => { x.sizes[k] = 0; }); retune(chosen, x); paintOptions(); } }, 'Reset sizes'));
    };
    const colourCard = (chosen) => {
      const x = window.MKModel.extras(model), parts = window.MKModel.paint[chosen.outfit] || [];
      const PAL = ['#ff2d55', '#ff6b00', '#ffc400', '#21b35b', '#00a8b3', '#1565ff', '#5b2be0', '#b5179e', '#ff78a8', '#ffffff', '#15151c'];
      return card('Outfit colours', ...parts.map(([, base], i) => {
        const input = el('input', { type: 'color', value: x.colours[i] ? '#' + x.colours[i] : base, 'aria-label': 'Colour ' + (i + 1) + ' custom' });
        const set = (hex) => { x.colours[i] = hex.replace('#', ''); input.value = hex || base; retune(chosen, x); };
        input.oninput = () => set(input.value);
        return row(i ? 'Second colour' : 'Main colour', el('div', { class: 'nl-sw' }, chip('Original', false, () => set('')),
          PAL.map((c) => el('button', { type: 'button', class: 'nl-dot', style: 'background:' + c, 'aria-label': 'Colour ' + c, onclick: () => set(c) })), input));
      }));
    };
    const paintOptions = () => {
      const k = kind();
      if (k === 'custom') return options.replaceChildren(card('Your imported character', el('p', { class: 'sub' }, 'Edit its animations and colours in the character library below.')));
      if (k === 'aiko') {
        const chosen = window.MKModel.choices(model);
        const extra = window.MKModel.extras(model);
        /* sizes stay when the look changes; custom colours belong to one outfit */
        const wear = (next) => setAiko(window.MKModel.make(next, { sizes: extra.sizes, colours: next.outfit === chosen.outfit ? extra.colours : [] }));
        return options.replaceChildren(
          card('Quick looks', el('div', { class: 'chips' }, AIKO_LOOKS.map(([t, id]) => chip(t, chosen.outfit === window.MKModel.choices(id).outfit && chosen.hair === window.MKModel.choices(id).hair, () => wear(window.MKModel.choices(id)))))),
          ...AIKO.options.map((g) => card(g.title, el('div', { class: 'chips' }, g.items.map(([v, t]) => chip(t, chosen[g.key] === v, () => wear(Object.assign({}, chosen, { [g.key]: v }))))))),
          colourCard(chosen), bodyCard(chosen));
      }
      options.replaceChildren(
        card('Quick looks', el('div', { class: 'chips' }, NL.presets.map(([name, p]) => chip(name, false, () => { cfg = NL.clean(p); changed(); })))),
        card('Outfit', pick('outfit', 'Style'), colour('outfitColor', 'Colour')),
        card('Hairstyle', pick('hair', 'Style'), colour('hairColor', 'Colour')),
        card('Body type', pick('body', 'Shape'), pick('pose', 'Arms')),
        card('Face', pick('eyeStyle', 'Eye shape'), colour('eyeColor', 'Eye colour'), colour('skin', 'Skin tone'), el('div', { class: 'row' }, toggle('blush', 'Blush'), toggle('ahoge', 'Ahoge (hair antenna)'), toggle('shine', 'Hair shine'))),
        card('Accessory', pick('accessory', 'Item'), colour('accentColor', 'Colour')));
    };

    const rnd = (a) => a[Math.floor(Math.random() * a.length)];
    const shuffle = el('button', { class: 'btn ghost sm', type: 'button', onclick: () => {
      if (kind() === 'aiko') return setAiko(window.MKModel.make(Object.fromEntries(AIKO.options.map((g) => [g.key, rnd(g.items)[0]])), { sizes: window.MKModel.extras(model).sizes, colours: [] }));
      Object.keys(NL.options).forEach((k) => { cfg[k] = rnd(NL.options[k]); }); Object.keys(SW).forEach((k) => { cfg[k] = rnd(SW[k]); }); changed();
    } }, 'Surprise me');
    const reset = el('button', { class: 'btn ghost sm', type: 'button', onclick: () => { move = 'idle'; if (kind() === 'aiko') return setAiko('aiko'); cfg = NL.clean({}); changed(); } }, 'Reset to default');
    const tools = el('div', { class: 'row nl-tools' }, shuffle, reset);
    const step3 = el('h2', { class: 'nl-step' });
    function render() {
      const k = kind(); tools.hidden = k === 'custom';
      step3.textContent = '3. Dress up ' + NAME[k];
      paintWho(); paintMoves(); paintCam(); paintOptions(); preview();
    }

    saveBtn.onclick = async () => {
      if (saving) return; saving = true; saveBtn.disabled = true; dot.hidden = false; dot.textContent = 'Saving...';
      const value = Object.assign({ v: 1, view: model ? '3d' : '2d', model: model }, NL.clean(cfg));
      const { error: er } = await sb.from('site_settings').upsert({ key: 'nova_look', value }, { onConflict: 'key' });
      let ok = false;
      if (!er) { const { data: back } = await sb.from('site_settings').select('value').eq('key', 'nova_look').maybeSingle(); ok = !!(back && back.value && back.value.hair === value.hair && back.value.hairColor === value.hairColor && (back.value.model || '') === value.model); }
      saving = false;
      if (er || !ok) { m.set(er ? 'Not saved: ' + er.message : 'The save did not read back. Check that you are signed in as an admin and try again.', 'err'); dot.textContent = 'Not saved'; saveBtn.disabled = false; return; }
      saved = value.model; dot.hidden = true; paintWho();
      try { localStorage.setItem('mk:nova', JSON.stringify({ v: NL.clean(value), view: value.view, m: saved, t: Date.now() })); sessionStorage.removeItem('mk:c:settings'); } catch (_) {}
      m.set('Saved ✓ ' + NAME[kind()] + ' is now on every page. Visitors see the change on their next page load (within about 5 minutes).', 'ok');
    };

    view().replaceChildren(
      header('Nova look', 'Choose your character, try her moves, dress her up, then press Save look.', el('div', { class: 'row' }, dot, saveBtn)), m,
      el('h2', { class: 'nl-step' }, '1. Who is on your website?'), who,
      el('div', { class: 'nl-wrap' },
        el('div', { class: 'nl-side' }, el('h2', { class: 'nl-step' }, '2. Preview and moves'), el('div', { class: 'card' }, stage, stage3, camRow, moveRow)),
        el('div', {}, step3, tools, options)),
      window.MKCharacters && window.MARKETERR_SUPABASE ? window.MKCharacters.card({ sb, el, msgBox, active: saved, builtins: [], archived: [], onChange: () => renderNovaLook() }) : '');
    render();
  }

  async function renderThree() {
    const [{ data, error }] = await Promise.all([sb.from('site_settings').select('value').eq('key', 'three_d').maybeSingle(), loadThreeLib().catch((e) => e)]);
    if (error) return view().replaceChildren(header('3D elements'), el('p', { class: 'empty' }, error.message));
    if (!window.MK3D) return view().replaceChildren(header('3D elements'), el('p', { class: 'empty' }, 'The 3D library could not load.'));
    const cfg = data && data.value && typeof data.value === 'object' ? data.value : {};
    cfg.v = 1; cfg.pages = cfg.pages || {}; cfg.off = Array.isArray(cfg.off) ? cfg.off : [];
    const MAX = window.MK3D.max, byId = Object.fromEntries(window.MK3D.list.map((e) => [e.id, e]));
    Object.keys(cfg.pages).forEach((k) => { cfg.pages[k] = (cfg.pages[k] || []).filter((x) => byId[x.id]); });
    const page = '3d-elements'; let cat = 'All', q = '', dirty = false, saveT = null;
    const dot = el('span', { class: 'th-dirty', hidden: true }, 'Unsaved changes');
    const saveBtn = el('button', { class: 'btn', type: 'button', disabled: true }, 'Save changes'); const m = msgBox();
    const touch = () => { dirty = true; dot.hidden = false; dot.textContent = 'Saving...'; saveBtn.disabled = false; m.set(''); clearTimeout(saveT); saveT = setTimeout(() => saveBtn.onclick(), 700); };
    const list = () => (cfg.pages[page] = cfg.pages[page] || []);
    const previewBtn = el('button', { class: 'btn ghost sm', type: 'button', onclick: () => {
      const all = list().slice(0, 6);
      if (!all.length) return toast('Add at least one element first.');
      window.open('3d-elements.html?k3=' + encodeURIComponent(all.map((x) => x.id + ':banner:' + x.s).join(',')), '_blank', 'noopener');
    } }, 'Preview on the 3D Elements page ↗');
    const openBtn = el('a', { class: 'btn ghost sm', href: '3d-elements.html', target: '_blank', rel: 'noopener' }, 'Open the live page ↗');
    const mine = el('div', { class: 'th-mine' }), lib = el('div', { class: 'th-grid' }), warn = el('p', { class: 'th-warn', hidden: true });
    const builtin = el('div', { class: 'th-built' }, THREE_BUILTIN.map(([id, name, where]) => {
      const cb = el('input', { type: 'checkbox', checked: !cfg.off.includes(id), onchange: (e) => { cfg.off = cfg.off.filter((x) => x !== id); if (!e.target.checked) cfg.off.push(id); touch(); } });
      return el('label', { class: 'th-b' }, cb, el('span', {}, el('b', {}, name), el('small', {}, where)));
    }));
    const search = el('input', { type: 'text', placeholder: 'Search ' + window.MK3D.list.length + ' advanced elements (atom, galaxy, turbine, globe...)', 'aria-label': 'Search 3D elements', oninput: (e) => { q = e.target.value.trim().toLowerCase(); paintLib(); } });
    const chips = el('div', { class: 'chips' }, ['All'].concat(window.MK3D.cats).map((c) => el('button', { type: 'button', class: 'chip', 'aria-pressed': c === cat, onclick: (e) => { cat = c; chips.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); paintLib(); } }, c)));
    const sel = (opts, val, on, label) => el('select', { 'aria-label': label, onchange: (e) => on(e.target.value) }, opts.map(([v, l]) => el('option', { value: v, selected: String(v) === String(val) }, l)));
    function paintMine() {
      const a = list(); const ev = 0; warn.hidden = a.length < 4 && !ev; warn.textContent = (ev && a.length < 4) ? 'Note: ' + ev + ' piece(s) set to "Every page" also show here. Switch the page list to "Every page" to remove them.' : a.length >= MAX ? 'The 3D Elements page has the maximum of ' + MAX + ' elements. Remove one to add another.' : 'More than 3 big elements can slow older phones.';
      mine.replaceChildren(...(a.length ? a.map((x, i) => {
        const prev = el('div', { class: 'th-prev sm' }, thumb(x.id));
        return el('div', { class: 'th-row' }, prev, el('div', { class: 'th-name' }, el('b', {}, byId[x.id].name), el('small', {}, byId[x.id].cat)),
          sel([[1, 'Small'], [2, 'Medium'], [3, 'Large'], [4, 'Huge']], x.s, (v) => { x.s = +v; touch(); }, 'Size'),
          el('div', { class: 'th-acts' },
            el('button', { class: 'btn ghost sm', type: 'button', disabled: i === 0, 'aria-label': 'Move up', onclick: () => { a.splice(i - 1, 0, a.splice(i, 1)[0]); touch(); paint(); } }, '↑'),
            el('button', { class: 'btn ghost sm', type: 'button', disabled: i === a.length - 1, 'aria-label': 'Move down', onclick: () => { a.splice(i + 1, 0, a.splice(i, 1)[0]); touch(); paint(); } }, '↓'),
            el('button', { class: 'btn ghost sm', type: 'button', onclick: () => { a.splice(i, 1); touch(); paint(); } }, 'Remove')));
      }) : [el('p', { class: 'empty' }, 'Nothing on the 3D Elements page yet. Pick elements from the library below.')]));
    }
    const thumb = (id) => el('img', { src: 'images/3d/' + id + '.webp', alt: '', width: 120, height: 120, loading: 'lazy', decoding: 'async' });
    /* previews are small pictures; the live 3D model is only built while the pointer or keyboard is on the card */
    function live(card, id) { if (card.querySelector('.k3-box')) return; const bx = window.MK3D.build(id, { fill: true }); card.querySelector('.th-prev').append(bx); card.classList.add('live'); }
    function still(card) { const bx = card.querySelector('.k3-box'); if (bx) bx.remove(); card.classList.remove('live'); }
    function paintLib() {
      const a = list(), have = new Set(a.map((x) => x.id));
      const items = window.MK3D.list.filter((e) => (cat === 'All' || e.cat === cat) && (!q || (e.name + ' ' + e.cat).toLowerCase().includes(q)));
      lib.replaceChildren(...(items.length ? items.map((e) => {
        const prev = el('div', { class: 'th-prev', 'data-id': e.id }, thumb(e.id));
        const on = have.has(e.id), btn = el('button', { class: 'btn sm' + (on ? ' ghost' : ''), type: 'button', onclick: () => {
          const arr = list(); const ix = arr.findIndex((x) => x.id === e.id);
          if (ix > -1) arr.splice(ix, 1); else { if (arr.length >= MAX) { toast('Maximum ' + MAX + ' elements per page. Remove one first.'); return; } arr.push({ id: e.id, p: 'banner', s: 3 }); }
          touch(); paint();
        } }, on ? 'Remove' : 'Add');
        return el('div', { class: 'th-card' + (on ? ' on' : ''), tabindex: -1, onmouseenter: (ev) => live(ev.currentTarget, e.id), onmouseleave: (ev) => still(ev.currentTarget), onfocusin: (ev) => live(ev.currentTarget, e.id), onfocusout: (ev) => { if (!ev.currentTarget.contains(ev.relatedTarget)) still(ev.currentTarget); }}, prev, el('b', {}, e.name), el('small', {}, e.cat), btn);
      }) : [el('p', { class: 'empty' }, 'No elements match.')]));
    }
    function paint() { paintMine(); paintLib(); }
    let saving = false, again = false;
    saveBtn.onclick = async () => {
      if (saving) { again = true; return; }
      saving = true; saveBtn.disabled = true; dot.hidden = false; dot.textContent = 'Saving...';
      const value = { v: 1, off: cfg.off, pages: {} };
      [page].forEach((k) => { if ((cfg.pages[k] || []).length) value.pages[k] = cfg.pages[k].slice(0, MAX).map((x) => ({ id: x.id, p: 'banner', s: x.s })); });
      const { error: er } = await sb.from('site_settings').upsert({ key: 'three_d', value }, { onConflict: 'key' });
      let n = -1;
      if (!er) { const { data: back } = await sb.from('site_settings').select('value').eq('key', 'three_d').maybeSingle(); n = back && back.value && back.value.pages && back.value.pages[page] ? back.value.pages[page].length : 0; }
      saving = false;
      if (er) { m.set('Not saved: ' + er.message, 'err'); dot.textContent = 'Not saved'; saveBtn.disabled = false; return; }
      if (again) { again = false; return saveBtn.onclick(); }
      dirty = false; dot.hidden = true; dot.textContent = 'Unsaved changes';
      try { localStorage.setItem('mk:3d', JSON.stringify(value)); sessionStorage.removeItem('mk:c:settings'); } catch (_) {}
      m.set('Saved ✓ ' + n + ' piece' + (n === 1 ? '' : 's') + ' on the 3D Elements page. Refresh that page to see it.', 'ok');
    };
    view().replaceChildren(
      header('3D elements', '3D pieces live on one page only: the 3D Elements page. Add, remove, resize or reorder them here. Every change saves automatically. The other pages load none of the 3D code.', el('div', { class: 'row' }, dot, saveBtn)), m,
      el('div', { class: 'card' }, el('h2', {}, '1. The 3D Elements page'), el('p', { class: 'sub' }, 'Everything you add here appears on one page of the site. Other pages cannot show 3D pieces.'), el('div', { class: 'row', style: 'flex-wrap:wrap;gap:10px' }, previewBtn, openBtn), el('p', { class: 'sub', style: 'margin-top:8px' }, 'The preview shows your current choices before they reach visitors.'), warn, el('h2', { style: 'margin-top:18px' }, 'On the 3D Elements page now'), mine),
      el('div', { class: 'card', style: 'margin-top:14px' }, el('h2', {}, 'Built-in 3D already on the site'), el('p', { class: 'sub' }, 'Untick to hide one everywhere. Tick again to bring it back. The home page 3D cube is the site menu, so it always stays.'), builtin),
      el('div', { class: 'card', style: 'margin-top:14px' }, el('h2', {}, '2. Library (' + window.MK3D.list.length + ' advanced elements)'), el('p', { class: 'sub' }, 'Real 3D with metal, glass and light. Point at a card to see it move. Add puts it at the top of the 3D Elements page. Two or three is best for phones.'), search, chips, lib));
    paint();
  }



  /* ---------- members (owner only): invite people and choose what they can open ---------- */
  const MEMBER_PRESETS = [
    ['Everything', ['dashboard', 'analytics', 'weekly', 'leads', 'bookings', 'clients', 'portals', 'posts', 'cases', 'content', 'three', 'testimonials', 'updates', 'media', 'activity', 'trash']],
    ['Content editor', ['posts', 'cases', 'testimonials', 'updates', 'media', 'three']],
    ['Sales inbox', ['dashboard', 'leads', 'bookings', 'clients', 'portals']],
    ['Nothing yet', []]];
  async function callMembers(body) {
    const { data, error } = await sb.functions.invoke('admin-members', { body });
    if (error) { let msg = error.message; try { const j = await error.context.json(); if (j && j.error) msg = j.error; } catch (_) {} throw new Error(msg); }
    if (data && data.error) throw new Error(data.error);
    return data;
  }
  function tabPicker(selected) {
    const label = Object.fromEntries(TABS); const boxes = {};
    const grid = el('div', { class: 'tabgrid' }, GROUPS.map(([g, keys]) => keys.filter((k) => k !== 'account' && k !== 'members')).flat().map((k) => {
      const cb = el('input', { type: 'checkbox', id: 'tp' + Math.random().toString(36).slice(2, 7), checked: selected.includes(k) }); boxes[k] = cb;
      return el('label', { class: 'check', for: cb.id }, cb, label[k]);
    }));
    const presets = el('div', { class: 'row', style: 'flex-wrap:wrap;gap:8px;margin-bottom:10px' }, MEMBER_PRESETS.map(([n, list]) => el('button', { class: 'btn ghost sm', type: 'button', onclick: () => Object.entries(boxes).forEach(([k, cb]) => (cb.checked = list.includes(k))) }, n)));
    return { wrap: el('div', {}, el('label', {}, 'What this member can open'), presets, grid), get: () => Object.entries(boxes).filter(([, cb]) => cb.checked).map(([k]) => k) };
  }
  async function renderMembers() {
    const m0 = msgBox();
    put(header('Members', 'Invite people to help with the site and choose exactly which sections they can open. They sign in with a one-time code sent to their email or phone. Hidden sections are blocked at the database level too, not only hidden from the menu.'), el('p', { class: 'empty' }, 'Loading members…'));
    let data; try { data = await callMembers({ action: 'list' }); } catch (e) { return put(header('Members'), el('p', { class: 'empty' }, 'Could not load members: ' + e.message)); }
    const label = Object.fromEntries(TABS);
    const when = (d) => d ? new Date(d).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' IST' : 'Never signed in';
    const addForm = () => {
      const m = msgBox(); const name = el('input', { type: 'text', maxlength: 80, required: true, placeholder: 'Full name' }), email = el('input', { type: 'email', required: true, placeholder: 'member@gmail.com' }), phone = el('input', { type: 'tel', placeholder: '98765 43210 (optional)' });
      const tp = tabPicker([]); const go2 = el('button', { class: 'btn', type: 'submit' }, 'Create member');
      const f = el('form', { class: 'item', onsubmit: async (e) => {
        e.preventDefault(); go2.disabled = true; m.set('Creating…');
        try { await callMembers({ action: 'create', name: name.value, email: email.value, phone: phone.value, tabs: tp.get() }); renderMembers(); toast('Member created. They can sign in now.'); }
        catch (er) { m.set(er.message, 'err'); go2.disabled = false; }
      } }, el('h2', { style: 'margin:0 0 10px' }, 'Add a member'), el('div', { class: 'cols' }, el('div', {}, el('label', {}, 'Name'), name), el('div', {}, el('label', {}, 'Email'), email), el('div', {}, el('label', {}, 'Mobile number (with country code, optional)'), phone)),
        tp.wrap, el('p', { class: 'meta' }, 'The member signs in at this admin page by entering their email or number and the code they receive. No password is needed. Phone codes work once an SMS service is connected.'), el('div', { class: 'row', style: 'margin-top:12px' }, go2, el('button', { class: 'btn ghost', type: 'button', onclick: () => f.remove() }, 'Cancel')), m);
      return f;
    };
    const card = (r) => {
      const owner = r.role === 'owner'; const m = msgBox();
      const name = el('input', { type: 'text', maxlength: 80, value: r.name || '', disabled: owner }), phone = el('input', { type: 'tel', value: r.phone || '', disabled: owner, placeholder: 'Country code + number' });
      const tp = tabPicker(r.tabs || []); const act = el('input', { type: 'checkbox', checked: r.active, disabled: owner, id: 'ac' + Math.random().toString(36).slice(2, 7) });
      const save = el('button', { class: 'btn', type: 'submit' }, 'Save changes');
      const rm = el('button', { class: 'btn danger', type: 'button', onclick: async () => {
        if (!confirm('Remove ' + (r.name || r.email) + '? Their sign-in account is deleted and they lose access immediately.')) return;
        try { await callMembers({ action: 'remove', email: r.email }); renderMembers(); toast('Member removed.'); } catch (er) { m.set(er.message, 'err'); }
      } }, 'Remove member');
      const form = el('form', { class: 'pform', onsubmit: async (e) => {
        e.preventDefault(); save.disabled = true; m.set('Saving…');
        try { await callMembers({ action: 'update', email: r.email, name: name.value, phone: phone.value, tabs: tp.get(), active: act.checked }); m.set('Saved ✓', 'ok'); toast('Member updated.'); }
        catch (er) { m.set(er.message, 'err'); } save.disabled = false;
      } }, el('div', { class: 'cols' }, el('div', {}, el('label', {}, 'Name'), name), el('div', {}, el('label', {}, 'Email (sign-in)'), el('input', { type: 'text', value: r.email, disabled: true })), el('div', {}, el('label', {}, 'Mobile number'), phone)),
        owner ? el('p', { class: 'meta' }, 'The owner can open everything and cannot be changed here.') : [tp.wrap, el('label', { class: 'check', for: act.id }, act, 'Active (untick to block sign-in without deleting)'), el('div', { class: 'row', style: 'margin-top:14px' }, save, rm)], m);
      const tabsTxt = owner ? 'Everything' : (r.tabs || []).length ? (r.tabs || []).map((t) => label[t] || t).join(', ') : 'No sections yet';
      return el('details', { class: 'item pcard' + (r.active ? '' : ' off') }, el('summary', {}, el('div', { class: 'ph' },
        el('div', { class: 'ph-main' }, el('strong', {}, (r.name || r.email) + (owner ? ' (you)' : '')), el('span', { class: 'meta' }, r.email + (r.phone ? ' · +' + r.phone : ''))),
        el('div', { class: 'ph-prog' }, el('span', { class: 'meta' }, tabsTxt), el('br'), el('span', { class: 'meta' }, 'Last sign-in: ' + when(r.last_sign_in))),
        el('div', { class: 'ph-tags' }, el('span', { class: 'pill ' + (owner ? 'ok' : 'st-in_progress') }, owner ? 'Owner' : 'Member'), r.active ? null : el('span', { class: 'pill draft' }, 'Blocked')))), form);
    };
    const list = el('div', {}, data.members.map(card)); const holder = el('div', {});
    const add = el('button', { class: 'btn', onclick: () => { if (!holder.firstChild) holder.append(addForm()); } }, 'Add member');
    put(header('Members', 'Invite people to help with the site and choose exactly which sections they can open. They sign in with a one-time code sent to their email or phone. Hidden sections are blocked in the database too, not only hidden from the menu.', add), holder, list, m0);
  }

  /* ---------- client portals (private status page per client) ---------- */
  const PORTAL_CLIENTS = { byLabel: {}, byId: {}, labels: ['(not linked to a client)'] };
  const PORTALS = { table: 'portals', title: 'Client portals', blurb: 'One private page per client with progress, milestones, files and approvals. Share the private link only with that client. A portal stays hidden until it is published.', add: 'New portal', order: [['created_at', false]],
    blank: { title: '', client_name: '', status: 'planning', progress: 0, summary: '', milestones: [], updates: [], files: [], approvals: [], show_invoices: true, published: false },
    label: (r) => r.title || 'New portal', required: ['title'],
    async load(rows) {
      const { data } = await sb.from('clients').select('id,name,company').is('deleted_at', null).order('name');
      PORTAL_CLIENTS.byLabel = {}; PORTAL_CLIENTS.byId = {}; PORTAL_CLIENTS.labels = ['(not linked to a client)'];
      (data || []).forEach((c) => { const l = c.name + (c.company ? ' · ' + c.company : '') + ' [' + c.id.slice(0, 4) + ']'; PORTAL_CLIENTS.labels.push(l); PORTAL_CLIENTS.byLabel[l] = c.id; PORTAL_CLIENTS.byId[c.id] = l; });
      rows.forEach((r) => { r.client_label = PORTAL_CLIENTS.byId[r.client_id] || PORTAL_CLIENTS.labels[0]; });
    },
    prep(rec) {
      rec.client_id = PORTAL_CLIENTS.byLabel[rec.client_label] || null; delete rec.client_label;
      rec.progress = Math.max(0, Math.min(100, Math.round(Number(rec.progress) || 0)));
      rec.approvals = (rec.approvals || []).map((a) => ({ ...a, id: (a.id || '').trim() || 'a' + Math.random().toString(36).slice(2, 9), status: a.status || 'waiting' }));
      rec.milestones = (rec.milestones || []).map((m) => ({ ...m, done: m.done === true || m.done === 'true' }));
      ['summary', 'client_name'].forEach((k) => { if (rec[k] === '') rec[k] = null; });
    },
    extra(row) {
      if (!row.token) return el('p', { class: 'meta', style: 'margin-top:10px' }, 'Save once to get the private link.');
      const url = location.origin + '/portal?t=' + row.token;
      const b = el('button', { class: 'btn ghost sm', type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(url); b.textContent = 'Copied ✓'; } catch (e) { prompt('Copy this private link:', url); } } }, 'Copy private link');
      return el('div', { class: 'row', style: 'margin-top:12px' }, b, el('a', { class: 'btn ghost sm', href: url, target: '_blank', rel: 'noopener' }, 'Open portal'));
    },
    sections: [
      { h: 'Project', f: ['title', 'client_name', 'client_label', 'status', 'progress', 'summary'], wide: ['summary'] },
      { h: 'Milestones', hint: 'The steps the client sees on their timeline. Tick Done as each one finishes.', f: ['milestones'] },
      { h: 'Updates', hint: 'Short progress notes, newest first. Write them for the client, in plain words.', f: ['updates'] },
      { h: 'Files and links', f: ['files'] },
      { h: 'Client approvals', hint: 'Things the client answers from their private page. Their reply appears here after they respond.', f: ['approvals'] },
      { h: 'Visibility', f: ['show_invoices', 'published'] }],
    head(r) {
      const ST = { planning: 'Planning', in_progress: 'In progress', review: 'In review', delivered: 'Delivered', paused: 'Paused' };
      const ms = r.milestones || [], ap = r.approvals || [], wait = ap.filter((a) => (a.status || 'waiting') === 'waiting').length, pr = Math.max(0, Math.min(100, Number(r.progress) || 0));
      const bits = [ms.length ? ms.filter((m) => m.done === true || m.done === 'true').length + ' of ' + ms.length + ' milestones' : 'No milestones yet', (r.files || []).length + ' file' + ((r.files || []).length === 1 ? '' : 's')];
      return el('div', { class: 'ph' },
        el('div', { class: 'ph-main' }, el('strong', {}, r.title || 'New portal'), el('span', { class: 'meta' }, r.client_name ? 'Prepared for ' + r.client_name : 'No client name yet')),
        el('div', { class: 'ph-prog', title: pr + '% complete' }, el('div', { class: 'bar' }, el('i', { style: 'width:' + pr + '%' })), el('span', { class: 'meta' }, pr + '% · ' + bits.join(' · '))),
        el('div', { class: 'ph-tags' }, el('span', { class: 'pill st-' + (r.status || 'planning') }, ST[r.status] || 'Planning'), wait ? el('span', { class: 'pill warn' }, wait + ' awaiting reply') : null, el('span', { class: 'pill ' + (r.published ? 'ok' : 'draft') }, r.published ? 'Published' : 'Draft')));
    },
    bar(rows) {
      const pub = rows.filter((r) => r.published).length, wait = rows.reduce((n, r) => n + (r.approvals || []).filter((a) => (a.status || 'waiting') === 'waiting').length, 0), act = rows.filter((r) => r.status === 'in_progress' || r.status === 'review').length;
      const st = (n, l) => el('div', { class: 'pstat' }, el('b', {}, String(n)), el('span', {}, l));
      return el('div', { class: 'pstats' }, st(rows.length, 'Portals'), st(act, 'Active projects'), st(pub, 'Published'), st(wait, 'Approvals waiting'));
    },
    fields: [
      { n: 'title', l: 'Project title (the client sees this)', max: 160 }, { n: 'client_name', l: 'Client name ("Prepared for")', max: 120 },
      { n: 'client_label', t: 'select', l: 'Link to a client (shows their invoices)', get opts() { return PORTAL_CLIENTS.labels; } },
      { n: 'status', t: 'select', l: 'Status', opts: [['planning', 'Planning'], ['in_progress', 'In progress'], ['review', 'In review'], ['delivered', 'Delivered'], ['paused', 'Paused']] }, { n: 'progress', t: 'number', l: 'Progress (0 to 100 %)' },
      { n: 'summary', t: 'area', l: 'Short summary for the client', max: 1000 },
      { n: 'milestones', t: 'list', l: 'Milestones', add: 'Add milestone', max: 30, sub: [{ n: 'title', l: 'Milestone', max: 120 }, { n: 'date', t: 'date', l: 'Target date' }, { n: 'done', t: 'check', l: 'Done' }] },
      { n: 'updates', t: 'list', l: 'Updates (newest first)', add: 'Add update', max: 60, sub: [{ n: 'date', t: 'date', l: 'Date' }, { n: 'text', t: 'area', l: 'What happened', max: 500 }] },
      { n: 'files', t: 'list', l: 'Files and links', add: 'Add file', max: 30, sub: [{ n: 'name', l: 'Name', max: 120 }, { n: 'url', t: 'url', l: 'Link (Drive, Figma, upload URL…)' }] },
      { n: 'approvals', t: 'list', l: 'Things for the client to approve', add: 'Add approval request', max: 20, sub: [{ n: 'title', l: 'What needs approval', max: 160 }, { n: 'status', t: 'select', l: 'Status', opts: [['waiting', 'Waiting for client'], ['approved', 'Approved'], ['changes', 'Changes requested']] }, { n: 'note', t: 'area', l: 'Client note (their reply)', max: 500, rows: 2 }, { n: 'id', t: 'hidden' }] },
      { n: 'show_invoices', t: 'check', l: 'Show this client\'s sent and paid invoices' }, { n: 'published', t: 'check', l: 'Published (link works)' }] };

  /* ---------- testimonials + updates (generic list editor) ---------- */
  const TESTI = { table: 'testimonials', title: 'Testimonials', blurb: 'Only add real feedback from real people, with their permission. Published ones appear on the home and Studio pages.', add: 'Add testimonial', order: [['sort', true], ['created_at', false]], blank: { name: '', role: '', company: '', quote: '', image_url: '', published: false, sort: 0 }, label: (r) => r.name || 'New testimonial', fields: [
    { n: 'name', l: 'Name', max: 120 }, { n: 'role', l: 'Role', max: 160 }, { n: 'company', l: 'Company', max: 160 }, { n: 'quote', t: 'area', l: 'What they said', max: 1200 },
    { n: 'image_url', t: 'image', l: 'Photo (optional)' }, { n: 'sort', t: 'number', l: 'Order (smaller shows first)' }, { n: 'published', t: 'check', l: 'Published on the site' }], required: ['name', 'quote'] };
  const UPD = { table: 'updates', title: 'Updates', blurb: 'Short news for the home page: a launch, a new case study, a certification. Pinned updates stay on top.', add: 'Add update', order: [['pinned', false], ['happened_on', false]], blank: { happened_on: new Date().toISOString().slice(0, 10), title: '', body: '', link: '', published: false, pinned: false }, label: (r) => r.title || 'New update', fields: [
    { n: 'happened_on', t: 'date', l: 'Date' }, { n: 'title', l: 'Title', max: 160 }, { n: 'body', t: 'area', l: 'Details (optional)', max: 1000 }, { n: 'link', t: 'url', l: 'Link (optional)' },
    { n: 'pinned', t: 'check', l: 'Pin to top' }, { n: 'published', t: 'check', l: 'Published on the site' }], required: ['title'] };

  const POSTS = { table: 'posts', title: 'Blog posts', blurb: 'Write articles that bring visitors from Google. Each published post shows on the Blog page at once. Within an hour it also gets a fixed page at /blog/your-address, which Google reads faster. Text you have not saved is kept on this device. In the article body: a blank line starts a new paragraph, "## " makes a heading, "### " a smaller heading, lines starting with "- " make a bullet list, lines starting with "1. " a numbered list, **bold** makes bold text and [text](https://link) makes a link. Aim for 800+ words that really help the reader.', add: 'Add post', order: [['published_on', false], ['created_at', false]],
    blank: { slug: '', title: '', excerpt: '', body: '', cover_url: '', category: '', tags: [], meta_title: '', published_on: new Date().toISOString().slice(0, 10), published: false }, label: (r) => r.title || 'New post', required: ['slug', 'title', 'excerpt', 'body'], fields: [
    { n: 'title', l: 'Title (shown on the page)', max: 160 }, { n: 'slug', l: 'Page address (lowercase letters, numbers, dashes)', max: 80, p: 'website-cost-in-india' },
    { n: 'excerpt', t: 'area', l: 'Summary for Google and the blog list (120 to 160 characters works best)', max: 320 }, { n: 'meta_title', l: 'Google title (optional, max 60 characters; leave empty to use the title)', max: 70 },
    { n: 'body', t: 'area', l: 'Article', max: 60000, rows: 24 }, { n: 'cover_url', t: 'image', l: 'Cover image (optional)' }, { n: 'category', l: 'Category (e.g. SEO, Automation)', max: 60 },
    { n: 'tags', t: 'lines', l: 'Tags (one per line)' }, { n: 'published_on', t: 'date', l: 'Publish date' }, { n: 'publish_at', t: 'when', l: 'Show it later (optional): day and time' }, { n: 'published', t: 'check', l: 'Published (visible on the site, or from the time above)' }], state: (r) => window.MKTools.when(r) };
  const CASES = { table: 'case_studies', title: 'Case studies', blurb: 'Write a project once and it gets its own page at /case?s=your-slug. Published ones can be linked from anywhere. Use a blank line between paragraphs and start a line with ## for a heading.', add: 'Add case study', order: [['sort', true], ['created_at', false]],
    blank: { slug: '', title: '', summary: '', result: '', body: '', cover_url: '', tags: [], published: false, sort: 0 }, label: (r) => r.title || 'New case study', required: ['slug', 'title'], fields: [
    { n: 'title', l: 'Title', max: 160 }, { n: 'slug', l: 'Page address (lowercase letters, numbers, dashes)', max: 60, p: 'my-project' }, { n: 'summary', t: 'area', l: 'One-paragraph summary', max: 400 }, { n: 'result', l: 'Result in one line (optional)', max: 200, p: 'On-page SEO score from about 45% to about 95%' },
    { n: 'body', t: 'area', l: 'Full write-up', max: 20000 }, { n: 'cover_url', t: 'image', l: 'Cover image (optional)' }, { n: 'tags', t: 'lines', l: 'Tags (one per line)' }, { n: 'sort', t: 'number', l: 'Order (smaller shows first)' }, { n: 'published', t: 'check', l: 'Published' }] };

  async function crud(C) {
    let q = sb.from(C.table).select('*'); C.order.forEach(([c, asc]) => (q = q.order(c, { ascending: asc })));
    const { data, error } = await q;
    if (error) return view().replaceChildren(header(C.title), el('p', { class: 'empty' }, error.message));
    if (C.load) await C.load(data);
    const list = el('div', {});
    const addBtn = el('button', { class: 'btn', onclick: () => list.prepend(card({ ...C.blank, __new: true })) }, C.add);
    function card(row) {
      const fs = C.fields.map((f) => ({ f, c: field(f, row[f.n]) })); const m = msgBox();
      const wrap = el('form', { class: C.head ? 'pform' : 'item' + (row.published ? '' : ' off') });
      const byName = {}; fs.forEach(({ f, c }) => (byName[f.n] = c));
      const root = C.head ? el('details', { class: 'item pcard' + (row.published ? '' : ' off'), open: !!row.__new }) : wrap;
      const save = el('button', { class: 'btn', type: 'submit' }, 'Save');
      const del = el('button', { class: 'btn danger', type: 'button', onclick: async () => {
        if (row.__new) return root.remove();
        if (!confirm('Delete "' + C.label(row) + '"? This cannot be undone.')) return;
        const { error: er } = await sb.from(C.table).delete().eq('id', row.id);
        if (er) m.set(er.message, 'err'); else root.remove();
      } }, row.__new ? 'Discard' : 'Delete');
      wrap.addEventListener('submit', async (e) => {
        e.preventDefault(); save.disabled = true;
        try {
          const rec = {}; fs.forEach(({ f, c }) => (rec[f.n] = c.get()));
          for (const r of C.required) if (!rec[r]) throw new Error('Please fill in: ' + C.fields.find((f) => f.n === r).l);
          if (C.table === 'posts') { rec.slug = String(rec.slug).toLowerCase().trim(); if (!/^[a-z0-9][a-z0-9-]{2,80}$/.test(rec.slug)) throw new Error('Page address: 3 to 80 lowercase letters, numbers or dashes.'); rec.tags = (rec.tags || []).map((t) => String(t).trim()).filter(Boolean).slice(0, 8); if (!rec.published_on) rec.published_on = new Date().toISOString().slice(0, 10); }
          if (C.table === 'case_studies') { rec.slug = String(rec.slug).toLowerCase().trim(); if (!/^[a-z0-9][a-z0-9-]{2,60}$/.test(rec.slug)) throw new Error('Page address: 3 to 60 lowercase letters, numbers or dashes.'); rec.tags = (rec.tags || []).map((t) => String(t).trim()).filter(Boolean).slice(0, 8); }
          if (C.prep) C.prep(rec);
          ['role', 'company', 'image_url', 'body', 'link', 'summary', 'result', 'cover_url', 'category', 'meta_title'].forEach((k) => { if (k in rec && rec[k] === '') rec[k] = null; });
          const res = row.__new ? await sb.from(C.table).insert(rec).select().single() : await sb.from(C.table).update(rec).eq('id', row.id).select().single();
          if (res.error) throw res.error; wrap.dispatchEvent(new Event('mk:saved'));
          const nc = card(res.data); if (C.head) nc.open = true; root.replaceWith(nc);
        } catch (er) { m.set(er.message, 'err'); save.disabled = false; }
      });
      const body = C.sections ? C.sections.map((sc) => el('fieldset', { class: 'sec' }, el('legend', {}, sc.h), sc.hint ? el('p', { class: 'sub' }, sc.hint) : null,
        el('div', { class: 'cols' }, sc.f.map((n) => { const w = byName[n].wrap; if ((sc.wide || []).includes(n)) w.style.gridColumn = '1 / -1'; return w; })))) : [el('div', { class: 'cols' }, fs.map(({ c }) => c.wrap))];
      const sched = C.state && C.state(row); if (sched) wrap.prepend(el('p', { class: 'note', style: 'margin:0 0 12px' }, sched));
      wrap.append(...[...body, C.table === 'posts' ? window.MKTools.postPanel(tctx('posts'), wrap, byName, row) : null, C.extra ? C.extra(row) : null, el('div', { class: 'row', style: 'margin-top:14px' }, save, del), m].filter(Boolean));
      if (window.MKGrowth && (C.table === 'posts' || C.table === 'case_studies')) {
        const a = window.MKGrowth.autosave(el, wrap, C.table + ':' + (row.id || 'new'), fs, (v) => { const nc = card(Object.assign({}, row, v)); root.replaceWith(nc); nc.dispatchEvent(new Event('input')); });
        save.after(a.note); wrap.addEventListener('mk:saved', a.drop);
      }
      if (!C.head) return wrap;
      root.append(el('summary', {}, C.head(row)), wrap); return root;
    }
    data.forEach((r) => list.append(card(r)));
    view().replaceChildren(...[header(C.title, C.blurb, addBtn), C.bar ? C.bar(data) : null, list.children.length ? list : el('p', { class: 'empty' }, 'Nothing here yet. Click "' + C.add + '" to start.')].filter(Boolean));
    if (!list.children.length) { view().append(list); }
  }

  const put = (...k) => view().replaceChildren(...k.flat().filter((x) => x != null));
  /* ---------- calls (bookings) ---------- */
  async function renderBookings() {
    const { data, error } = await sb.from('bookings').select('*').order('slot', { ascending: true }).limit(300);
    if (error) return put(header('Calls'), el('p', { class: 'empty' }, error.message));
    const now = Date.now(), up = data.filter((b) => b.status === 'confirmed' && new Date(b.slot) > now), past = data.filter((b) => !up.includes(b)).reverse();
    const when = (b) => new Date(b.slot).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) + ' IST';
    const row = (b) => { const st = el('select', { 'aria-label': 'Call status', onchange: async (e) => { const { error: er } = await sb.from('bookings').update({ status: e.target.value }).eq('id', b.id); if (er) alert(er.message); else renderBookings(); } }, ['confirmed', 'done', 'cancelled'].map((x) => el('option', { value: x }, x))); st.value = b.status;
      return el('div', { class: 'item' }, el('div', { class: 'lead-top' }, el('div', {}, el('h3', {}, when(b)), el('div', { class: 'meta' }, b.name + ' · ' + b.email)), st), b.note ? el('div', { class: 'msgtext' }, b.note) : null,
        el('div', { class: 'row' }, el('a', { class: 'btn ghost sm', href: 'mailto:' + b.email + '?subject=' + encodeURIComponent('Our call on ' + when(b)) }, 'Email'))); };
    put(header('Calls', 'Calls booked on the /book page. Cancelling frees the slot. Change the hours under Site content.', el('a', { class: 'btn ghost sm', href: 'book.html', target: '_blank', rel: 'noopener' }, 'Open /book')),
      el('h2', { style: 'margin:8px 0' }, 'Upcoming (' + up.length + ')'), up.length ? up.map(row) : el('p', { class: 'empty' }, 'No upcoming calls.'),
      el('h2', { style: 'margin:22px 0 8px' }, 'Past and cancelled'), past.length ? past.slice(0, 40).map(row) : el('p', { class: 'empty' }, 'Nothing yet.'));
  }

  /* ---------- activity log ---------- */
  async function renderActivity() {
    const { data, error } = await sb.from('activity_log').select('*').order('at', { ascending: false }).limit(150);
    if (error) return put(header('Activity'), el('p', { class: 'empty' }, error.message));
    const names = { leads: 'enquiry', clients: 'client', invoices: 'invoice', site_settings: 'setting', testimonials: 'testimonial', updates: 'update', bookings: 'call', case_studies: 'case study', digest: 'weekly summary' };
    put(header('Activity', 'Who changed what, newest first. Visitors show as "visitor".', el('button', { class: 'btn ghost sm', onclick: renderActivity }, 'Refresh')),
      data.length ? el('ul', { class: 'list act' }, data.map((a) => { const sm = a.summary || {}; return el('li', {}, el('span', {}, el('b', {}, a.actor + ' '), a.action + ' ' + (names[a.tbl] || a.tbl) + (sm.label ? ' “' + sm.label + '”' : '') + (a.action === 'update' && sm.changed && sm.changed.length ? ' (' + sm.changed.join(', ') + ')' : '')), el('span', { class: 'meta' }, fmt(a.at))); })) : el('p', { class: 'empty' }, 'Nothing yet.'));
  }

  /* ---------- trash ---------- */
  async function renderTrash() {
    const [{ data: ls, error }, { data: cs }] = await Promise.all([sb.from('leads').select('id,name,email,service,deleted_at').not('deleted_at', 'is', null).order('deleted_at', { ascending: false }), sb.from('clients').select('id,name,email,project,deleted_at').not('deleted_at', 'is', null).order('deleted_at', { ascending: false })]);
    if (error) return put(header('Trash'), el('p', { class: 'empty' }, error.message));
    const item = (tbl, r, sub) => el('div', { class: 'item' }, el('div', { class: 'lead-top' }, el('div', {}, el('h3', {}, r.name), el('div', { class: 'meta' }, r.email + ' · ' + (sub || '') + ' · deleted ' + fmt(r.deleted_at))),
      el('div', { class: 'row' }, el('button', { class: 'btn sm', onclick: async () => { const { error: er } = await sb.from(tbl).update({ deleted_at: null }).eq('id', r.id); if (er) alert(er.message); else renderTrash(); } }, 'Restore'),
        el('button', { class: 'btn danger sm', onclick: async () => { if (!confirm('Delete "' + r.name + '" forever? This cannot be undone.')) return; const { error: er } = await sb.from(tbl).delete().eq('id', r.id); if (er) alert(er.message); else renderTrash(); } }, 'Delete forever'))));
    put(header('Trash', 'Deleted enquiries and clients stay here for 30 days, then are removed automatically.'),
      el('h2', { style: 'margin:8px 0' }, 'Enquiries (' + (ls || []).length + ')'), (ls || []).length ? ls.map((r) => item('leads', r, r.service)) : el('p', { class: 'empty' }, 'Empty.'),
      el('h2', { style: 'margin:22px 0 8px' }, 'Clients (' + (cs || []).length + ')'), (cs || []).length ? cs.map((r) => item('clients', r, r.project)) : el('p', { class: 'empty' }, 'Empty.'));
  }

  /* ---------- search everything ---------- */
  function openSearch() {
    if (document.querySelector('dialog.search')) return;
    const dlg = el('dialog', { class: 'modal search' }); const out = el('div', { class: 'results' });
    const inp = el('input', { type: 'text', inputmode: 'search', placeholder: 'Search enquiries, clients and invoices…', 'aria-label': 'Search', maxlength: 80 });
    let t; inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(run, 200); });
    async function run() {
      const q = inp.value.trim().replace(/[%,()*\\]/g, ' ').slice(0, 60); if (q.length < 2) return out.replaceChildren(el('p', { class: 'empty small' }, 'Type at least 2 letters.'));
      const like = '%' + q + '%';
      const [a, b, c] = await Promise.all([
        sb.from('leads').select('*').is('deleted_at', null).or('name.ilike.' + like + ',email.ilike.' + like + ',message.ilike.' + like + ',service.ilike.' + like).limit(8),
        sb.from('clients').select('id,name,email,project').is('deleted_at', null).or('name.ilike.' + like + ',email.ilike.' + like + ',company.ilike.' + like + ',project.ilike.' + like).limit(8),
        sb.from('invoices').select('id,title,amount,currency,status').ilike('title', like).limit(6)]);
      const rows = [];
      (a.data || []).forEach((l) => rows.push(['Enquiry', l.name + ' · ' + (l.service || l.email), async () => { dlg.close(); await go('leads'); openLead(state.leads.find((x) => x.id === l.id) || l); }]));
      (b.data || []).forEach((x) => rows.push(['Client', x.name + ' · ' + (x.project || x.email), () => { dlg.close(); go('clients'); }]));
      (c.data || []).forEach((i) => rows.push(['Invoice', i.title + ' · ' + money(i.amount, i.currency) + ' · ' + i.status, () => { dlg.close(); go('clients'); }]));
      out.replaceChildren(...(rows.length ? rows.map(([k, txt, fn]) => el('button', { type: 'button', class: 'hit', onclick: fn }, el('span', { class: 'tag' }, k), ' ' + txt)) : [el('p', { class: 'empty small' }, 'No matches.')]));
    }
    dlg.append(el('div', { class: 'lead-top' }, inp, el('button', { class: 'btn ghost sm', type: 'button', onclick: () => dlg.close() }, 'Close')), out);
    dlg.addEventListener('close', () => dlg.remove()); document.body.append(dlg); dlg.showModal(); inp.focus();
  }
  document.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && state.user) { e.preventDefault(); openSearch(); } });

  /* ---------- quote / invoice documents (print to PDF) ---------- */
  function printDoc(kind, d) {
    const w = window.open('', '_blank'); if (!w) return alert('Please allow pop-ups to create the PDF.');
    const doc = w.document, today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    const num = (kind === 'Quote' ? 'Q-' : 'INV-') + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + String(d.id || Math.random().toString(36).slice(2, 6)).slice(0, 4).toUpperCase();
    doc.title = kind + ' ' + num;
    const st = doc.createElement('style'); st.textContent = '@page{margin:18mm}body{font:15px/1.6 Georgia,serif;color:#181510;max-width:760px;margin:40px auto;padding:0 20px}h1{font-size:34px;margin:0}small,.m{color:#625a4c;font:13px Arial,sans-serif}table{width:100%;border-collapse:collapse;margin:26px 0;font:14px Arial,sans-serif}td,th{padding:10px 8px;border-bottom:1px solid #e3dccd;text-align:left}th{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#625a4c}td.r,th.r{text-align:right}.tot{font:700 20px Arial,sans-serif;text-align:right;margin:8px 0 28px}.bar{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #9a4b24;padding-bottom:16px;margin-bottom:24px}.btn{font:14px Arial;padding:8px 14px;border:1px solid #9a4b24;background:#9a4b24;color:#fff;border-radius:8px;cursor:pointer}@media print{.noprint{display:none}}';
    doc.head.append(st);
    const h = (tag, txt, cls) => { const n = doc.createElement(tag); if (cls) n.className = cls; n.textContent = txt; return n; };
    const wrap = doc.createElement('div');
    const bar = doc.createElement('div'); bar.className = 'bar';
    const left = doc.createElement('div'); left.append(h('h1', 'marketerr.'), h('small', 'Digital systems · Delhi, India · demonicspirit888@gmail.com'));
    const right = doc.createElement('div'); right.style.textAlign = 'right'; right.append(h('h1', kind.toUpperCase()), h('small', num + ' · ' + today)); bar.append(left, right);
    const to = doc.createElement('p'); to.append(h('small', 'PREPARED FOR'), doc.createElement('br'), document.createTextNode(d.client.name + (d.client.company ? ', ' + d.client.company : '')), doc.createElement('br'), h('small', d.client.email || ''));
    const tbl = doc.createElement('table'); const head = doc.createElement('tr'); head.append(h('th', 'Description'), h('th', 'Amount', 'r')); tbl.append(head);
    const lines = (d.lines && d.lines.length ? d.lines : [d.title]).filter(Boolean);
    lines.forEach((ln, i) => { const r = doc.createElement('tr'); r.append(h('td', ln), h('td', i === 0 ? money(d.amount, d.currency) : '', 'r')); tbl.append(r); });
    const total = h('div', 'Total: ' + money(d.amount, d.currency), 'tot');
    wrap.append(bar, to, tbl, total);
    if (kind === 'Invoice') wrap.append(h('p', (d.due ? 'Due on ' + d.due + '. ' : '') + 'Status: ' + (d.status || 'sent') + '. Please ask for payment details by email.', 'm'));
    else wrap.append(h('p', 'This quote is valid for ' + (d.valid || 14) + ' days from ' + today + '. Work starts after written confirmation.' + (d.notes ? ' ' + d.notes : ''), 'm'));
    const pb = h('button', 'Print or save as PDF', 'btn noprint'); pb.onclick = () => w.print(); wrap.append(pb);
    doc.body.append(wrap); w.focus();
  }
  function quoteDialog(l) {
    const dlg = el('dialog', { class: 'modal' });
    const title = el('input', { type: 'text', value: (l.service || 'Project') + ' for ' + l.name, maxlength: 160 }), amount = el('input', { type: 'number', min: 0, step: 100, placeholder: 'Amount' }), cur = el('select', {}, ['INR', 'EUR', 'USD', 'GBP', 'AED'].map((c) => el('option', { value: c }, c))),
      scope = el('textarea', { placeholder: 'What is included (one item per line)', rows: 5, maxlength: 1500 }), valid = el('input', { type: 'number', min: 1, max: 90, value: 14 }), notes = el('input', { type: 'text', maxlength: 200, placeholder: 'Extra note (optional)' });
    const go2 = el('button', { class: 'btn', type: 'button', onclick: () => { if (!(Number(amount.value) > 0)) return alert('Enter an amount.'); dlg.close(); printDoc('Quote', { client: { name: l.name, email: l.email }, title: title.value, lines: [title.value, ...scope.value.split('\n').map((x) => x.trim()).filter(Boolean).map((x) => '• ' + x)], amount: Number(amount.value), currency: cur.value, valid: Number(valid.value) || 14, notes: notes.value, id: l.id }); } }, 'Create quote');
    dlg.append(el('div', { class: 'lead-top' }, el('h2', {}, 'Quote for ' + l.name), el('button', { class: 'btn ghost sm', type: 'button', onclick: () => dlg.close() }, 'Close')),
      el('label', {}, 'Title'), title, el('div', { class: 'cols' }, el('div', {}, el('label', {}, 'Amount'), amount), el('div', {}, el('label', {}, 'Currency'), cur), el('div', {}, el('label', {}, 'Valid for (days)'), valid)),
      el('label', {}, 'Scope'), scope, el('label', {}, 'Note'), notes, el('div', { class: 'row', style: 'margin-top:14px' }, go2));
    dlg.addEventListener('close', () => dlg.remove()); document.body.append(dlg); dlg.showModal();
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
      el('div', { class: 'row' }, el('button', { class: 'btn ghost', onclick: () => sb.auth.signOut() }, 'Sign out'), el('button', { class: 'btn ghost', onclick: () => sb.auth.signOut({ scope: 'global' }) }, 'Sign out everywhere'))), form),
      window.MKTools.pushCard(tctx('account')), el('div', { class: 'card', style: 'margin-top:14px' }, el('h2', {}, 'Backup'), el('p', { class: 'sub' }, 'Downloads everything you manage here (site content, blog posts, case studies, testimonials, updates, enquiries, calls, clients, invoices) as one JSON file. Keep a copy somewhere safe, for example once a month.'), bm,
        el('div', { class: 'row', style: 'margin-top:12px' }, el('button', { class: 'btn', type: 'button', onclick: backupAll }, 'Download backup')),
        el('h3', { style: 'margin-top:20px' }, 'Restore from a backup'), el('p', { class: 'sub' }, 'Pick a backup file made here. You will see what it contains before anything changes. Site content, posts, case studies, testimonials and updates are put back as in the file. Enquiries, calls, clients and invoices are only added if missing, so nothing newer is overwritten. Nothing is deleted.'),
        (() => { const inp = el('input', { type: 'file', accept: 'application/json,.json', 'aria-label': 'Choose a backup file' }); inp.addEventListener('change', () => { if (inp.files[0]) restoreFrom(inp.files[0]); inp.value = ''; }); return inp; })(), rm,

        el('p', { class: 'sub', style: 'margin-top:12px' }, 'Live preview: the site opens in a new tab so you can check a change after saving. ', el('a', { href: './', target: '_blank', rel: 'noopener' }, 'Open the site'), '.')));
  }
  const bm = msgBox(), rm = msgBox();
  const RESTORE = { overwrite: [['site_settings', 'key'], ['posts', 'id'], ['case_studies', 'id'], ['testimonials', 'id'], ['updates', 'id']], addOnly: [['leads', 'id'], ['bookings', 'id'], ['clients', 'id'], ['invoices', 'id'], ['expenses', 'id']] };
  async function restoreFrom(file) {
    rm.set('Reading the file…');
    let j; try { j = JSON.parse(await file.text()); } catch (_) { return rm.set('That file is not valid JSON.', 'err'); }
    if (!j || typeof j !== 'object' || !j.tables || typeof j.tables !== 'object') return rm.set('That does not look like a backup from this admin (no tables found).', 'err');
    const known = RESTORE.overwrite.concat(RESTORE.addOnly), todo = known.filter(([t]) => Array.isArray(j.tables[t]) && j.tables[t].length);
    if (!todo.length) return rm.set('The file has no rows that can be restored.', 'err');
    const when = j.exported_at ? new Date(j.exported_at).toLocaleString('en-IN') : 'unknown date';
    const lines = todo.map(([t]) => '• ' + t + ': ' + j.tables[t].length + ' rows (' + (RESTORE.overwrite.some((x) => x[0] === t) ? 'restored as in the file' : 'added only if missing') + ')').join('\n');
    if (!confirm('Restore backup from ' + when + '?\n\n' + lines + '\n\nNothing is deleted. Continue?')) return rm.set('Cancelled. Nothing was changed.');
    const done = [], failed = [];
    for (const [t, pk] of todo) {
      const add = RESTORE.addOnly.some((x) => x[0] === t), rows = j.tables[t]; let bad = false;
      for (let i = 0; i < rows.length; i += 200) {
        const { error } = await sb.from(t).upsert(rows.slice(i, i + 200), { onConflict: pk, ignoreDuplicates: add });
        if (error) { failed.push(t + ' (' + error.message + ')'); bad = true; break; }
      }
      if (!bad) done.push(t);
    }
    Object.keys(TAB_CACHE).forEach((k) => delete TAB_CACHE[k]);
    rm.set((done.length ? 'Restored: ' + done.join(', ') + '. ' : '') + (failed.length ? 'Could not restore: ' + failed.join('; ') + '.' : 'Done.'), failed.length ? 'err' : 'ok');
  }

  async function backupAll() {
    bm.set('Collecting your data…');
    const tables = ['site_settings', 'posts', 'case_studies', 'testimonials', 'updates', 'leads', 'bookings', 'clients', 'invoices', 'expenses'], out = { exported_at: new Date().toISOString(), version: 1, tables: {} }, failed = [];
    for (const t of tables) { const { data, error } = await sb.from(t).select('*').limit(10000); if (error) failed.push(t); else out.tables[t] = data; }
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }), a = el('a', { href: URL.createObjectURL(blob), download: 'marketerr-backup-' + todayStr() + '.json' });
    document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    bm.set(failed.length ? 'Backup saved, but these could not be read: ' + failed.join(', ') + '.' : 'Backup downloaded (' + tables.length + ' tables).', failed.length ? 'err' : 'ok');
  }
})();
