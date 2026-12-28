/* Sound: original music and effects made with WebAudio (no files), and voices from the browser's own speech engine. */
import { lang } from './plus/lang.js';
import { guess } from './aiko-fx.js';
const KEY = 'mk:w3:audio';
const NAMES = { master: 'Master', music: 'Music', sfx: 'Effects', voice: 'Voices' };
/* root note and chord steps for each place */
const PLACES = { reef: [185, [0, 5, 9, 7], 'sine'], moon: [247, [0, 7, 4, 9], 'sine'], grove: [233, [0, 3, 7, 5], 'sine'], skyreach: [294, [0, 7, 9, 4], 'sine'], home: [220, [0, 5, 7, 3], 'triangle'], house: [196, [0, 4, 5, 4], 'sine'], sand: [196, [0, 1, 5, 1], 'triangle'], frost: [262, [0, 7, 3, 5], 'sine'],
  neon: [147, [0, 3, 8, 5], 'sawtooth'], cove: [233, [0, 5, 2, 7], 'triangle'], ember: [110, [0, 1, 6, 5], 'sawtooth'], fight: [131, [0, 3, 1, 5], 'square'] };
const VOICE = { Aiko: [1.35, 1.02], Narrator: [.95, .95], Kael: [.75, .97], Rin: [1.25, 1.08], Vex: [1.05, .95], 'Elder Mira': [.85, .85], Taro: [.8, .92], Nila: [1.3, 1.12], Bram: [.6, .9], Sora: [1.1, .9], Ashen: [.9, 1.1], Lumi: [1.4, .98], Orin: [.65, .9], 'Captain Marisol': [1, 1.02], Kazan: [.55, .88], Rhea: [1.2, 1.15], Dorian: [.82, 1], Mei: [1.15, .92], Suri: [1.45, .9], Zia: [1.55, 1.18], 'Static Queen': [.5, .8] };
const hz = (root, semis) => root * Math.pow(2, semis / 12);

