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
  function save() { try { sessionStorage.setItem('nova:live', JSON.stringify(history.slice(-8))); } catch (_) {} }
  function local(q) {
    try { if (window.NovaAI && typeof window.NovaAI.answer === 'function') return window.NovaAI.answer(q); } catch (_) {}
    return 'I can answer questions about marketerr’s work, skills and projects. You can also email demonicspirit888@gmail.com.';
  }
  function fb(q) { return curLang === 'en' ? local(q) : ui(2) + '\n\n' + local(q); }
  function ask(q) {
    q = String(q || '').trim().slice(0, 500);
    if (!q || busy) return;
    busy = true;
    add(q, 'user');
    curLang = detect(q);
    mood('thinking');
    var wait = add(ui(0), 'bot'); wait.classList.add('typing');
    history.push({ role: 'user', text: q });
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 15000);
    var headers = { 'Content-Type': 'application/json' };
    if (key) headers.apikey = key;
    fetch(endpoint, { method: 'POST', headers: headers, signal: ctl.signal, body: JSON.stringify({ lang: curLang, messages: history.map(function (m, i) { return i === history.length - 1 && m.role === 'user' ? { role: m.role, text: m.text + HINT } : m; }), page: document.body.dataset.page || 'home', ctx: context() }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        var text = j && typeof j.text === 'string' && j.text ? j.text : fb(q);
        wait.classList.remove('typing'); wait.textContent = text;
        history.push({ role: 'assistant', text: text }); save();
      })
      .catch(function () {
        var text = fb(q); wait.classList.remove('typing'); wait.textContent = text;
        history.push({ role: 'assistant', text: text }); save();
      })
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
  window.NovaLive = { ask: ask };
})();
