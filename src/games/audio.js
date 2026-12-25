/* Sound: original music and effects made with WebAudio (no files), and voices from the browser's own speech engine. */
import { lang } from './plus/lang.js';
const KEY = 'mk:w3:audio';
const NAMES = { master: 'Master', music: 'Music', sfx: 'Effects', voice: 'Voices' };
/* root note and chord steps for each place */
const PLACES = { reef: [185, [0, 5, 9, 7], 'sine'], moon: [247, [0, 7, 4, 9], 'sine'], grove: [233, [0, 3, 7, 5], 'sine'], skyreach: [294, [0, 7, 9, 4], 'sine'], home: [220, [0, 5, 7, 3], 'triangle'], house: [196, [0, 4, 5, 4], 'sine'], sand: [196, [0, 1, 5, 1], 'triangle'], frost: [262, [0, 7, 3, 5], 'sine'],
  neon: [147, [0, 3, 8, 5], 'sawtooth'], cove: [233, [0, 5, 2, 7], 'triangle'], ember: [110, [0, 1, 6, 5], 'sawtooth'], fight: [131, [0, 3, 1, 5], 'square'] };
const VOICE = { Aiko: [1.35, 1.02], Narrator: [.95, .95], Kael: [.75, .97], Rin: [1.25, 1.08], Vex: [1.05, .95], 'Elder Mira': [.85, .85], Taro: [.8, .92], Nila: [1.3, 1.12], Bram: [.6, .9], Sora: [1.1, .9], Ashen: [.9, 1.1], Lumi: [1.4, .98], Orin: [.65, .9], 'Captain Marisol': [1, 1.02], Kazan: [.55, .88], Rhea: [1.2, 1.15], Dorian: [.82, 1], Mei: [1.15, .92], Suri: [1.45, .9], Zia: [1.55, 1.18], 'Static Queen': [.5, .8] };
const hz = (root, semis) => root * Math.pow(2, semis / 12);

