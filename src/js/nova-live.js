/* Nova live AI: sends questions to the nova-chat edge function; falls back to the built-in local answers. */
(function () {
  'use strict';
  var form = document.getElementById('botForm'), input = document.getElementById('botInput'), box = document.getElementById('botMessages');
  var cfg = window.MARKETERR_SUPABASE || window.SUPABASE_CONFIG || {};
  var url = cfg.url || cfg.SUPABASE_URL || window.SUPABASE_URL;
  var key = cfg.key || cfg.anonKey || cfg.SUPABASE_ANON_KEY || window.SUPABASE_KEY;
  if (!form || !input || !box || !url) return;
  var endpoint = url.replace(/\/$/, '') + '/functions/v1/nova-chat';
  var history = [], busy = false, bot = document.getElementById('pageBot'), moodT;
  function mood(m, ms) { if (!bot) return; bot.dataset.mood = m; clearTimeout(moodT); if (ms) moodT = setTimeout(function () { bot.dataset.mood = 'happy'; }, ms); }
  try { history = JSON.parse(sessionStorage.getItem('nova:live') || '[]').slice(-8); } catch (_) {}


  /* ---------- languages: Nova answers in whatever language the visitor writes in ---------- */
  var UI = {
    en: ['Nova is thinking…', 'Ask Nova anything…', 'Live AI is busy right now. Here is what I know, or email demonicspirit888@gmail.com.'],
    hi: ['Nova सोच रही है…', 'Nova से कुछ भी पूछें…', 'अभी लाइव AI उपलब्ध नहीं है। मेरे पास जो जानकारी है वह नीचे है, या demonicspirit888@gmail.com पर ईमेल करें।'],
    es: ['Nova está pensando…', 'Pregunta lo que quieras a Nova…', 'La IA en vivo no está disponible ahora. Escribe a demonicspirit888@gmail.com.'],
    fr: ['Nova réfléchit…', 'Demandez ce que vous voulez à Nova…', "L'IA en direct est indisponible. Écrivez à demonicspirit888@gmail.com."],
    de: ['Nova denkt nach…', 'Frag Nova etwas…', 'Die Live-KI ist gerade nicht erreichbar. Schreib an demonicspirit888@gmail.com.'],
    pt: ['A Nova está pensando…', 'Pergunte qualquer coisa à Nova…', 'A IA ao vivo está indisponível. Escreva para demonicspirit888@gmail.com.'],
    ar: ['نوفا تفكر…', 'اسأل نوفا أي شيء…', 'الذكاء الاصطناعي غير متاح الآن. راسلنا على demonicspirit888@gmail.com.'],
    bn: ['Nova ভাবছে…', 'Nova-কে যেকোনো প্রশ্ন করুন…', 'লাইভ AI এখন পাওয়া যাচ্ছে না। demonicspirit888@gmail.com-এ ইমেল করুন।'],
    ur: ['Nova سوچ رہی ہے…', 'Nova سے کچھ بھی پوچھیں…', 'لائیو AI ابھی دستیاب نہیں۔ demonicspirit888@gmail.com پر ای میل کریں۔'],
    ru: ['Nova думает…', 'Спросите Nova о чём угодно…', 'Живой ИИ сейчас недоступен. Напишите на demonicspirit888@gmail.com.'],
    zh: ['Nova 正在思考…', '向 Nova 提问…', '在线 AI 暂时不可用。请发邮件至 demonicspirit888@gmail.com。'],
    ja: ['Nova が考えています…', 'Nova に何でも聞いてください…', 'ライブAIは現在利用できません。demonicspirit888@gmail.com までご連絡ください。'],
    id: ['Nova sedang berpikir…', 'Tanya apa saja ke Nova…', 'AI langsung sedang tidak tersedia. Email demonicspirit888@gmail.com.']
  };
  function detect(t) {
    var s = String(t || '');
    if (/[ऀ-ॿ]/.test(s)) return 'hi';
    if (/[ঀ-৿]/.test(s)) return 'bn';
    if (/[஀-௿]/.test(s)) return 'ta';
    if (/[ఀ-౿]/.test(s)) return 'te';
    if (/[઀-૿]/.test(s)) return 'gu';
    if (/[਀-੿]/.test(s)) return 'pa';
    if (/[ಀ-೿]/.test(s)) return 'kn';
    if (/[ഀ-ൿ]/.test(s)) return 'ml';
    if (/[぀-ヿ]/.test(s)) return 'ja';
    if (/[가-힯]/.test(s)) return 'ko';
    if (/[一-鿿]/.test(s)) return 'zh';
    if (/[؀-ۿ]/.test(s)) return /[ٹڈڑںھہے]/.test(s) ? 'ur' : 'ar';
    if (/[Ѐ-ӿ]/.test(s)) return 'ru';
    if (/[฀-๿]/.test(s)) return 'th';
    if (/[֐-׿]/.test(s)) return 'he';
    if (/[Ͱ-Ͽ]/.test(s)) return 'el';
    var w = ' ' + s.toLowerCase().replace(/[^a-zà-ÿñçãõß]+/g, ' ') + ' ', score = function (re) { return (w.match(re) || []).length; };
    var best = 'en', top = 1;
    [['es', /\s(el|la|los|las|una|que|por|para|cómo|como|qué|hola|gracias|precio|cuánto)\s/g], ['fr', /\s(le|les|des|une|est|pour|bonjour|merci|comment|quel|combien|vous|je)\s/g], ['de', /\s(der|die|das|und|ist|nicht|ich|wie|was|hallo|danke|preis|für)\s/g], ['pt', /\s(você|voce|uma|não|nao|para|obrigado|olá|ola|quanto|preço|como)\s/g], ['id', /\s(apa|yang|dan|untuk|bagaimana|berapa|terima|kasih|halo|saya|harga)\s/g], ['it', /\s(il|della|per|che|ciao|grazie|quanto|come|sono)\s/g], ['tr', /\s(bir|ve|için|nasıl|merhaba|teşekkürler|fiyat)\s/g]]
      .forEach(function (p) { var c = score(p[1]); if (c > top) { top = c; best = p[0]; } });
    return best;
  }
  var pageLang = (function () { var l = ((navigator.languages && navigator.languages[0]) || navigator.language || 'en').slice(0, 2).toLowerCase(); return UI[l] ? l : 'en'; })();
  var curLang = pageLang;
  function ui(i) { return (UI[curLang] || UI.en)[i]; }
  try { if (pageLang !== 'en') input.setAttribute('placeholder', UI[pageLang][1]); } catch (_) {}
  var HINT = '\n\n[Reply in the same language and script as the message above, even if it is not English, Hindi or Hinglish. Keep it short.]';

  function add(text, who) {
    var d = document.createElement('div'); d.className = 'bot-msg ' + who; d.textContent = text;
    box.appendChild(d); box.scrollTop = box.scrollHeight; return d;
  }
  function context() {
    var c = { path: location.pathname, title: document.title.slice(0, 140) };
    try {
      var h1 = document.querySelector('main h1, h1'); if (h1) c.h1 = h1.textContent.trim().replace(/\s+/g, ' ');
      c.headings = Array.prototype.slice.call(document.querySelectorAll('main h2, main h3')).slice(0, 14).map(function (h) { return h.textContent.trim().replace(/\s+/g, ' '); });
      var best = null, bd = 1e9, mid = innerHeight * 0.4;
      document.querySelectorAll('main section, main h2, section[id]').forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) { var d = Math.abs(r.top - mid); if (d < bd) { bd = d; best = el; } }
      });
      if (best) { var hh = best.matches('h2') ? best : best.querySelector('h1,h2,h3'); c.section = ((hh || best).textContent || '').trim().replace(/\s+/g, ' ').slice(0, 140); }
      var m = document.querySelector('main') || document.body, clone = m.cloneNode(true);
      clone.querySelectorAll('script,style,nav,footer,#botChat,.page-bot,.theme-dock,svg').forEach(function (n) { n.remove(); });
      c.excerpt = (clone.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 900);
    } catch (_) {}
    return c;
  }

  /* ---------- extras: related pages, book-a-call, returning visitors (all stored on the visitor's own device) ---------- */
  var KB = null, kbLoading = false;
  function loadKB() {
    if (KB || kbLoading) return; kbLoading = true;
    fetch('/nova-kb.json').then(function (r) { return r.ok ? r.json() : []; }).then(function (j) { KB = Array.isArray(j) ? j : []; }).catch(function () { KB = []; });
  }
  var STOP = ' the a an and or of to for in on is are do does you your me my i what how can with about it this that which who where when why be at as by from have has not tell show '.split(' ');
  function kbFind(q) {
    if (!KB || !KB.length) return [];
    var words = q.toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').split(/\s+/).filter(function (w) { return w.length > 2 && STOP.indexOf(w) < 0; });
    if (!words.length) return [];
    var cur = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
    return KB.map(function (p) {
      var hay = (p.t + ' ' + p.d + ' ' + p.u).toLowerCase(), sc = 0;
      words.forEach(function (w) { if (hay.indexOf(w) >= 0) sc += p.t.toLowerCase().indexOf(w) >= 0 ? 3 : 1; });
      return { p: p, sc: sc };
    }).filter(function (x) { return x.sc >= 3 && x.p.u !== cur && x.p.u !== '/'; }).sort(function (a, b) { return b.sc - a.sc; }).slice(0, 3).map(function (x) { return x.p; });
  }
  var BOOK = /\b(book|booking|schedule|appointment|meeting|call me|call back|free call|consult|discovery call|talk to (you|prince)|speak (to|with))\b/i;
  function chips(wait, q) {
    try {
      var items = [], seen = {};
      if (BOOK.test(q)) items.push({ u: '/book', t: 'Book a free call' });
      kbFind(q).forEach(function (p) { items.push({ u: p.u, t: p.t.length > 46 ? p.t.slice(0, 44) + '…' : p.t }); });
      items = items.filter(function (i) { if (seen[i.u]) return false; seen[i.u] = 1; return true; });
      if (!items.length) return;
      var row = document.createElement('div'); row.className = 'bot-links';
      items.forEach(function (i, n) { var a = document.createElement('a'); a.href = i.u; a.textContent = (n === 0 && i.u === '/book' ? '📅 ' : '→ ') + i.t; row.appendChild(a); });
      wait.insertAdjacentElement('afterend', row); box.scrollTop = box.scrollHeight;
    } catch (_) {}
  }
  var ME = { n: 0, last: 0, name: '' };
  try { ME = Object.assign(ME, JSON.parse(localStorage.getItem('nova:me') || '{}')); } catch (_) {}
  function meSave() { try { localStorage.setItem('nova:me', JSON.stringify(ME)); } catch (_) {} }
  function learnName(q) {
    var m = q.match(/\b(?:my name is|mera naam|call me|naam hai)\s+([A-Za-zÀ-ɏ]{2,20})/i);
    if (m) { ME.name = m[1].charAt(0).toUpperCase() + m[1].slice(1); meSave(); }
  }
  try {
    if (!sessionStorage.getItem('nova:seen')) {
      sessionStorage.setItem('nova:seen', '1'); var back = ME.n > 0; ME.n += 1; var gap = Date.now() - (ME.last || 0); ME.last = Date.now(); meSave();
      if (back && gap > 600000 && !history.length) {
        var g0 = box.querySelector('.bot-msg.bot'), hi = 'Welcome back' + (ME.name ? ', ' + ME.name : '') + '! ';
        if (g0) g0.textContent = hi + g0.textContent; else { var wb = document.createElement('div'); wb.className = 'bot-msg bot'; wb.textContent = hi + 'Ask me anything.'; box.appendChild(wb); }
      }
    }
  } catch (_) {}
  loadKB();

  function save() { try { sessionStorage.setItem('nova:live', JSON.stringify(history.slice(-8))); } catch (_) {} }
  function local(q) {
    try { if (window.NovaAI && typeof window.NovaAI.answer === 'function') return window.NovaAI.answer(q); } catch (_) {}
    return 'I can answer questions about marketerr’s work, skills and projects. You can also email demonicspirit888@gmail.com.';
  }
  function fb(q) { return curLang === 'en' ? local(q) : ui(2) + '\n\n' + local(q); }
  function renderBrain(wait, br) {
    try {
      if (br.links && br.links.length) { var row = document.createElement('div'); row.className = 'bot-links'; br.links.forEach(function (i) { var a = document.createElement('a'); a.href = i.u; a.textContent = '→ ' + i.t; row.appendChild(a); }); wait.insertAdjacentElement('afterend', row); wait = row; }
      if (br.chips && br.chips.length) { var c = document.createElement('div'); c.className = 'nb-chips'; br.chips.slice(0, 3).forEach(function (t) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-bot-q', t); b.textContent = t; c.appendChild(b); }); wait.insertAdjacentElement('afterend', c); }
      box.scrollTop = box.scrollHeight;
    } catch (_) {}
  }
  function deliver(wait, q, text, br) {
    wait.classList.remove('typing'); wait.textContent = text; say(text);
    history.push({ role: 'assistant', text: text }); save();
    if (br) renderBrain(wait, br); else chips(wait, q);
  }
  function offline(wait, q) {
    var P = window.NovaBrain && curLang === 'en' ? window.NovaBrain.fallback(q).catch(function () { return null; }) : Promise.resolve(null);
    return P.then(function (r) { if (r) return deliver(wait, q, r.text, r); var B = window.NovaBrain; if (B && curLang === 'en' && !B.personal(q)) { var u = B.unknown(q); return deliver(wait, q, u.text, u); } deliver(wait, q, fb(q)); });
  }
  function ask(q) {
    q = String(q || '').trim().slice(0, 500);
    if (!q || busy) return;
    busy = true; learnName(q);
    add(q, 'user');
    curLang = detect(q);
    mood('thinking');
    history.push({ role: 'user', text: q });
    var br = null; try { if (curLang === 'en' && window.NovaBrain) br = window.NovaBrain.pre(q); } catch (_) {}
    if (br) {
      var w0 = add(br.text, 'bot'); say(br.text); history.push({ role: 'assistant', text: br.text }); save(); renderBrain(w0, br);
      if (br.run) setTimeout(function () { try { br.run(); } catch (_) {} }, 250);
      busy = false; mood('speaking', 2600); box.scrollTop = box.scrollHeight; return;
    }
    var wait = add(ui(0), 'bot'); wait.classList.add('typing');
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 15000);
    var headers = { 'Content-Type': 'application/json' };
    if (key) headers.apikey = key;
    fetch(endpoint, { method: 'POST', headers: headers, signal: ctl.signal, body: JSON.stringify({ lang: curLang, messages: history.map(function (m, i) { return i === history.length - 1 && m.role === 'user' ? { role: m.role, text: m.text + HINT } : m; }), page: document.body.dataset.page || 'home', ctx: (function () { var c = context(); try { c.related = kbFind(q).map(function (p) { return { title: p.t, url: p.u, about: p.d }; }); if (ME.name) c.visitorName = ME.name; } catch (_) {} return c; })() }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        if (j && typeof j.text === 'string' && j.text) return deliver(wait, q, j.text);
        return offline(wait, q);
      })
      .catch(function () { return offline(wait, q); })
      .then(function () { clearTimeout(t); busy = false; mood('speaking', 2600); box.scrollTop = box.scrollHeight; });
  }
  // Take over before the older handlers.
  document.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var q = input.value; input.value = ''; ask(q);
  }, true);
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-bot-q]');
    if (!b || !box.contains(b)) return;
    e.preventDefault(); e.stopImmediatePropagation(); ask(b.dataset.botQ);
  }, true);
  try {
    var orb0 = document.getElementById('botOrb'), done0 = false;
    if (orb0 && window.NovaBrain) orb0.addEventListener('click', function () {
      if (done0 || history.length) return; done0 = true;
      var sug = document.querySelector('#botChat .bot-suggestions'); if (!sug) { sug = document.createElement('div'); sug.className = 'bot-suggestions'; box.insertAdjacentElement('afterend', sug); }
      sug.innerHTML = ''; window.NovaBrain.starters().forEach(function (t) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('data-bot-q', t); b.textContent = t; sug.appendChild(b); });
      window.NovaBrain.loadDeep();
    }, true);
  } catch (_) {}

  /* ---------- talk to Nova: the browser turns speech into text. She answers aloud only when she was spoken to. ---------- */
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition, synth = window.speechSynthesis, aloud = false, rec = null, VOICE = { hi: 'hi-IN', bn: 'bn-IN', ta: 'ta-IN', te: 'te-IN', gu: 'gu-IN', mr: 'mr-IN', kn: 'kn-IN', ml: 'ml-IN', pa: 'pa-IN', ur: 'ur-IN', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR', ru: 'ru-RU', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', ar: 'ar-SA', id: 'id-ID' };
  function hush() { try { if (synth) synth.cancel(); } catch (_) {} }
  function say(text) {
    if (!aloud || !synth) return; aloud = false; hush();
    var lang = VOICE[detect(text)] || 'en-IN', parts = String(text).replace(/https?:\/\/\S+/g, '').replace(/[*_#`>]/g, '').match(/[^.!?।\n]+[.!?।]*/g) || [], list = synth.getVoices(), v = list.filter(function (x) { return x.lang.replace('_', '-') === lang; })[0] || list.filter(function (x) { return x.lang.slice(0, 2) === lang.slice(0, 2); })[0];
    parts.slice(0, 12).forEach(function (p) { p = p.trim(); if (!p) return; var u = new SpeechSynthesisUtterance(p); u.lang = lang; if (v) u.voice = v; u.rate = 1.02; synth.speak(u); });
  }
  if (Rec) {
    var st = document.createElement('style'); st.textContent = '.nova-mic{flex:0 0 auto;display:grid!important;place-items:center;min-width:42px;min-height:42px;padding:0!important;border-radius:12px;cursor:pointer}.nova-mic svg{width:19px;height:19px}.nova-mic.on{background:#b3261e!important;color:#fff!important;animation:nova-mic 1.2s ease-in-out infinite}@keyframes nova-mic{50%{box-shadow:0 0 0 7px rgba(179,38,30,.22)}}@media(prefers-reduced-motion:reduce){.nova-mic.on{animation:none}}'; document.head.appendChild(st);
    var mic = document.createElement('button'), send = form.querySelector('button'), hint = input.getAttribute('placeholder'); mic.type = 'button'; mic.className = 'nova-mic'; mic.setAttribute('aria-label', 'Talk to Nova'); mic.title = 'Talk to Nova (English, Hindi or Hinglish)'; mic.setAttribute('aria-pressed', 'false');
    mic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>'; form.insertBefore(mic, send);
    var idle = function () { rec = null; mic.classList.remove('on'); mic.setAttribute('aria-pressed', 'false'); input.setAttribute('placeholder', hint); };
    mic.addEventListener('click', function () {
      hush(); if (rec) { rec.stop(); return; } if (busy) return;
      try { rec = new Rec(); } catch (_) { return; }
      var got = ''; rec.lang = document.documentElement.lang === 'hi' || curLang === 'hi' ? 'hi-IN' : 'en-IN'; rec.interimResults = true; rec.maxAlternatives = 1;
      rec.onresult = function (e) { got = Array.prototype.map.call(e.results, function (r) { return r[0].transcript; }).join(' ').trim(); input.value = got; };
      rec.onerror = function (e) { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') add('I cannot hear you: the microphone is blocked. Allow it for this site in your browser, or type to me instead.', 'bot'); else if (e.error === 'no-speech') add('I did not hear anything. Tap the microphone and try again.', 'bot'); };
      rec.onend = function () { idle(); if (got) { input.value = ''; aloud = true; ask(got); } };
      mic.classList.add('on'); mic.setAttribute('aria-pressed', 'true'); input.setAttribute('placeholder', 'Listening…'); try { rec.start(); } catch (_) { idle(); }
    });
    var shut = document.getElementById('botClose'); if (shut) shut.addEventListener('click', function () { hush(); if (rec) rec.abort(); }); addEventListener('pagehide', hush);
  }
  window.NovaLive = { ask: ask };
})();