export function createAudio(box) {
  let vol; try { vol = Object.assign({ master: .7, music: .5, sfx: .8, voice: .8 }, JSON.parse(localStorage.getItem(KEY))); } catch (e) { vol = { master: .7, music: .5, sfx: .8, voice: .8 }; }
  let route = null, wet = null, room = '', ear = null, quietT = 0, beds = null, bedT = 0, chirpT = 3; let ac = null, out = null, bus = {}, timer = 0, beat = 0, place = 'home', dead = false;
  const gains = () => { if (!ac) return; out.gain.value = window.MKMute ? 0 : vol.master; bus.music.gain.value = vol.music * .5; bus.sfx.gain.value = vol.sfx; };
  function start() {
    if (ac || dead) { if (ac && ac.state === 'suspended') ac.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    ac = new C(); out = ac.createGain(); out.connect(ac.destination); for (const k of ['music', 'sfx']) { bus[k] = ac.createGain(); bus[k].connect(out); } wet = ac.createConvolver(); wet.buffer = echo(1.6, 2.6); bus.wet = ac.createGain(); bus.wet.gain.value = .02; bus.sfx.connect(bus.wet); bus.wet.connect(wet); wet.connect(out); gains();
    timer = setInterval(step, 420);
  }
  function tone(freq, dur, type, level, to, when = 0, slide = 0) {
    if (!ac || ac.state !== 'running') return; const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * slide), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(level, t + Math.min(.08, dur / 3)); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(to === 'sfx' && route || bus[to]); o.start(t); o.stop(t + dur + .05);
  }
  /* a short breath of filtered noise: steps, cracks, thunder. mid: the pitch of the filter, q: how narrow it is */
  let hiss = null; function noise(mid, dur, level, q = 1, when = 0, slide = 1, type = 'bandpass') {
    if (!ac || ac.state !== 'running') return; if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const b = hiss.getChannelData(0); for (let i = 0; i < b.length; i++) b[i] = Math.random() * 2 - 1; }
    const t = ac.currentTime + when, s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = hiss; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(mid, t); if (slide !== 1) f.frequency.exponentialRampToValueAtTime(Math.max(30, mid * slide), t + dur); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(level, t + Math.min(.012, dur / 4)); g.gain.exponentialRampToValueAtTime(.0001, t + dur); s.connect(f); f.connect(g); g.connect(route || bus.sfx); s.start(t, Math.random() * .5); s.stop(t + dur + .03);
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
    kiss: () => { noise(2600, .05, .16, 2.4); tone(520, .09, 'sine', .16, 'sfx', .03, 1.9); noise(4200, .03, .1, 1.4, .1); },
    heart: () => { tone(62, .16, 'sine', .5, 'sfx', 0, .7); tone(54, .2, 'sine', .4, 'sfx', .19, .7); }, chime: () => [12, 16, 19, 24, 28].forEach((s, i) => tone(hz(523, s), 1.3, 'sine', .1, 'sfx', i * .09)), pop: () => { tone(110, .22, 'triangle', .16, 'sfx', 0, .4); tone(1400, .3, 'sine', .04, 'sfx', .06, .5); }, zen: () => { tone(880, .5, 'sine', .16, 'sfx', 0, .4); tone(1320, .7, 'triangle', .1, 'sfx', .05, .5); }, slam: () => { tone(70, .3, 'square', .22, 'sfx', 0, .5); tone(180, .18, 'sawtooth', .14, 'sfx', 0, .4); },
    clap: () => { tone(1500, .06, 'square', .16, 'sfx', 0, .5); tone(2400, .05, 'triangle', .14, 'sfx', .01, .6); }, clink: () => { tone(2093, .5, 'sine', .14, 'sfx'); tone(3136, .7, 'sine', .08, 'sfx', .02); }, tick: () => tone(300, .07, 'triangle', .16, 'sfx', 0, .7), kick: () => tone(120, .2, 'sine', .34, 'sfx', 0, .32), hat: () => tone(7200, .03, 'square', .025, 'sfx', 0, .8), purr: () => { for (let i = 0; i < 9; i++) tone(58 + (i % 2) * 6, .09, 'triangle', .12, 'sfx', i * .1); },
    drip: () => { tone(1150, .09, 'sine', .07, 'sfx', 0, 1.7); tone(700, .12, 'sine', .05, 'sfx', .03, .6); }, flutter: () => { for (let i = 0; i < 7; i++) tone(420 + (i % 2) * 90, .05, 'triangle', .05, 'sfx', i * .055, .7); }, gallop: () => [0, .11, .2, .36, .47, .56].forEach((s, i) => tone(i % 3 ? 130 : 170, .07, 'triangle', .2, 'sfx', s, .5)),
    step: () => tone(90 + Math.random() * 30, .05, 'triangle', .08, 'sfx'),
    /* every ground sounds different under a shoe */
    'step-grass': () => { noise(2600 + Math.random() * 900, .09, .05, .7); tone(80 + Math.random() * 20, .05, 'triangle', .05, 'sfx'); }, 'step-stone': () => { noise(1700, .035, .1, 2); tone(170 + Math.random() * 40, .035, 'triangle', .08, 'sfx'); }, 'step-sand': () => noise(1100 + Math.random() * 300, .15, .07, .6, 0, .7), 'step-snow': () => { noise(3400, .07, .05, 1.4); noise(1500, .13, .06, 1.2, .03, .6); }, 'step-wood': () => { tone(150 + Math.random() * 30, .07, 'triangle', .14, 'sfx', 0, .7); noise(900, .03, .06, 2); }, 'step-wet': () => { noise(2200, .1, .09, .9, 0, .45); tone(620 + Math.random() * 200, .06, 'sine', .03, 'sfx', .02, 1.6); }, 'step-metal': () => { tone(900 + Math.random() * 120, .07, 'triangle', .04, 'sfx', 0, .8); noise(3000, .03, .05, 3); },
    latch: () => { noise(2400, .03, .1, 3); tone(190, .05, 'triangle', .12, 'sfx', .02, .7); }, slide: () => noise(620, .22, .12, .9, 0, 1.3), cloth: () => noise(900, .16, .09, .5, 0, .6), switch: () => { tone(1700, .02, 'square', .08, 'sfx', 0, .6); tone(900, .03, 'square', .06, 'sfx', .03, .7); }, growl: () => { for (let i = 0; i < 6; i++) tone(70 + (i % 3) * 12, .12, 'sawtooth', .06, 'sfx', i * .07, .8); },
    crack: () => { noise(1400, .06, .3, 1.2); noise(700, .16, .22, .9, .03, .5); tone(120, .12, 'triangle', .2, 'sfx', 0, .5); }, smash: () => { noise(3200, .08, .24, 1); for (let i = 0; i < 5; i++) tone(1400 + Math.random() * 1800, .07, 'triangle', .05, 'sfx', .02 + i * .035, .8); }, knock: () => { tone(140 + Math.random() * 50, .07, 'triangle', .18, 'sfx', 0, .6); noise(800, .03, .1, 1.5); }, creak: () => { for (let i = 0; i < 6; i++) tone(260 + i * 22 + Math.random() * 20, .05, 'sawtooth', .02, 'sfx', i * .045, 1.1); }, grind: () => noise(260, .34, .16, .8, 0, .8), thunder: () => { noise(170, 2.4, .5, .4, 0, .35, 'lowpass'); noise(90, 3.2, .4, .5, .25, .5, 'lowpass'); }, shutter: () => { tone(2000, .04, 'square', .15, 'sfx'); tone(900, .05, 'square', .12, 'sfx', .06); }
  };
  /* ---------- a voice for everybody ---------- */
  const FEEL = { laugh: [1.12, 1.1, 1], happy: [1.08, 1.06, 1], tender: [.97, .88, .8], sad: [.9, .82, .8], focus: [.92, 1.08, 1], think: [1, .92, .95], smile: [1.03, 1, 1], angry: [.92, 1.12, 1], wow: [1.18, 1.1, 1], shy: [1.05, .9, .75], calm: [1, .96, .95] };
  /* every speaker keeps the same system voice; high voices look for a woman's voice first, low ones for a man's */
  const LADY = /female|woman|heera|kalpana|swara|neerja|zira|samantha|karen|moira|tessa|veena|lekha|fiona|victoria|susan|hazel|aria|jenny|sonia/i, SIR = /\bmale|\bman\b|ravi|hemant|madhur|prabhat|david|mark|daniel|rishi|alex|fred|george|guy|ryan/i, mine = {};
  function voiceOf(who, l) { const k = who + l; if (mine[k]) return mine[k]; const all = speechSynthesis.getVoices().filter((v) => v.lang.replace('_', '-').slice(0, 2) === l.slice(0, 2)); if (!all.length) return null; const near = all.filter((v) => v.lang.replace('_', '-') === l), pool = near.length > 2 ? near : all, hi = (VOICE[who] || [1])[0] >= 1, fit = pool.filter((v) => (hi ? LADY : SIR).test(v.name)), from = fit.length ? fit : pool; return (mine[k] = from[[...who].reduce((a, c) => a + c.charCodeAt(0), 0) % from.length]); }
  /* spoken in pieces, so there is a breath between sentences; whoever speaks next interrupts */
  function say(who, text) {
    const s = window.speechSynthesis; if (!s || dead || !vol.voice || !vol.master) return; s.cancel(); const l = lang() === 'en' ? 'en-IN' : 'hi-IN', v = VOICE[who] || [1, 1], clean = String(text).replace(/[✦♥♡▸]/g, ''), whole = guess(clean);
    for (const part of clean.match(/[^.!?]+[.!?…]*/g) || [clean]) { if (!/\w|[\u0900-\u097f]/.test(part)) continue; const f = who === 'Narrator' ? FEEL.calm : FEEL[/[!?]$/.test(part.trim()) || clean.length < 60 ? guess(part) : whole] || FEEL.smile, u = new SpeechSynthesisUtterance(part.trim()), voice = voiceOf(who, l); if (voice) u.voice = voice; u.pitch = Math.max(.1, Math.min(2, v[0] * f[0])); u.rate = v[1] * f[1]; u.volume = Math.min(1, vol.voice * vol.master * f[2]); u.lang = l; u.onend = () => { if (!s.pending) duck(false); }; s.speak(u); }
    duck(true);
  }
  function duck(on) { if (ac && bus.music) bus.music.gain.setTargetAtTime(vol.music * (on ? .22 : .5), ac.currentTime, on ? .12 : .5); }
  /* people talking among themselves: not words, but a voice. Its height, speed and colour belong to the person, its tune to the feeling */
  function babble(who, text, p, feel = 'smile') {
    if (!ac || ac.state !== 'running' || !vol.voice) return; const v = VOICE[who] || [.7 + ([...who].reduce((a, c) => a + c.charCodeAt(0), 0) % 9) / 10, 1], f = FEEL[feel] || FEEL.smile, base = (52 + v[0] * 138) * f[0], n = Math.min(26, Math.max(2, Math.round(text.length / 3.6))), len = .115 / (v[1] * f[1]), ask = /\?/.test(text), node = place3(p, .5 * f[2] * vol.voice, 13); if (!node) return;
    const t0 = ac.currentTime + .03; for (let i = 0; i < n; i++) { const c = text.charCodeAt((i * 7) % text.length), k = i / Math.max(1, n - 1), o = ac.createOscillator(), g = ac.createGain(), a = ac.createBiquadFilter(), b = ac.createBiquadFilter(), t = t0 + i * len + (c % 5 === 0 ? len * .5 : 0), hz1 = base * (1 + ((c % 7) - 3) * .035 + (ask ? k * k * .28 : -k * .1)), vowel = [[730, 1090], [530, 1840], [390, 1990], [570, 840], [440, 1020]][c % 5]; o.type = 'sawtooth'; o.frequency.setValueAtTime(hz1, t); o.frequency.linearRampToValueAtTime(hz1 * (ask && i === n - 1 ? 1.2 : .94), t + len); a.type = b.type = 'bandpass'; a.frequency.value = vowel[0]; b.frequency.value = vowel[1]; a.Q.value = 5; b.Q.value = 8; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.5, t + len * .25); g.gain.linearRampToValueAtTime(.0001, t + len * .92); o.connect(a); o.connect(b); a.connect(g); b.connect(g); g.connect(node); o.start(t); o.stop(t + len); }
  }

  /* ---------- where a sound comes from ---------- */
  /* a room answers: noise that dies away */
  function echo(secs, fall) { const n = Math.floor(ac.sampleRate * secs), b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, fall); } return b; }
  const ROOM = { hall: .34, temple: .42, house: .12, reef: .26, neon: .1, ember: .09, frost: .05 };
  /* how much stands between the ear and a point: 0 nothing, 1 a wall */
  function wall(p) { if (!ear || !ear.solids) return 0; const ax = ear.x, az = ear.z, dx = p.x - ax, dz = p.z - az, L = dx * dx + dz * dz; if (L < 4) return 0; let n = 0; for (const o of ear.solids) { if ((o.h || 1) < 1.7 || o.r < .5) continue; const k = ((o.x - ax) * dx + (o.z - az) * dz) / L; if (k < .06 || k > .94) continue; const q = Math.hypot(ax + dx * k - o.x, az + dz * k - o.z); if (q < o.r) n += Math.min(1, (o.r - q) / .6 + .3) * Math.min(1, o.r / 1.4); if (n >= 1) return 1; } return n; }
  /* a socket in the world: left or right, near or far, dull when something is in between */
  function place3(p, level = 1, far = 26) {
    if (!ac || ac.state !== 'running' || !ear) return null; const d = Math.hypot(p.x - ear.x, p.z - ear.z); if (d > far) return null; const g = ac.createGain(), f = ac.createBiquadFilter(), s = ac.createStereoPanner ? ac.createStereoPanner() : null; tune3({ g, f, s }, p, level, far, true); f.type = 'lowpass'; g.connect(f); if (s) { f.connect(s); s.connect(bus.sfx); } else f.connect(bus.sfx); setTimeout(() => { try { (s || f).disconnect(); } catch (e) { /* gone */ } }, 6000); return g;
  }
  function tune3(n, p, level, far, now) { const dx = p.x - ear.x, dz = p.z - ear.z, d = Math.hypot(dx, dz) || .01, w = wall(p), k = level * Math.pow(Math.max(0, 1 - d / far), 1.5) * (1 - w * .55), pan = Math.max(-.9, Math.min(.9, (dx * ear.rx + dz * ear.rz) / d * Math.min(1, d / 2.5))), cut = (17000 - 12500 * Math.min(1, d / far)) * (1 - w * .9) + 420 * w, t = ac.currentTime, set = (q, v) => (now ? q.setValueAtTime(v, t) : q.setTargetAtTime(v, t, .12)); set(n.g.gain, k); set(n.f.frequency, Math.max(300, cut)); if (n.s) set(n.s.pan, pan); return k; }
  function at(kind, p, level = 1) { if (!SFX[kind]) return; const n = place3(p, level); if (!n) return; route = n; try { SFX[kind](); } finally { route = null; } const w = CAPTION[kind]; if (w) caption(w, p); }

  /* ---------- the sound of a place: water, wind, rain, birds, all of it from somewhere ---------- */
  function bed(kind, mid, q, type = 'bandpass') { noise(400, .01, .0002); if (!hiss) return null; const s = ac.createBufferSource(), a = ac.createBiquadFilter(), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; s.buffer = hiss; s.loop = true; a.type = type; a.frequency.value = mid; a.Q.value = q; f.type = 'lowpass'; g.gain.value = 0; s.connect(a); a.connect(g); g.connect(f); if (p) { f.connect(p); p.connect(bus.sfx); } else f.connect(bus.sfx); s.start(); return { g, f, s: p, a, src: s }; }
  const chirp = (h) => { const n = 2 + Math.floor(Math.random() * 4); for (let i = 0; i < n; i++) tone(h + Math.random() * 500, .07 + Math.random() * .05, 'sine', .05, 'sfx', i * .11, 1.25 + Math.random() * .3); };
  function ambience(w) {
    if (!ac || ac.state !== 'running') return; if (!beds) { beds = {}; for (const [k, m, q, t] of [['fountain', 2300, .5], ['fall', 700, .4, 'lowpass'], ['sea', 480, .5, 'lowpass'], ['rain', 3800, .35], ['wind', 420, 1.6], ['fire', 900, .7]]) beds[k] = bed(k, m, q, t); if (!beds.fountain) { beds = null; return; } }
    const home = w.zone === 'home' && !w.away, t = ac.currentTime, off = (k) => beds[k].g.gain.setTargetAtTime(0, t, .3), r = Math.hypot(ear.x, ear.z) || 1, swell = .7 + .3 * Math.sin(t * .55) * Math.sin(t * .23 + 1); if (home) tune3(beds.fountain, { x: 0, z: 6.4 }, .075, 17); else off('fountain'); if (home) tune3(beds.fall, { x: 52, z: -31.5 }, .3, 34); else off('fall');
    if (home && r > 38) tune3(beds.sea, { x: ear.x / r * 74, z: ear.z / r * 74 }, .3 * swell, 42); else if (/^(cove)$/.test(w.zone) && !w.away) beds.sea.g.gain.setTargetAtTime(.13 * swell, t, .3); else off('sea');
    const roof = w.zone === 'house' || w.away; beds.rain.g.gain.setTargetAtTime(w.weather === 'rain' && (home || w.zone === 'house') ? (roof ? .035 : .07) : 0, t, .8); beds.rain.f.frequency.setTargetAtTime(roof ? 700 : w.shelter ? 1500 : 9000, t, .3);
    const gust = { frost: .1, skyreach: .09, sand: .05, moon: .025, ember: .03, home: .012 }[w.away ? '' : w.zone] || 0; beds.wind.g.gain.setTargetAtTime(gust * (.55 + .45 * Math.sin(t * .31) * Math.sin(t * .13 + 2)), t, .6); beds.wind.a.frequency.setTargetAtTime(340 + 190 * Math.sin(t * .21), t, .8); beds.wind.f.frequency.setTargetAtTime(6000, t, .5); if (w.fire) tune3(beds.fire, w.fire, .05, 10); else off('fire');
    chirpT -= .2; if (chirpT <= 0) { const night = w.hour > 20.5 || w.hour < 5, a = Math.random() * 6.283, d = 5 + Math.random() * 9, p = { x: ear.x + Math.sin(a) * d, z: ear.z + Math.cos(a) * d }; chirpT = night ? 1.2 + Math.random() * 2 : 2.5 + Math.random() * 6; if ((home || w.zone === 'grove') && w.weather !== 'rain' && w.weather !== 'snow') { const n = place3(p, night ? .35 : .8, 22); if (n) { route = n; if (night) for (let i = 0; i < 5; i++) tone(4300, .035, 'sine', .028, 'sfx', i * .055); else chirp(2300 + Math.random() * 1500); route = null; } } }
  }
  /* call this many times a second: where the ear is, which way it points, and what the place is like */
  function hear(w, dt) { ear = { x: w.x, z: w.z, rx: w.rx, rz: w.rz, solids: w.solids }; bedT -= dt; if (bedT > 0 || !ac) return; bedT = .2; const k = w.temple ? 'temple' : w.away ? 'hall' : w.zone; if (k !== room) { room = k; bus.wet.gain.setTargetAtTime(ROOM[k] || .02, ac.currentTime, .4); } ambience(w); }

  /* ---------- sounds in writing, for players who cannot hear them ---------- */
  const CAPTION = { thunder: 'Thunder', crack: 'Wood breaks', smash: 'Something shatters', creak: 'A door creaks', knock: 'A knock', slam: 'A heavy blow', chime: 'A chime', growl: 'Something growls' }; let cap = null;
  function caption(text, p) { if (!vol.words) return; if (!cap) { cap = document.createElement('div'); cap.className = 'w3-heard'; cap.setAttribute('aria-live', 'polite'); box.append(cap); } let way = ''; if (p && ear) { const dx = p.x - ear.x, dz = p.z - ear.z, side = dx * ear.rx + dz * ear.rz, front = dx * ear.rz - dz * ear.rx; way = Math.hypot(dx, dz) < 2 ? '' : Math.abs(side) > Math.abs(front) ? (side > 0 ? ' →' : ' ←') : front > 0 ? ' ↑' : ' ↓'; } const e = document.createElement('span'); e.textContent = '🔊 ' + text + way; cap.append(e); while (cap.children.length > 3) cap.firstChild.remove(); setTimeout(() => e.remove(), 2600); }

  /* volume panel */
  const btn = document.createElement('button'), panel = document.createElement('div'); btn.type = 'button'; btn.className = 'w3-sound'; btn.textContent = '🔊'; btn.setAttribute('aria-label', 'Sound settings'); panel.className = 'w3-panel w3-sound-panel'; panel.hidden = true;
  for (const k of Object.keys(NAMES)) { const l = document.createElement('label'), i = document.createElement('input'); l.textContent = NAMES[k]; i.type = 'range'; i.min = 0; i.max = 1; i.step = .05; i.value = vol[k]; i.oninput = () => { window.MKMute = false; vol[k] = Number(i.value); gains(); try { localStorage.setItem(KEY, JSON.stringify(vol)); } catch (e) {} if (k === 'voice' && !vol.voice && window.speechSynthesis) speechSynthesis.cancel(); }; l.appendChild(i); panel.appendChild(l); }
  btn.onclick = () => { start(); panel.hidden = !panel.hidden; };
  { const l = document.createElement('label'), i = document.createElement('input'); l.className = 'w3-words'; i.type = 'checkbox'; i.checked = !!vol.words; i.onchange = () => { vol.words = i.checked; try { localStorage.setItem(KEY, JSON.stringify(vol)); } catch (e) { /* private mode */ } }; l.append(i, 'Show sounds in writing'); panel.append(l); }
  box.append(btn, panel);
  const wake = () => start(); box.addEventListener('pointerdown', wake); addEventListener('keydown', wake);
  return { say, babble, at, hear, caption, listening: () => !!ac && ac.state === 'running', start, sfx: (n, p) => { if (p) return at(n, p); if (SFX[n]) SFX[n](); if (CAPTION[n]) caption(CAPTION[n]); }, place: (p) => { place = p; }, note: (s, level = .22) => tone(hz(262, s), level < .2 ? 1.4 : 1, 'triangle', level, 'sfx'),
    stop: () => { dead = true; clearInterval(timer); removeEventListener('keydown', wake); if (window.speechSynthesis) speechSynthesis.cancel(); if (ac) ac.close(); ac = null; } };
}
