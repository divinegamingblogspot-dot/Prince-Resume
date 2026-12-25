/* Free-text talk with a companion. The model key and the character rules live on the server (npc-chat);
   if it cannot answer, the companion replies with a written line. */
import { AGE } from './conf.js';
import { ROSTER, person } from './party.js';
import { CONF } from './conf.js';

const FALLBACK = ['Say that again when the wind drops. I want to hear it properly.', 'I am thinking about it. Walk with me a while.', 'Hm. Ask me over tea, I answer better then.', 'I like that you asked.', 'Not sure what to say. That is new for me.'];
/* the chat server knows ten kinds of shared moment; the newer ones are sent as the closest of those */
const NEAREST = [[/kiss|forehead|cheek|noseboop/, 'kiss'], [/hug$|cuddle|lapsit|shoulderlean/, 'hug'], [/^home[A-Z]|^morning$/, 'home'], [/^(tale|letter|mattered|pact|mended)$/, 'story'], [/^(gift|offer|refused|saw|talk|story|home|date|hug|kiss)$/, ''], [/Walk$|Dance$|Dinner$|^serenade$|^stargazing$|^clubNight$|^rooftop$|^dance$|^closedance$|^view$/, 'date']];
const kindFor = (k) => { const m = NEAREST.find((q) => q[0].test(k)); return m ? m[1] || k : 'talk'; };
export function createChat(x) {
  const { box, save, audio, life } = x;
  const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s != null) e.textContent = s; return e; };
  const panel = el('div', 'w3-panel w3-chat'), head = el('div', 'w3-tabs'), title = el('b'), shut = el('button', 'x', '✕'), log = el('div', 'w3-body'), form = el('form'), input = el('input'), send = el('button', '', 'Send');
  const note = el('p', 'fine', 'AI-written replies from a game character, not a real person. Messages go to an AI service (Google Gemini), so do not share private details.');
  shut.type = 'button'; input.maxLength = 300; input.placeholder = 'Say something…'; input.setAttribute('aria-label', 'Message'); head.append(title, shut); form.append(input, send); panel.append(head, note, log, form); panel.style.display = 'none'; box.appendChild(panel);
  /* typing must not move Aiko or open menus */
  for (const k of ['keydown', 'keyup']) input.addEventListener(k, (e) => e.stopPropagation());
  let id = null, busy = false;
  const talks = () => save.chats || (save.chats = {});
  const line = (role, text) => { const p = el('p', 'w3-msg ' + role, text); log.appendChild(p); log.scrollTop = log.scrollHeight; return p; };
  function open(who) { id = who; title.textContent = 'Chat with ' + person(id).name; log.replaceChildren(); for (const m of talks()[id] || []) line(m.role, m.text); panel.style.display = ''; input.focus(); }
  const close = () => { panel.style.display = 'none'; id = null; x.keep(); if (window.speechSynthesis) speechSynthesis.cancel(); };
  async function ask(who, history) {
    const cfg = window.MARKETERR_SUPABASE; if (!cfg || !CONF.aiChat) return null;
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
    try {
      const r = await fetch(cfg.url.replace(/\/$/, '') + '/functions/v1/npc-chat', { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', apikey: cfg.anonKey },
        body: JSON.stringify({ who, messages: history.slice(-8), love: AGE.minor ? Math.min(50, (save.lovers || {})[who] || 0) : (save.lovers || {})[who] || 0, time: life.period(), memories: [...new Set(life.known(who).slice(0, 6).map((m) => kindFor(m.kind)))].slice(0, 4) }) });
      const j = await r.json(); return j && typeof j.text === 'string' ? j.text : null;
    } catch (e) { return null; } finally { clearTimeout(timer); }
  }
  form.onsubmit = async (e) => {
    e.preventDefault(); const text = input.value.trim(); if (!text || busy || !id) return;
    const who = id, history = talks()[who] || (talks()[who] = []); busy = true; send.disabled = true; input.value = '';
    history.push({ role: 'user', text }); line('user', text); const wait = line('assistant', '…');
    const reply = (await ask(who, history)) || (Math.random() < .6 && life.recall(who, true)) || FALLBACK[Math.floor(Math.random() * FALLBACK.length)];
    history.push({ role: 'assistant', text: reply }); history.splice(0, Math.max(0, history.length - 12)); wait.textContent = reply; busy = false; send.disabled = false; log.scrollTop = log.scrollHeight;
    life.remember(who, 'talk'); if (id === who) audio.say(person(who).name, reply);
  };
  shut.onclick = close;
  return { open, close, isOpen: () => id !== null };
}
