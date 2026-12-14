/* Nova live AI: sends questions to the nova-chat edge function; falls back to the built-in local answers. */
(function () {
  'use strict';
  var form = document.getElementById('botForm'), input = document.getElementById('botInput'), box = document.getElementById('botMessages');
  var cfg = window.MARKETERR_SUPABASE || window.SUPABASE_CONFIG || {};
  var url = cfg.url || cfg.SUPABASE_URL || window.SUPABASE_URL;
  var key = cfg.key || cfg.anonKey || cfg.SUPABASE_ANON_KEY || window.SUPABASE_KEY;
  if (!form || !input || !box || !url) return;
  var endpoint = url.replace(/\/$/, '') + '/functions/v1/nova-chat';
  var history = [], busy = false;
  try { history = JSON.parse(sessionStorage.getItem('nova:live') || '[]').slice(-8); } catch (_) {}

  function add(text, who) {
    var d = document.createElement('div'); d.className = 'bot-msg ' + who; d.textContent = text;
    box.appendChild(d); box.scrollTop = box.scrollHeight; return d;
  }
  function save() { try { sessionStorage.setItem('nova:live', JSON.stringify(history.slice(-8))); } catch (_) {} }
  function local(q) {
    try { if (window.NovaAI && typeof window.NovaAI.answer === 'function') return window.NovaAI.answer(q); } catch (_) {}
    return 'I can answer questions about marketerr’s work, skills and projects. You can also email demonicspirit888@gmail.com.';
  }
  function ask(q) {
    q = String(q || '').trim().slice(0, 500);
    if (!q || busy) return;
    busy = true;
    add(q, 'user');
    var wait = add('Nova is thinking…', 'bot'); wait.classList.add('typing');
    history.push({ role: 'user', text: q });
    var ctl = new AbortController(), t = setTimeout(function () { ctl.abort(); }, 15000);
    var headers = { 'Content-Type': 'application/json' };
    if (key) headers.apikey = key;
    fetch(endpoint, { method: 'POST', headers: headers, signal: ctl.signal, body: JSON.stringify({ messages: history, page: document.body.dataset.page || 'home' }) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (j) {
        var text = j && typeof j.text === 'string' && j.text ? j.text : local(q);
        wait.classList.remove('typing'); wait.textContent = text;
        history.push({ role: 'assistant', text: text }); save();
      })
      .catch(function () {
        var text = local(q); wait.classList.remove('typing'); wait.textContent = text;
        history.push({ role: 'assistant', text: text }); save();
      })
      .then(function () { clearTimeout(t); busy = false; box.scrollTop = box.scrollHeight; });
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