export function createAudio(box) {
  let vol; try { vol = Object.assign({ master: .7, music: .5, sfx: .8, voice: .8 }, JSON.parse(localStorage.getItem(KEY))); } catch (e) { vol = { master: .7, music: .5, sfx: .8, voice: .8 }; }
  let ac = null, out = null, bus = {}, timer = 0, beat = 0, place = 'home', dead = false;
  const gains = () => { if (!ac) return; out.gain.value = vol.master; bus.music.gain.value = vol.music * .5; bus.sfx.gain.value = vol.sfx; };
  function start() {
    if (ac || dead) { if (ac && ac.state === 'suspended') ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); out = ac.createGain(); out.connect(ac.destination); for (const k of ['music', 'sfx']) { bus[k] = ac.createGain(); bus[k].connect(out); } gains();
    timer = setInterval(step, 420);
  }
  function tone(freq, dur, type, level, to, when = 0, slide = 0) {
    if (!ac || ac.state !== 'running') return; const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(level, t + Math.min(.08, dur / 3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(bus[to]); o.start(t); o.stop(t + dur + .05);
  }
  /* a slow chord every eight beats, and a wandering five-note melody over it */
  function step() {
    if (document.hidden) return; const [root, chords, type] = PLACES[place] || PLACES.home, c = chords[Math.floor(beat / 8) % chords.length];
    if (beat % 8 === 0) for (const s of [0, 7, 12, 16]) tone(hz(root / 2, c + s), 3.6, 'sine', .09, 'music');
    if (place === 'fight' && beat % 2 === 0) tone(hz(root / 2, c), .18, 'square', .12, 'music', 0, .5);
    if (Math.random() < (place === 'fight' ? .8 : .5)) tone(hz(root, c + [0, 2, 4, 7, 9, 12][Math.floor(Math.random() * 6)]), .7, type === 'sine' ? 'sine' : 'triangle', type === 'triangle' ? .08 : .06, 'music');
    beat++;
  }
  const SFX = {
    attack: () => tone(520, .12, 'sawtooth', .18, 'sfx', 0, .35), hit: () => tone(160, .1, 'square', .2, 'sfx', 0, .5), dodge: () => tone(300, .18, 'sine', .2, 'sfx', 0, 2.5),
    jump: () => tone(330, .16, 'triangle', .2, 'sfx', 0, 1.8), skill: () => { tone(440, .25, 'triangle', .22, 'sfx', 0, 2); tone(660, .3, 'sine', .15, 'sfx', .08); },
    burst: () => [0, 4, 7, 12, 19].forEach((s, i) => tone(hz(262, s), .6, 'triangle', .2, 'sfx', i * .07)), ui: () => tone(880, .06, 'sine', .12, 'sfx'),
    love: () => [0, 4, 7, 11].forEach((s, i) => tone(hz(523, s), .8, 'sine', .13, 'sfx', i * .14)), coin: () => [0, 7].forEach((s, i) => tone(hz(988, s), .14, 'square', .08, 'sfx', i * .07)),
    heart: () => { tone(62, .16, 'sine', .5, 'sfx', 0, .7); tone(54, .2, 'sine', .4, 'sfx', .19, .7); }, chime: () => [12, 16, 19, 24, 28].forEach((s, i) => tone(hz(523, s), 1.3, 'sine', .1, 'sfx', i * .09)), pop: () => { tone(110, .22, 'triangle', .16, 'sfx', 0, .4); tone(1400, .3, 'sine', .04, 'sfx', .06, .5); }, zen: () => { tone(880, .5, 'sine', .16, 'sfx', 0, .4); tone(1320, .7, 'triangle', .1, 'sfx', .05, .5); }, slam: () => { tone(70, .3, 'square', .22, 'sfx', 0, .5); tone(180, .18, 'sawtooth', .14, 'sfx', 0, .4); },
    clap: () => { tone(1500, .06, 'square', .16, 'sfx', 0, .5); tone(2400, .05, 'triangle', .14, 'sfx', .01, .6); }, clink: () => { tone(2093, .5, 'sine', .14, 'sfx'); tone(3136, .7, 'sine', .08, 'sfx', .02); }, tick: () => tone(300, .07, 'triangle', .16, 'sfx', 0, .7), kick: () => tone(120, .2, 'sine', .34, 'sfx', 0, .32), hat: () => tone(7200, .03, 'square', .025, 'sfx', 0, .8), purr: () => { for (let i = 0; i < 9; i++) tone(58 + (i % 2) * 6, .09, 'triangle', .12, 'sfx', i * .1); },
    drip: () => { tone(1150, .09, 'sine', .07, 'sfx', 0, 1.7); tone(700, .12, 'sine', .05, 'sfx', .03, .6); }, flutter: () => { for (let i = 0; i < 7; i++) tone(420 + (i % 2) * 90, .05, 'triangle', .05, 'sfx', i * .055, .7); }, gallop: () => [0, .11, .2, .36, .47, .56].forEach((s, i) => tone(i % 3 ? 130 : 170, .07, 'triangle', .2, 'sfx', s, .5)),
    step: () => tone(90 + Math.random() * 30, .05, 'triangle', .08, 'sfx'), shutter: () => { tone(2000, .04, 'square', .15, 'sfx'); tone(900, .05, 'square', .12, 'sfx', .06); }
  };
  function say(who, text) {
    const s = window.speechSynthesis; if (!s || dead || !vol.voice || !vol.master) return; s.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/[✦♥♡▸]/g, '')), v = VOICE[who] || [1, 1]; u.pitch = v[0]; u.rate = v[1]; u.volume = Math.min(1, vol.voice * vol.master); u.lang = lang() === 'en' ? 'en-IN' : 'hi-IN';
    s.speak(u);
  }
  /* volume panel */
  const btn = document.createElement('button'), panel = document.createElement('div'); btn.type = 'button'; btn.className = 'w3-sound'; btn.textContent = '🔊'; btn.setAttribute('aria-label', 'Sound settings'); panel.className = 'w3-panel w3-sound-panel'; panel.hidden = true;
  for (const k of Object.keys(NAMES)) { const l = document.createElement('label'), i = document.createElement('input'); l.textContent = NAMES[k]; i.type = 'range'; i.min = 0; i.max = 1; i.step = .05; i.value = vol[k]; i.oninput = () => { vol[k] = Number(i.value); gains(); try { localStorage.setItem(KEY, JSON.stringify(vol)); } catch (e) {} if (k === 'voice' && !vol.voice && window.speechSynthesis) speechSynthesis.cancel(); }; l.appendChild(i); panel.appendChild(l); }
  btn.onclick = () => { start(); panel.hidden = !panel.hidden; };
  box.append(btn, panel);
  const wake = () => start(); box.addEventListener('pointerdown', wake); addEventListener('keydown', wake);
  return { say, start, sfx: (n) => SFX[n] && SFX[n](), place: (p) => { place = p; }, note: (s, level = .22) => tone(hz(262, s), level < .2 ? 1.4 : 1, 'triangle', level, 'sfx'),
    stop: () => { dead = true; clearInterval(timer); removeEventListener('keydown', wake); if (window.speechSynthesis) speechSynthesis.cancel(); if (ac) ac.close(); ac = null; } };
}
