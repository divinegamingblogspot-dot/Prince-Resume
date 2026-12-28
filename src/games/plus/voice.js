/* Speaking to the game: hold the microphone button (or key N) and say what Aiko should do, in English, Hindi or Hinglish. The browser turns speech into
   words; Chrome and Safari use their maker's service for that, so it is off until the player switches it on. Also picks answers in talks by their words. */
import { el, btn, box as div } from './kit.js';
import { lang } from './lang.js';

const KEY = 'mk:w3:mic', R = () => window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = () => !!R();
/* what is said -> what happens. The first pattern that fits wins */
const WORDS = [
  [/\b(jump|kood|kudo|kud)\b|कूद/i, 'jump'], [/\b(attack|hit|fight|maro|maaro|hamla)\b|मारो|हमला/i, 'attack'], [/\b(skill|magic|jadu|jaadu)\b|जादू/i, 'skill'], [/\b(burst|ultimate)\b/i, 'burst'], [/\b(dodge|roll|bacho|hato)\b|बचो|हटो/i, 'dodge'], [/\b(map|naksha)\b|नक्शा/i, 'map'], [/\b(menu)\b|मेन्यू/i, 'menu'], [/\b(use|open|talk|take|kholo|baat|uthao)\b|खोलो|बात|उठाओ/i, 'use'], [/\b(ride|stag|horse|sawari)\b|सवारी/i, 'ride'], [/\b(camera|view)\b|कैमरा/i, 'view'],
  [/\b(sit|baitho|baith)\b|बैठ/i, 'e:sit'], [/\b(stop|stand|ruko|utho|bas)\b|रुको|उठो/i, 'e:stop'], [/\b(namaste|namaskar)\b|नमस्ते/i, 'e:namaste'], [/\b(wave|hello|hi|haath)\b|हाथ|हैलो/i, 'e:wave'], [/\b(bhangra)\b|भांगड़ा/i, 'e:bhangra'], [/\b(disco)\b/i, 'e:disco'], [/\b(dance|naacho|nacho|nach)\b|नाचो|डांस/i, 'e:groove'], [/\b(clap|taali|tali)\b|ताली/i, 'e:clap'], [/\b(laugh|hanso|haso)\b|हँसो|हंसो/i, 'e:laugh'], [/\b(cheer|jashn)\b|जश्न/i, 'e:cheer'], [/\b(thank|shukriya|dhanyavaad)/i, 'e:thanks'], [/\b(blow.*kiss|flying kiss|kiss)\b|किस/i, 'e:flykiss'], [/\b(wink|aankh)\b|आँख/i, 'e:wink'], [/\b(pose)\b|पोज़/i, 'e:pose'], [/\b(home|ghar)\b|घर/i, 'z:house'], [/\b(village|gaon)\b|गाँव|गांव/i, 'z:home']
];
export const understand = (said) => { const w = WORDS.find(([r]) => r.test(said)); return w ? w[1] : null; };
/* the answer in a talk that shares most words with what was said; "first", "second", "last" work too */
export function chosen(said, options) { const s = said.toLowerCase(), n = [/\b(first|one|pehla|ek)\b|पहला/, /\b(second|two|doosra|dusra|do)\b|दूसरा/, /\b(third|three|teesra|tisra|teen)\b|तीसरा/, /\b(fourth|four|chautha|char)\b|चौथा/].findIndex((r) => r.test(s)); const bag = (t) => t.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, '').split(/\s+/).filter((w) => w.length > 1), mine = bag(said); let best = -1, bs = 0; options.forEach((o, i) => { const w = bag(o), k = w.filter((q) => mine.includes(q)).length / Math.max(1, w.length); if (k > bs) { bs = k; best = i; } }); if (bs >= .3) return best; return n >= 0 && n < options.length ? n : /\b(last|aakhri)\b|आखिरी/.test(s) ? options.length - 1 : -1; }

export function createVoice(x) {
  let on = false, rec = null, live = false; try { on = localStorage.getItem(KEY) === '1'; } catch (e) { /* private mode */ } const b = btn('w3-mic', '🎤', null); b.setAttribute('aria-label', 'Hold and speak'); b.hidden = true; x.box.append(b);
  function heard(said) {
    const picks = [...x.box.querySelectorAll('.w3-talk .w3-pick')].filter((e) => e.offsetParent); if (picks.length) { const i = chosen(said, picks.map((e) => e.textContent)); if (i >= 0) { picks[i].click(); return true; } } if (x.story.busy()) { if (/\b(next|skip|go on|aage)\b|आगे/i.test(said)) { x.story.advance(); return true; } return false; }
    const w = understand(said); if (!w) return false; if (w.startsWith('e:')) { const e = w.slice(2); if (e === 'stop') x.emotes.stop(); else if (e === 'sit') { if (!x.emotes.sitNear()) x.say('There is no seat here.', 2); } else x.emotes.play(e); } else if (w.startsWith('z:')) x.travel(w.slice(2)); else x.press(w); return true;
  }
  function start() {
    if (!on || live || !canListen()) return; const C = R(); rec = new C(); rec.lang = lang() === 'en' ? 'en-IN' : 'hi-IN'; rec.interimResults = false; rec.maxAlternatives = 4; live = true; b.classList.add('on'); x.quiet(true);
    rec.onresult = (e) => { const alts = Array.from(e.results[0] || []).map((a) => a.transcript); if (!alts.some(heard)) x.say('“' + (alts[0] || '…') + '”? I did not get that.', 2.6); }; rec.onerror = (e) => { if (/not-allowed|service-not-allowed/.test(e.error)) x.say('The microphone is not allowed here. You can allow it in the browser.', 4); }; rec.onend = () => { live = false; rec = null; b.classList.remove('on'); x.quiet(false); }; try { rec.start(); } catch (e) { live = false; }
  }
  const stop = () => { if (rec) try { rec.stop(); } catch (e) { /* already over */ } }; b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); start(); }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(k, stop);
  const show = () => { b.hidden = !on || !canListen(); }; show();
  return {
    heard, start, stop, get on() { return on; }, set(v) { on = v; try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) { /* private mode */ } show(); },
    page(body) { const card = el('div', 'q-card'), t = btn('', '', () => { this.set(!on); p(); }), p = () => { t.textContent = on ? 'On' : 'Off'; t.className = on ? 'pull' : ''; t.setAttribute('aria-pressed', String(on)); }; t.setAttribute('aria-label', 'Voice commands'); p(); body.append(div('q-head', el('h4', '', 'Voice commands'), el('p', '', canListen() ? 'Hold the microphone, or key N, and say: jump, attack, sit, dance, namaste, map, go home. In talks, say an answer.' : 'This browser cannot turn speech into words. Chrome can.')), card); if (canListen()) card.append(div('q-row q-opt', div('', el('strong', '', 'Listen to me'), el('span', '', 'Only while you hold the button. Your browser may send what you say to its maker to turn it into text.')), t)); },
    dispose() { stop(); b.remove(); }
  };
}
