/* Free-text talk with a companion. The model key and the character rules live on the server (npc-chat);
   if it cannot answer, the companion replies with a written line. */
import { AGE } from './conf.js';
import { ROSTER, person } from './party.js';
import { CONF } from './conf.js';

const FALLBACK = ['Say that again when the wind drops. I want to hear it properly.', 'I am thinking about it. Walk with me a while.', 'Hm. Ask me over tea, I answer better then.', 'I like that you asked.', 'Not sure what to say. That is new for me.'];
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
  const memoryContext = (who) => {
    const events = ((save.life || {}).mem || {})[who] || [];
    const notes = events.slice(0, 8).map((m) => ({ kind: m.kind, day: m.day, note: m.text || '' }));
    const recent = notes.filter((m) => m.kind && m.kind !== 'talk').map((m) => m.kind);
    const agreement = (save.relationshipAgreements || {})[who] || 'unspoken';
    const bonds = (save.bonds || {})[who] || {};
    return { recentMemories: recent, memoryNotes: notes, relationshipAgreement: agreement,
      affection: Math.max(0, Math.min(100, Number((save.lovers || {})[who]) || 0)),
      trust: Math.max(0, Math.min(100, Number(bonds.trust) || 0)),
      familiarity: Math.max(0, Math.min(100, Number(bonds.familiar) || 0)),
      interest: Math.max(0, Math.min(100, Number(bonds.spark) || 0)) };
  };
  async function ask(who, history) {
    const cfg = window.MARKETERR_SUPABASE; if (!cfg || !CONF.aiChat) return null;
    const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000);
    try {
      const r = await fetch(cfg.url.replace(/\/$/, '') + '/functions/v1/npc-chat', { method: 'POST', signal: stop.signal, headers: { 'Content-Type': 'application/json', apikey: cfg.anonKey },
        body: JSON.stringify({ who, messages: history.slice(-8), love: AGE.minor ? Math.min(50, (save.lovers || {})[who] || 0) : (save.lovers || {})[who] || 0, time: life.period(), memories: memoryContext(who).recentMemories, memoryNotes: memoryContext(who).memoryNotes, relationship: memoryContext(who) }) });
      const j = await r.json(); return j && typeof j.text === 'string' ? j.text : null;
    } catch (e) { return null; } finally { clearTimeout(timer); }
  }
  form.onsubmit = async (e) => {
    e.preventDefault(); const text = input.value.trim(); if (!text || busy || !id) return;
    const who = id, history = talks()[who] || (talks()[who] = []); busy = true; send.disabled = true; input.value = '';
    history.push({ role: 'user', text }); line('user', text); const wait = line('assistant', '…');
    const context = memoryContext(who), recent = context.recentMemories;
    const remembered = recent.includes('kiss') || recent.includes('morning-after') || recent.includes('cuddle');
    const memoryReply = {
      gift: 'I still have the thoughtful gift you gave me. It means a lot.',
      'home-tea': 'I remember our tea at home. We should make that a little tradition.',
      'home-reading': 'I liked reading beside you. The quiet felt easy.',
      'home-dance': 'I keep smiling about our dance at home. No audience, just us.',
      'home-stargazing': 'I have been thinking about the stars we watched from your balcony.',
      'home-goodnight': 'That goodnight embrace made the whole day feel softer.',
      'home-morning-coffee': 'Next time I will make the coffee. You can choose the cups.',
      'home-cooking': 'I still remember cooking together. I am holding you to the washing-up deal.',
      'nightlife-club': 'I still remember dancing with you at the Neon Harbor.',
      'nightlife-party': 'That rooftop party was a lot more fun because we went together.',
      'private-evening': 'I liked having a quiet evening with you, without any expectations.',
      'adult-boundaries-0': 'I appreciate that we can talk about boundaries without pressure.',
      'adult-boundaries-1': 'I value the honesty we promised each other.',
      'adult-boundaries-2': 'Thank you for letting things move at a pace that feels right.',
      'rumour-privacy': 'Thank you for respecting my privacy.',
      'past-work-supported': 'I remember that you listened without judging me.',
      'past-work-judged': 'I have not forgotten how you reacted when I trusted you.',
      'jealousy-reassured': 'You were honest with me. That matters.',
      'agreement-revisited': 'I am glad we can revisit our relationship agreement.',
      'jealousy-secret': 'We still need to talk about the secret you kept.',
      'club-close-dance': 'I keep remembering how close we danced at the club. It felt playful and comfortable.',
      'club-stranger-kiss-open': 'Thank you for being honest about the kiss. Let us keep checking in.',
      'club-stranger-kiss-infidelity': 'I am still hurt that you kissed someone else after we agreed to be exclusive.',
      'club-stranger-kiss-undecided': 'That club moment showed us we need to talk about our boundaries.',
      'club-stranger-dance-infidelity': 'I saw the close dance. We need to talk about our exclusive agreement.',
      'club-stranger-dance-open': 'I appreciate that we talked openly about the dance.',
      date: 'I keep thinking about our walk. I noticed things I would have missed alone.',
      'overnight-stopped': 'We can take things at your pace. I am glad you told me.',
      'morning-after': 'I woke up remembering how peaceful that morning felt.',
      kiss: 'I still remember that kiss. It made me smile all over again.',
      backhug: 'I remember that back hug. It made me feel safe.',
      shoulderlean: 'I liked leaning on your shoulder. It was comfortable.',
      cuddle: 'I remember how peaceful that cuddle felt.',
      dance: 'I keep thinking about the song we danced to.',
      slowdance: 'I keep thinking about the slow dance we shared.',
      noseboop: 'I still laugh when I remember our little nose touch.',
      templekiss: 'That gentle kiss at my temple stayed with me.',
      softkiss: 'I remember that soft kiss. It made me smile.',
      longkiss: 'I have not forgotten that lingering kiss.',
      squeezehug: 'I could use another of those long hugs.',
      saw: 'People have been talking, but I would rather hear your side of the story.'
    };
    const reply = (await ask(who, history)) || (memoryReply[recent[0]]
      || (context.relationshipAgreement === 'exclusive' ? 'I value what we agreed: honesty and choosing each other.'
      : context.relationshipAgreement === 'open' ? 'Whatever we explore, let us keep talking openly and checking in.'
      : remembered ? 'I was thinking about the quiet time we shared. It made me smile.'
      : FALLBACK[Math.floor(Math.random() * FALLBACK.length)]));
    history.push({ role: 'assistant', text: reply }); history.splice(0, Math.max(0, history.length - 12)); wait.textContent = reply; busy = false; send.disabled = false; log.scrollTop = log.scrollHeight;
    life.remember(who, 'talk'); if (id === who) audio.say(person(who).name, reply);
  };
  shut.onclick = close;
  return { open, close, isOpen: () => id !== null };
}
