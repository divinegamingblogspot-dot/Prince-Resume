/* marketerr 3D games. One engine, six modes. Build: see scripts/build_world3d.sh */
import { createGuide } from './map.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { time as clock, toon, outlineMaterial, styleAiko, makeSky, makeWater, windy, makeDrift, makePipeline, firstLevel, LEVELS } from './gfx.js';
import { MEADOW, nightFlora, glowAt, forgetGlow } from './plus/vivid.js';
import { createRelief } from './relief.js';
import { createCull } from './cull.js';
import { saved } from './lod.js';
import { groundMaterial, makeGrass, makeTree, makeRock, makeRidges, contactShadow, makeTrail, makeNumbers, heroPos } from './realism.js';
import { aikoMotion } from './aiko-fx.js';
import { createStory } from './story.js';
import { createSaga, CAST, SAFE, clearSpot } from './saga.js';
import { createFights } from './fight.js';
import { createHall, createGates } from './hall.js';
import { face } from './art.js';
import { createFx, album } from './fx.js';
import { makeRig, moveLength, COMBO } from './moves.js';
import { createLandscape } from './land.js';
import { setStyle, fit } from './look.js';
import { baseOf } from './dress.js';
import { createStudio } from './studio.js';
import { makePlan, taken, buildScenery } from './scenery.js';
import { makeStride, stage as moving3d } from './stride.js';
import { createParty, addCustom, ROSTER } from './party.js';
import { setConfig, CONF, AGE } from './conf.js';
import { loadAge, askAge } from './agegate.js';
import { createRomance } from './romance.js';
import { createRealm, ZONES, townFloor } from './realm.js';
import { createQuests } from './quests.js';
import { KINDS as ARMS, WEAPONS, weaponMesh } from './arms.js';
import { buildWorld } from './worlds.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const V = (x, y, z) => new THREE.Vector3(x, y, z);
import { readSave, watchdog, createSaves } from './saves.js';
import { createMonitor } from './plus/monitor.js';
import { createVoice } from './plus/voice.js';
import { STAGES } from './plus/talks.js';
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }, set(k, v) { if (store.frozen && k === 'mk:w3:quest') return; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }, frozen: false };
import { createAudio } from './audio.js';
import { EVENINGS } from './evenings.js';
import { createLife, daylight } from './life.js';
import { createHome } from './home.js';
import { createPets } from './pets.js';
import { createLoveQuests } from './lovequests.js';
import { createChat } from './chat.js';
import { createPhoto } from './photo.js';
import { createBonds } from './bonds.js';
import { createControls } from './controls.js';
import { createModels } from './models.js';
import { OUTFITS } from './shop.js';
import { event, words as eventWords } from './events.js';
import { track } from './net.js';
import { fetchModel } from './models.js';
import { lowData } from './plus/light.js';
import { picturePage } from './plus/gfxpage.js';
import { opts, setAll } from './opts.js';
import { loadMotion } from './mocap.js';
import { raise, hill, slope, lift, lower } from './hill.js';
import { createPlus, NEW_KINDS, isNew, ease, comfortPage, dressBox } from './plus/index.js';
import { tidyHud } from './hud.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const mats = {};
let RB;
const rbox = () => RB || (RB = new RoundedBoxGeometry(1, 1, 1, 4, .12));
const mat = (c) => mats[c] || (mats[c] = toon({ color: c }));
const glow = (c, k = 1.4) => mats['g' + c + k] || (mats['g' + c + k] = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k }));
/* rounder shapes where a mouse says it is a computer; phones keep the light ones */
const FINE = typeof matchMedia === 'function' && matchMedia('(pointer:fine)').matches;
function boulder() { const g = new THREE.IcosahedronGeometry(.5, 4), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .13 * Math.sin(x * 7.1 + 1.3) * Math.cos(z * 6.3) + .09 * Math.sin(y * 9.7 + x * 4.1) + .045 * Math.sin(z * 17 + y * 13); p.setXYZ(i, x * k, y * k, z * k); } g.computeVertexNormals(); return g; }
const G = { box: new THREE.BoxGeometry(1, 1, 1), ball: new THREE.SphereGeometry(.5, FINE ? 64 : 40, FINE ? 44 : 28), cone: new THREE.ConeGeometry(.5, 1, FINE ? 56 : 32, FINE ? 4 : 1), cyl: new THREE.CylinderGeometry(.5, .5, 1, FINE ? 64 : 36), rock: FINE ? boulder() : new THREE.DodecahedronGeometry(.5) };
function mesh(geo, color, sx, sy, sz, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(G[geo], mat(color)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m; }
const ELEMENTS = [{ name: 'Fire', c: '#ff6b35', i: '🔥' }, { name: 'Ice', c: '#6ecbff', i: '❄️' }, { name: 'Lightning', c: '#c58bff', i: '⚡' }, { name: 'Water', c: '#3f8cff', i: '💧' }, { name: 'Wind', c: '#5ff0c0', i: '🌪️' }, { name: 'Stone', c: '#e0b04a', i: '🪨' }];
/* two different elements on one enemy react */
const REACT = { 'Fire+Ice': ['Melt', 2.2], 'Fire+Lightning': ['Overload', 1.9], 'Ice+Lightning': ['Shatter', 1.7], 'Fire+Water': ['Vaporize', 2], 'Ice+Water': ['Freeze', 1.4], 'Lightning+Water': ['Electro-charge', 1.8], 'Fire+Wind': ['Swirl', 1.6], 'Ice+Wind': ['Swirl', 1.6], 'Lightning+Wind': ['Swirl', 1.6], 'Water+Wind': ['Swirl', 1.6], 'Fire+Stone': ['Crystallize', 1.3], 'Ice+Stone': ['Crystallize', 1.3], 'Lightning+Stone': ['Crystallize', 1.3], 'Water+Stone': ['Crystallize', 1.3] };

/* where Aiko stands behind the title, and which way she looks: over the village from the hill */
const TITLE = { at: [-13.6, 41.4], face: 2.86 };
function start(mode, stage, api) {
  raise(mode === 'quest'); const cfg = api.config || {}; setConfig(cfg.quest); addCustom(); loadAge();
  const diff = clamp(Number(cfg.difficulty) || 1, .5, 3), speed = api.speed || 1;
  const box = el('div', 'w3'), hud = el('div', 'w3-hud'), bar = el('div', 'w3-hp'), fill = el('i'), note = el('div', 'w3-note', 'Loading…'), stick = el('div', 'w3-stick'), knob = el('i'), pad = el('div', 'w3-pad');
  bar.appendChild(fill); stick.appendChild(knob);
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); }
  catch (e) { stage.appendChild(el('p', 'g-info', 'This game needs 3D graphics (WebGL), which this browser has switched off.')); return () => {}; }
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.domElement.className = 'w3-canvas'; renderer.domElement.tabIndex = 0;
  box.append(renderer.domElement, hud, bar, note, stick, pad); stage.appendChild(box);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, .1, 400);
  const sky = { quest: '#9fd3ff', survival: '#9fd3ff', dungeon: '#17132b', drive: '#141a35', arena: '#2a1b3d', city: '#bfe3ff' }[mode];
  scene.background = new THREE.Color(sky); scene.fog = new THREE.Fog(sky, 50, 170);
  const LOOK = {
    quest: { high: '#2a63e0', sun: '#ffe2a8', night: 0, shafts: .62, bloom: .42, threshold: .92, sat: 1.24, tint: '#fff3e6' },
    survival: { high: '#2a63e0', sun: '#ffe2a8', night: 0, shafts: .8, bloom: .45, threshold: .92, sat: 1.2, tint: '#fff3e6' },
    dungeon: { high: '#05030c', sun: '#8b6cff', night: .4, bloom: .85, threshold: .72, sat: 1.18, tint: '#f1e6ff' },
    drive: { high: '#03040d', sun: '#c9d6ff', night: 1, bloom: .3, threshold: .92, sat: 1.25, tint: '#e8f0ff' },
    arena: { high: '#0b0518', sun: '#ff7ad9', night: .8, bloom: .45, threshold: .85, sat: 1.22, tint: '#ffeafc' },
    city: { high: '#2f7ae0', sun: '#fff0c0', night: 0, shafts: .7, bloom: .4, threshold: .93, sat: 1.24, tint: '#fff6ea' } }[mode];
  const pm = new THREE.PMREMGenerator(renderer), envRT = pm.fromScene(new RoomEnvironment(), .04); pm.dispose(); scene.environment = envRT.texture; scene.environmentIntensity = mode === 'drive' ? .08 : .3;
  const dome = makeSky(scene.fog.color, LOOK.high, LOOK.sun, LOOK.night); scene.add(dome);
  const hemi = new THREE.HemisphereLight('#dbeaff', '#6a5578', 1.45), sun = new THREE.DirectionalLight('#ffedc8', 2.3); sun.position.set(18, 30, 12); scene.add(hemi, sun, sun.target);
  const back = new THREE.DirectionalLight({ dungeon: '#7a5cff', arena: '#ff5dd1', drive: '#4f8cff' }[mode] || '#9cc8ff', .7); back.position.set(-14, 12, -18); scene.add(back, back.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 90 }); sun.shadow.radius = 2.5; sun.shadow.bias = -.0004; sun.shadow.normalBias = .03;
  /* many identical small things drawn in one go */
  function instances(geo, color, n, place, material) { const im = new THREE.InstancedMesh(typeof geo === 'string' ? G[geo] : geo, material || mat(color), n), o = new THREE.Object3D(); for (let i = 0; i < n; i++) { place(o, i); o.updateMatrix(); im.setMatrixAt(i, o.matrix); } im.receiveShadow = true; scene.add(im); return im; }
  const ring = (min, max) => { const a = rnd(0, 6.283), d = Math.sqrt(rnd(min * min, max * max)); return [Math.cos(a) * d, Math.sin(a) * d]; };
  function meadow(r) { forgetGlow(); nightFlora(scene, r * .92, pipe.level === 'lite' ? 40 : touch ? 90 : 230, mode === 'quest' ? taken : null);
    scene.add(makeGrass(r, touch ? (pipe.level === 'lite' ? 1800 : 5200) : MEADOW[pipe.level] || 14000, 3, mode === 'quest' ? taken : null));
    if (mode !== 'quest') for (const c of ['#ffe066', '#ff8fb1', '#ffffff']) instances(new THREE.SphereGeometry(.5, 10, 7), c, 70, (o) => { const [x, z] = ring(5, r); o.position.set(x, .22, z); o.scale.setScalar(rnd(.16, .26)); o.rotation.set(0, 0, 0); });
    makeRidges(scene);
  }
      LOOK.cascades = true; const pipe = makePipeline(renderer, scene, cam, sun, LOOK);
  const chosen = store.get('mk:w3:gfx'), touch = matchMedia('(pointer:coarse)').matches;
  let auto = !LEVELS.includes(chosen);
  const size = () => { const w = box.clientWidth || 360, h = box.clientHeight || 480; pipe.size(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  const ro = new ResizeObserver(size); ro.observe(box); size(); pipe.set(auto ? (CONF.gfx > 0 && LEVELS[CONF.gfx] || firstLevel(renderer, touch)) : chosen); const dog = watchdog(); if (dog.times > 1 && pipe.level !== 'lite') pipe.set(LEVELS[Math.min(LEVELS.length - 1, LEVELS.indexOf(pipe.level) + dog.times - 1)]);
  const gfx = el('button', 'w3-gfx'); gfx.type = 'button'; const gfxLabel = () => { gfx.textContent = 'Graphics: ' + pipe.level[0].toUpperCase() + pipe.level.slice(1); };
  gfx.onclick = () => { auto = false; pipe.set(LEVELS[(LEVELS.indexOf(pipe.level) + 1) % LEVELS.length]); store.set('mk:w3:gfx', pipe.level); gfxLabel(); }; gfxLabel(); box.appendChild(gfx);
  const picture = { level: () => pipe.level, isAuto: () => auto, use: (l) => { auto = false; pipe.set(l); store.set('mk:w3:gfx', l); gfxLabel(); }, auto: () => { auto = true; try { localStorage.removeItem('mk:w3:gfx'); localStorage.removeItem('mk:w3:autogfx'); } catch (e) { /* private mode */ } half = false; pipe.set(firstLevel(renderer, touch)); pipe.sharpness(1); gfxLabel(); } };
  /* step down once or twice if the device cannot keep up */
  /* first a slightly smaller picture, then shadows on every second frame, then a lower level. What worked is remembered for the next visit.
     A screen that is held at 30 pictures (battery saver) gains nothing from this, so then everything is put back and left alone. */
  let frames = 0, spent = 0, easy = 0, half = false, before = 0, tries = 0, held = false, shadowTurn = 0, crawl = 0;
  const kept = auto && store.get('mk:w3:autogfx'); if (kept && LEVELS.indexOf(kept.l) > 0) { pipe.set(kept.l); pipe.sharpness(kept.f || 1); half = !!kept.h; }
  const keepAuto = () => store.set('mk:w3:autogfx', { l: pipe.level, f: pipe.fine, h: half });
  const tune = (raw) => {
    if (!auto || held || document.hidden) return;
    /* one long pause is only a hiccup; several in a row mean the picture is far too much for this device */
    if (raw > .4) { if (++crawl > 4 && pipe.level !== 'lite') { crawl = 0; pipe.set(LEVELS[LEVELS.indexOf(pipe.level) + 1]); pipe.sharpness(1); gfxLabel(); frames = spent = tries = 0; keepAuto(); } return; } crawl = 0; frames++; spent += raw; if (spent < 1.6) return; const fps = frames / spent; frames = spent = 0;
    if (fps < 50) {
      if (!tries) before = fps; easy = 0;
      if (++tries > 3 && fps < before * 1.06 && Math.abs(fps - 30) < 1.6) { held = true; half = false; pipe.sharpness(1); return; }
      if (pipe.fine > .87) pipe.sharpness(pipe.fine - .13); else if (!half && pipe.level !== 'lite') half = true; else if (pipe.fine > .74 && pipe.level !== 'lite') pipe.sharpness(pipe.fine - .13);
      else if (fps < 42 && pipe.level !== 'lite') { pipe.set(LEVELS[LEVELS.indexOf(pipe.level) + 1]); pipe.sharpness(1); gfxLabel(); tries = 0; easy = -20; } keepAuto();
    } else { if (fps > 57 && ++easy > 8) { easy = -8; if (pipe.fine < 1) pipe.sharpness(pipe.fine + .07); else if (half) half = false; keepAuto(); } }
  };
  const sunFollow = (p) => pipe.follow(p, hill(p.x, p.z));

  /* ---------- input ---------- */
  let wardrobe = null;
  const keys = {}, move = { x: 0, y: 0 }, acts = {}; let yaw = 0, pitch = .38, stickId = null, lookId = null, lx = 0, ly = 0, jumpHeld = false, dashHeld = false, hitHeld = false;
  const press = (a) => { acts[a] = true; };
  const kmap = { KeyJ: 'attack', KeyK: 'skill', KeyL: 'dodge', KeyE: 'use', KeyQ: 'swap', Space: 'jump', KeyH: 'ride', KeyV: 'sight', KeyC: 'view' };
  const padMove = { x: 0, y: 0, jump: false, attack: false }; let plus = null;
  /* everything a gamepad button can do; the rest of the game only ever sees presses and keys */
  const ACT = { one: 'Digit1', two: 'Digit2', three: 'Digit3', four: 'Digit4', burst: 'KeyR', menu: 'KeyP' };
  const ctl = createControls({ more: (body) => { picturePage(body, picture, mode === 'quest'); comfortPage(body, box, mode !== 'drive' && mode !== 'city'); }, box, mode, touch, land: { on: () => land.on, set: (v) => land.set(v) }, act: (a) => { if (ACT[a]) { if (party) party.onKey(ACT[a]); else if (a === 'menu') { const b = box.querySelector('.w3-optbtn'); if (b) b.click(); } } else if (a === 'map') { if (tips) tips.key('KeyM'); } else if (a === 'close') { if (party) party.close(); } else if (a === 'lock') lockOn(); else press(a); } });
  const kd = (e) => { if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; if (ctl.capture(e)) return; const c = ctl.code(e.code); if (/^(Arrow|Space|Tab)/.test(e.code) && !(party && party.open() && e.target.tagName === 'BUTTON')) e.preventDefault(); if (!c) return; keys[c] = true; if (e.repeat) return; if (party) party.onKey(c); if (kmap[c]) press(kmap[c]); if (c === 'KeyT' && !(party && party.open())) lockOn(); if (c === 'KeyG' && plus && !(party && party.open())) plus.emotes.toggle(); if (e.code === 'Escape' && plus) plus.emotes.close(); if (c === 'KeyN' && voice) voice.start(); if (monitor && /^F[34]$/.test(e.code)) { e.preventDefault(); monitor.set(e.code === 'F3' ? 'numbers' : 'bodies'); } if (tips) tips.key(c); };
  const ku = (e) => { const c = ctl.code(e.code); if (c) keys[c] = false; if (c === 'KeyN' && voice) voice.stop(); };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  const cv = renderer.domElement, land = createLandscape({ box, touch, store });
  const moveStick = (e) => { const r = land.of(stick), at = land.at(e); let x = (at.x - (stickAt ? stickAt.x : r.x)) / r.r, y = (at.y - (stickAt ? stickAt.y : r.y)) / r.r; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } move.x = x; move.y = y; knob.style.transform = `translate(${x * r.r * .58}px,${y * r.r * .58}px)`; stick.classList.toggle('on', l > .05); };
  let stickAt = null;
  stick.onpointerdown = (e) => { stickId = e.pointerId; stick.setPointerCapture(e.pointerId); moveStick(e); e.preventDefault(); };
  stick.onpointermove = (e) => { if (e.pointerId === stickId) moveStick(e); };
  stick.onpointerup = stick.onpointercancel = () => { stickId = null; stickAt = null; stick.classList.remove('on'); move.x = move.y = 0; knob.style.transform = ''; };
  cv.onpointerdown = (e) => { if (plus) plus.touched && plus.touched(); const at = land.at(e); lookId = e.pointerId; lx = at.x; ly = at.y; cv.setPointerCapture(e.pointerId); cv.focus(); e.preventDefault(); };
  cv.onpointermove = (e) => { if (e.pointerId !== lookId) return; const at = land.at(e); yaw -= (at.x - lx) * .008 * ctl.o.sens; pitch = clamp(pitch + (at.y - ly) * .004 * ctl.o.sens * (ctl.o.invert ? -1 : 1), .1, 1.1); lookedAt = performance.now(); lx = at.x; ly = at.y; };
  cv.onpointerup = cv.onpointercancel = () => { lookId = null; };
  const buttons = {}; let lookedAt = 0;
  function button(id, label) { const b = el('button', 'w3-btn', label); b.type = 'button'; b.dataset.act = id; b.onpointerdown = (e) => { e.preventDefault(); press(id); if (id === 'jump') jumpHeld = true; if (id === 'dodge') dashHeld = true; if (id === 'attack') hitHeld = true; }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { if (id === 'jump') jumpHeld = false; if (id === 'dodge') dashHeld = false; if (id === 'attack') hitHeld = false; }; pad.appendChild(b); buttons[id] = b; return b; }
  const full = el('button', 'w3-full', '⛶'); full.type = 'button'; full.setAttribute('aria-label', 'Full screen'); full.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen(); }; box.appendChild(full); const dots = el('button', 'w3-dots', '⋯'); dots.type = 'button'; dots.setAttribute('aria-label', 'Outfit, graphics and saving'); dots.onclick = () => box.classList.toggle('w3-more'); box.appendChild(dots);

  let noteT = 0; const say = (t, secs = 2.5) => { note.textContent = t; note.style.display = t ? '' : 'none'; noteT = secs; };

  /* ---------- world helpers ---------- */
  const solids = [], props = [];
  let relief = null;
  function ground(color, r) {
    const kind = { quest: 'meadow', survival: 'meadow', dungeon: 'stone', arena: 'arena', city: 'paving', drive: 'night' }[mode];
    const g = new THREE.Mesh(mode === 'quest' ? new THREE.RingGeometry(.01, r, 240, 100) : new THREE.CircleGeometry(r, 128), groundMaterial(color, kind)); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; scene.add(g); if (!relief) relief = createRelief({ renderer, scene, make: (k) => { if (ZONES[k] && k !== 'home') return townFloor(ZONES[k].ground, k, ZONES[k], true); const m = groundMaterial(color, k, true); if (k === 'hall') m.color = hall.floor.color; return m; } }); return g;
  }
  function tree(x, z) { const t = makeTree(mode === 'quest' && Math.random() < .18); t.scale.setScalar(rnd(.85, 1.3)); t.rotation.y = rnd(0, 6); t.position.set(x, 0, z); scene.add(t); const s = { x, z, r: .5, obj: t, kind: 'wood', hp: 3 }; solids.push(s); return s; }
  function rock(x, z) { const t = makeRock(); t.scale.set(rnd(1.2, 2.2), rnd(1, 1.6), rnd(1.2, 2.2)); t.rotation.y = rnd(0, 6); t.position.set(x, .3, z); scene.add(t); const s = { x, z, r: .8, obj: t, kind: 'stone', hp: 3 }; solids.push(s); return s; }
  function scatter(n, fn, min, max) { let tries = 0; for (let i = 0; i < n; i++) { const a = rnd(0, 7), d = rnd(min, max); const x = Math.cos(a) * d, z = Math.sin(a) * d; if (mode === 'quest' && taken(x, z, 2)) { if (tries++ < 400) i--; continue; } fn(x, z); } }
  function drop(s) { scene.remove(s.obj); const i = solids.indexOf(s); if (i > -1) solids.splice(i, 1); }
  function collide(p, r) { for (const s of solids) { const dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz), m = r + s.r; if (d < m && d > .001 && p.y < (s.h || 2.5)) { p.x = s.x + dx / d * m; p.z = s.z + dz / d * m; } } }

  function facade(color, h, night) {
    const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = color; g.fillRect(0, 0, 128, 128);
    const e = document.createElement('canvas'); e.width = e.height = 128; const q = e.getContext('2d'); q.fillStyle = '#000'; q.fillRect(0, 0, 128, 128);
    for (let y = 8; y < 120; y += 20) for (let x = 8; x < 120; x += 20) { const lit = Math.random() < (night ? .45 : .2); g.fillStyle = lit ? '#ffe7a8' : night ? '#141830' : '#cfe8ff'; g.fillRect(x, y, 12, 13); if (lit) { q.fillStyle = '#ffd27a'; q.fillRect(x, y, 12, 13); } }
    const map = new THREE.CanvasTexture(c), em = new THREE.CanvasTexture(e); map.colorSpace = em.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map, emissiveMap: em, emissive: '#ffffff', emissiveIntensity: night ? 1.2 : .25, roughness: .7 });
  }

  /* ---------- hero ---------- */
  const hero = new THREE.Group(); scene.add(hero);
  const P = { hp: 100, max: 100, atk: 10, vy: 0, y: 0, cd: 0, skillCd: 0, dodge: 0, inv: 0, el: 0, face: 0, swing: 0 };
  let mixer = null, clips = {}, cur = null;
  /* element aura under Aiko, slash arc and skill shockwave */
  const fxMat = (c, o) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(2), transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  const aura = new THREE.Mesh(new THREE.RingGeometry(.55, .72, 40), fxMat(ELEMENTS[0].c, .5)); aura.rotation.x = -Math.PI / 2; aura.position.y = .05;
  const slash = new THREE.Mesh(new THREE.RingGeometry(.9, 1.9, 32, 1, 0, 2.3), fxMat('#bfe4ff', 0)); slash.rotation.x = -Math.PI / 2; slash.position.y = 1;
  const wave = new THREE.Mesh(new THREE.RingGeometry(.82, 1, 64), fxMat('#ff6b35', 0)); wave.rotation.x = -Math.PI / 2; let waveT = 1;
  if (mode !== 'drive') hero.add(aura, slash); scene.add(wave);
  const shadowBlob = contactShadow(1.5); if (mode !== 'drive') hero.add(shadowBlob);
  /* the glider: two ribbed cloth wings that unfold when the jump button is held in the air */
  const glider = new THREE.Group(); if (mode === 'quest') { for (const s of [-1, 1]) { const w = new THREE.PlaneGeometry(1.9, 1.05, 12, 5), p = w.attributes.position, col = [], c1 = new THREE.Color('#ff7a9e'), c2 = new THREE.Color('#fff1d6'), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 1.9 + .5, v = p.getY(i) / 1.05 + .5; p.setXYZ(i, s * u * 1.95, .34 * Math.sin(u * 2.5) - v * v * .1 + Math.abs(Math.sin(u * 9.4)) * .035, (v - .55) * (1.15 - u * .62) - u * .34 - (1 - v) * Math.abs(Math.sin(u * 9.4)) * .22); c.copy(c2).lerp(c1, Math.min(1, u * 1.1 + (v > .86 ? .5 : 0))); col.push(c.r, c.g, c.b); } w.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); w.computeVertexNormals(); const m = new THREE.Mesh(w, toon({ vertexColors: true, side: THREE.DoubleSide, color: '#ffffff' }, false, .2)); m.castShadow = true; glider.add(m); for (let k = 0; k < 4; k++) { const rib = new THREE.Mesh(new THREE.CylinderGeometry(.012, .016, 1 - k * .16, 5), mat('#7a4a2c')); rib.rotation.x = Math.PI / 2; rib.position.set(s * (.06 + k * .56), .34 * Math.sin((.03 + k * .29) * 2.5) + .01, -.04 - k * .15); glider.add(rib); } } const bar = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, .62, 6), mat('#7a4a2c')); bar.rotation.z = Math.PI / 2; bar.position.y = -.12; glider.add(bar); glider.position.set(0, 2.14, .1); glider.visible = false; hero.add(glider); }
  const trail = makeTrail(); scene.add(trail.mesh); const numbers = makeNumbers(scene);
  const watching = V(0, 0, 0), skyTop = (c) => { if (dome.material.uniforms) { if (!noon.high) noon.high = dome.material.uniforms.high.value.clone(); if (!noon.day) noon.day = noon.high.clone(); noon.high.copy(c ? new THREE.Color(c).multiplyScalar(.55) : noon.day); } }; let motion = null, wonT = 0, felled = 0, shake = 0, hitStop = 0, heroRig = null, heroMove = null, heroGait = null;
  const fallbackBody = new THREE.Group(); mesh('cyl', '#7c6cff', .6, .9, .6, 0, .75, 0, fallbackBody); mesh('ball', '#ffd9c4', .55, .55, .55, 0, 1.45, 0, fallbackBody); mesh('ball', '#3b2a66', .6, .4, .6, 0, 1.65, -.04, fallbackBody); hero.add(fallbackBody);
  const sword = new THREE.Group(); mesh('box', '#e9f1ff', .08, .06, 1.1, 0, 0, .65, sword).material = glow('#bfe4ff', 1.6); mesh('box', '#ffd166', .3, .08, .08, 0, 0, .08, sword); sword.position.set(.45, 1, .1); hero.add(sword); sword.visible = false;
  function anim(name) { const a = clips[name]; if (!a || a === cur) return; a.reset().fadeIn(.18).play(); if (cur) cur.fadeOut(.18); cur = a; }
  let dead = false, aikoModel = null;
  store.frozen = false; const found = mode === 'quest' ? readSave() : null, save = (found ? found.save : store.get('mk:w3:' + mode)) || {};
  const outfits = Object.entries(OUTFITS).map(([id, o]) => [id, o[1]]).filter((o) => !(AGE.minor && o[0] === 'succubus')), wears = () => (mode === 'quest' ? save : store.get('mk:w3:quest') || {}).outfits || {};
  const level0 = (store.get('mk:w3:quest') || {}).level || 1;
  let outfit = store.get('mk:w3:outfit') || 'boss';
  if (!outfits.some((o) => o[0] === outfit && (o[1] <= level0 || wears()[o[0]]))) outfit = 'boss';
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  /* put Aiko in an outfit; used at the start and whenever she changes clothes */
  let look = store.get('mk:w3:style') || {}, dressing = 0; const wearLook = () => { if (!aikoModel) return; setStyle(aikoModel, look); if (heroGait) heroGait.reflow(); };
  let coarse = false, better = 0;
  function dressHero(id, done, sorry, busy, small) {
    const n = ++dressing, model = '/models/aiko/' + baseOf(id) + '.glb'; const ready = (g) => {
      if (dead || n !== dressing) return; const m = g.scene; m.userData.wear = id; m.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = true; } });
      styleAiko(m); setStyle(m, look); m.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; if (!o.userData.outline) o.castShadow = true; else if (pipe.level === 'lite') o.visible = false; } }); fit(m);
      if (heroRig) heroRig.restore(); if (motion) motion.restore(); if (aikoModel) { hero.remove(aikoModel); if (heroGait) heroGait.stop(); const old = aikoModel; old.traverse((o) => { if (o.isMesh) o.geometry.dispose(); }); } mixer = null; cur = null; clips = {};
      m.updateMatrixWorld(true); hero.remove(fallbackBody); hero.add(m); hero.updateMatrixWorld(true); const turn = hero.rotation.clone(); hero.rotation.set(0, 0, 0); hero.updateMatrixWorld(true); heroRig = makeRig(hero, m); heroGait = makeStride(hero, m, heroRig); hero.rotation.copy(turn); moving3d.hero = hero; moving3d.act = (name, len) => { heroMove = { name, t: 0, len: len || moveLength(name), keep: true }; };
      aikoModel = m; pipe.warm(); mixer = new THREE.AnimationMixer(m); for (const c of g.animations) clips[c.name] = mixer.clipAction(c); anim('Idle'); motion = aikoMotion(m); motion.mood('smile'); outfit = id; coarse = !!small && !lowData(); better = 7; if (done) done();
    };
    const local = small !== false && api.files && api.files[model]; if (local) { small = !!api.small; loader.load(local, ready, busy, sorry); } else fetchModel(model, 4, small).then((buf) => loader.parse(buf, '/models/', ready, sorry)).catch(() => loader.load(model, ready, busy, sorry));
  }
  if (mode !== 'drive') dressHero(outfit, () => say(intro, 6), () => say(intro, 6), (e) => { if (e.total) say('Loading Aiko… ' + Math.round(e.loaded / e.total * 100) + '%', 9); }, true);
  /* started with the small body: fetch the full one while nothing is going on, then change in a quiet moment */
  let full3d = null; function sharpen(dt, quiet) { if (!coarse) return; better -= dt; if (better > 0) return; if (!full3d) { full3d = 1; const id = outfit; fetchModel('/models/aiko/' + baseOf(id) + '.glb', 4).then((b) => { full3d = [id, b]; }).catch(() => { full3d = null; better = 60; }); return; } if (full3d === 1 || !quiet) return; const same = full3d[0] === outfit; full3d = null; coarse = false; if (same) dressHero(outfit, null, () => {}, null, false); }
  const closet = { outfits: () => outfits, wearing: () => outfit, style: () => { const o = look; return Object.assign({}, o, aikoModel ? setStyle(aikoModel, o) : {}); }, wear: (id) => { store.set('mk:w3:outfit', id); outfit = id; audio.sfx('ui'); say('Changing…', 2); dressHero(id, () => { say(OUTFITS[id][0] + ' on.', 2); if (wardrobe) wardrobe(); }, () => say('That outfit could not load. Check your connection.', 3)); }, restyle: (o) => { look = o ? Object.assign({}, look, o) : {}; store.set('mk:w3:style', look); wearLook(); } };

  /* companions' own 3D bodies, styled like Aiko */
  const load3d = createModels({ near: (p) => Math.hypot(p.x - hero.position.x, p.z - hero.position.z), loader, version: 4, dead: () => dead, lite: () => pipe.level === 'lite',
    /* villagers take the light file (about 1.3 MB instead of 3.3) except on a computer set to Ultra or higher */
    small: () => touch || !/^(extreme|max|ultra)$/.test(pipe.level) });

  /* ---------- enemies, effects ---------- */
  const inkLine = outlineMaterial(.003);
  const foes = [], fx = []; let kills = 0, score = 0;
  const KINDS = { slime: { hp: 22, v: 2.2, dmg: 6, c: '#58d68d' }, wisp: { hp: 16, v: 3.6, dmg: 5, c: '#ffb347' }, brute: { hp: 60, v: 1.7, dmg: 14, c: '#e5626f' }, boss: { hp: 420, v: 2, dmg: 22, c: '#8e44ec' }, queen: { hp: 650, v: 2.3, dmg: 20, c: '#ff3d9a' }, rival: { hp: 70, v: 3.4, dmg: 9, c: '#ff5dd1' }, hollow: { hp: 34, v: 3, dmg: 8, c: '#4a3d78' }, king: { hp: 1100, v: 2.1, dmg: 24, c: '#37e0ff' }, ...NEW_KINDS };
  function foe(kind, x, z, boost = 1) {
    const k = KINDS[kind], g = new THREE.Group(), fresh = isNew(kind), own = {}; if (mode === 'quest') boost *= CONF.enemyHp; boost *= ease().hp;
    if (fresh) plus.dress(kind, g, own);
    else if (kind === 'slime') mesh('ball', k.c, 1.2, .9, 1.2, 0, .45, 0, g);
    else if (kind === 'wisp') { mesh('ball', k.c, .7, .7, .7, 0, 1.3, 0, g); mesh('cone', '#ffd166', .5, .8, .5, 0, 1.9, 0, g); }
    else if (kind === 'rival') { mesh('cyl', k.c, .6, .9, .6, 0, .75, 0, g); mesh('ball', '#ffd9c4', .55, .55, .55, 0, 1.45, 0, g); mesh('box', '#e9f1ff', .08, .08, 1, .45, 1, .4, g); }
    else if (kind === 'hollow') { mesh('cone', '#241a44', 1.1, 1.7, 1.1, 0, .85, 0, g); mesh('ball', '#15102b', .52, .6, .52, 0, 1.55, 0, g); mesh('cone', '#3a2d66', .62, .7, .62, 0, 1.86, -.06, g); for (const s of [-1, 1]) mesh('ball', '#7ff3ff', .1, .07, .06, s * .1, 1.56, .25, g).material = glow('#7ff3ff', 3); mesh('box', '#bfe4ff', .07, .07, 1.1, .46, .95, .42, g).material = glow('#7f9cff', 1.4); }
    else { const s = kind === 'boss' || kind === 'queen' || kind === 'king' ? 2.4 : 1.3; mesh('box', k.c, s, s * 1.1, s * .8, 0, s * .65, 0, g); mesh('ball', k.c, s * .7, s * .7, s * .7, 0, s * 1.45, 0, g); mesh('cone', '#ffd166', s * .2, s * .5, s * .2, -s * .25, s * 1.95, 0, g); mesh('cone', '#ffd166', s * .2, s * .5, s * .2, s * .25, s * 1.95, 0, g); }
    const face = kind === 'boss' || kind === 'queen' ? 2.4 : kind === 'brute' ? 1.3 : 1; if (kind !== 'hollow' && !fresh) { mesh('ball', '#111111', .17, .17, .1, -.18 * face, kind === 'slime' ? .6 : kind === 'wisp' ? 1.35 : 1.45 * face, .5 * face * (kind === 'rival' || kind === 'wisp' ? .55 : .75), g); mesh('ball', '#111111', .17, .17, .1, .18 * face, kind === 'slime' ? .6 : kind === 'wisp' ? 1.35 : 1.45 * face, .5 * face * (kind === 'rival' || kind === 'wisp' ? .55 : .75), g); }
    for (const part of g.children.slice()) { if (!part.geometry || part.geometry.type === 'PlaneGeometry') continue; if (part.material === mat('#111111')) { const spark = new THREE.Mesh(G.ball, glow('#ffffff', 1.3)); spark.scale.set(.3, .3, .3); spark.position.set(.22, .22, .5); part.add(spark); continue; }
      const line = new THREE.Mesh(part.geometry, inkLine); line.userData.outline = true; line.visible = pipe.level !== 'lite'; part.add(line); }
    g.position.set(x, 0, z); scene.add(g); g.add(contactShadow(kind === 'boss' ? 4.4 : kind === 'brute' ? 2.4 : 1.6));
    if (kind === 'boss') { const aura = new THREE.Mesh(new THREE.TorusGeometry(2.2, .14, 8, 40), glow('#c58bff', 2)); aura.rotation.x = Math.PI / 2; aura.position.y = .15; g.add(aura); }
    const mark = mesh('ball', '#fff', .25, .25, .25, 0, kind === 'boss' ? 6 : 2.6, 0, g); mark.visible = false;
    const f = { kind, g, hp: k.hp * boost * diff, v: k.v * speed, dmg: k.dmg * diff * ease().hit, r: kind === 'boss' ? 1.6 : /shell|mimic/.test(kind) ? .8 : .6, hit: 0, el: null, mark, slow: 0, ...own }; foes.push(f); return f;
  }
  function burst(x, y, z, color, n = 8) { for (let i = 0; i < n; i++) { const m = mesh('ball', color, .2, .2, .2, x, y, z); m.material = glow(color, 1.8); m.castShadow = false; scene.add(m); fx.push({ m, v: V(rnd(-4, 4), rnd(1, 5), rnd(-4, 4)), t: .45 }); } }
  function hurt(f, dmg, element, quiet) {
    if (f.inv > 0) { if (!quiet) numbers.add(f.g.position.x, 2.3, f.g.position.z, 0, '#9fb4d8'); return; }
    dmg *= (P.mul || 1) * (zen > 0 ? 1.5 : 1); if (plus) dmg = plus.before(f, dmg, element); const met = f.el; if (!quiet && fx2) { const c = fx2.hit(); dmg *= 1 + c; if (party) party.stat('combo', fx2.combo(), true); } if (f.guard) dmg *= 1 - f.guard; if (element != null && f.weak === element) dmg *= 1.4; const crit = Math.random() < (P.crit || 0) + (plus ? plus.luck() : 0); if (crit) dmg *= 1 + (P.critd || .5);
    if (element != null) {
      if (f.el != null && f.el !== element) { const r = REACT[[f.el, element].sort().map((i) => ELEMENTS[i].name).join('+')]; if (r) { dmg *= r[1]; if (r[0] === 'Freeze') f.slow = 5; if (r[0] === 'Crystallize') P.shield = Math.max(P.shield || 0, P.max * .12); if (r[0] === 'Swirl') for (const o of foes) if (o !== f && o.g.position.distanceTo(f.g.position) < 5) { o.hp = Math.max(1, o.hp - dmg * .5); o.hit = .15; } if (plus) plus.react(r[0], f, met === 4 ? element : met); if (mode !== 'quest') say(r[0] + '!', 1); burst(f.g.position.x, 1.5, f.g.position.z, '#ffffff', 6); } f.el = null; f.mark.visible = false; }
      else { f.el = element; f.mark.material = mat(ELEMENTS[element].c); f.mark.visible = true; }
      if (element === 1) f.slow = 2.5;
    }
    numbers.add(f.g.position.x, /^(boss|queen|king)$/.test(f.kind) ? 5 : 2.1, f.g.position.z, dmg, element != null ? ELEMENTS[element].c : crit ? '#ffd166' : quiet ? '#ffe9a8' : '#ffffff', crit ? 1.5 : 1); if (!quiet) { hitStop = .045; if (plus) plus.struck(f, element != null ? ELEMENTS[element].c : crit ? '#ffd166' : '#fff1c9', crit); if (!box.classList.contains('w3-calm')) shake = Math.max(shake, .12); }
    f.hp -= dmg; f.hit = .15; f.angry = true; burst(f.g.position.x, 1, f.g.position.z, KINDS[f.kind].c, 4);
    if (f.hp <= 0 && f.on && f.on.length) f.hp = 1;                       // a story moment is still due before this fight can end
    if (f.hp <= 0 && foes.includes(f)) { if (!(fights && f.person) && !(plus && plus.fling(f))) fx.push({ m: f.g, v: V(0, 1.5, 0), t: .32, die: .32, s: f.g.scale.x }); burst(f.g.position.x, 1.2, f.g.position.z, '#ffffff', 10); foes.splice(foes.indexOf(f), 1); if (fights) fights.defeat(f); kills++; felled++; if (/^(boss|queen|king)$/.test(f.kind) || (felled >= 3 && !foes.some((o) => o.angry))) { felled = 0; wonT = .7; } score += f.kind === 'king' ? 4000 : f.kind === 'queen' ? 2500 : f.kind === 'boss' ? 1000 : f.kind === 'brute' ? 60 : f.kind === 'rival' ? 150 : 25; onKill(f); }
  }
  function damage(d) {
    /* a dodge at the last moment slows everything down and sharpens the next hits */
    if (P.dodge > .3 && zen <= 0 && mode === 'quest' && CONF.perfectOn && !over) { zen = 4; slowT = 1.5; ctl.buzz(45, .4); P.inv = Math.max(P.inv, .9); say('Perfect dodge! +50% damage', 1.6); audio.sfx('zen'); waveT = 0; wave.position.set(hero.position.x, .3, hero.position.z); wave.material.color.set('#9fe8ff').multiplyScalar(2.4); box.classList.remove('w3-zen'); void box.offsetWidth; box.classList.add('w3-zen'); if (party) party.stat('perfect'); return; }
    if (P.inv > 0 || over || lost) return; d *= (1 - (P.guard || 0)) * (1 - (P.ward || 0)); if (P.shield > 0) { const a = Math.min(P.shield, d); P.shield -= a; d -= a; } P.hp -= d; P.inv = .7; shake = .35; if (plus) plus.struckBy(foes.slice().sort((a, b) => a.g.position.distanceToSquared(hero.position) - b.g.position.distanceToSquared(hero.position))[0], .5 + d / P.max * 5); ctl.buzz(90, .8); if (d > 0 && P.swing <= 0) heroMove = { name: 'hit', t: 0, len: .34 }; burst(hero.position.x, 1.2, hero.position.z, '#ff3355'); if (P.hp <= 0) { track('fell', true); P.hp = 0; const from = foes.slice().sort((a, b) => a.g.position.distanceToSquared(hero.position) - b.g.position.distanceToSquared(hero.position))[0], falls = !!plus && plus.collapse(from), then = (go) => { if (!falls) return go(); lost = true; P.inv = 9; setTimeout(() => { lost = false; if (dead) return; plus.rise(); P.inv = 1; go(); }, 1700); };
      if (party && party.active()) return then(() => party.exit('You fell. Rest up and try again.')); if (realm && realm.zone() !== 'home') return then(() => { realm.home(); say('You fell. A waypoint brought you home.', 4); }); end('You fell.'); } }
  let over = false, lost = false; function end(msg) { if (over) return; over = true; say(msg, 99); api.over(Math.round(score)); }

  /* ---------- modes ---------- */
  let update = () => {}, onKill = () => {}, onUse = () => {}, info = () => '', intro = '', limit = 60, noFight = false, canChop = false, canGlide = false;
  const chest = (x, z) => { const c = new THREE.Group(); mesh('box', '#b9792f', 1.2, .7, .8, 0, .35, 0, c); mesh('box', '#ffd166', 1.25, .15, .85, 0, .75, 0, c); c.position.set(x, 0, z); scene.add(c); return { g: c, x, z }; };
  const person = (x, z, color) => { const g = new THREE.Group(); mesh('cyl', color, .7, 1.1, .7, 0, .9, 0, g); mesh('ball', '#f1c7a5', .6, .6, .6, 0, 1.75, 0, g); mesh('cone', '#ffd166', .35, .6, .35, 0, 3, 0, g).rotation.x = Math.PI; g.position.set(x, 0, z); scene.add(g); solids.push({ x, z, r: .5 }); return { g, x, z }; };
  const near = (o, d = 2.4) => Math.hypot(hero.position.x - o.x, hero.position.z - o.z) < d;
  const gain = (xp) => { save.xp = (save.xp || 0) + Math.round(xp * ease().xp); save.level = save.level || 1; while (save.xp >= save.level * 100) { save.xp -= save.level * 100; save.level++; P.max += 12; P.hp = P.max; P.atk += 2; say('Level ' + save.level + '! New power.', 2.5); } };

  let fights = null, fx2 = null, zen = 0, slowT = 0, hall = null, gates = null, campfire = null, saga = null, questStart = null, party = null, romance = null, realm = null, quests = null, pets = null, ultT = 0, ultRings = [];
  if (mode === 'quest') {
    limit = 70; canGlide = true; makePlan(); ground('#86d86a', 74); const sea = makeWater(240, '#1666c4', '#43d6d0'); sea.position.y = -.4; scene.add(sea); meadow(70);
    const beach = new THREE.Mesh(new THREE.RingGeometry(72, 78, 64), mat('#ffe3a3')); beach.rotation.x = -Math.PI / 2; beach.position.y = -.15; scene.add(beach);
    scatter(60, tree, 10, 68); scatter(30, rock, 8, 68);
    const tower = mesh('cyl', '#c9b8a0', 5, 9, 5, -24, 4.5, -20); scene.add(tower); solids.push({ x: -24, z: -20, r: 2.6, h: 9 }); mesh('cyl', '#b39c7d', 6, .6, 6, -24, 9.2, -20, scene);
    save.level = save.level || 1; save.quest = save.quest || 0; save.n = save.n || 0; save.chests = save.chests || [];
    P.max = 100 + (save.level - 1) * 12; P.hp = P.max; P.atk = 10 + (save.level - 1) * 2;
    const goal = Math.max(1, Number(cfg.quest_kills) || 6), bossHp = clamp(Number(cfg.boss_hp) || 1, .5, 4);
    questStart = () => {
      fights = createFights({ rage: (f) => { audio.sfx('slam'); shake = Math.max(shake, .5); story.shout(f.name, 'Enough. Now I am angry.'); box.classList.remove('w3-rage'); void box.offsetWidth; box.classList.add('w3-rage'); }, scene, hero, foes, foe, P, damage, burst, hurt, story, box, load3d, audio, solids });
      fx2 = createFx({ renderer, scene, box, cam, pipe, sun, hemi, audio, hero, lite: pipe.level === 'lite', day: () => (life ? Number(life.clock().split(' ')[1]) : 1) });
      hall = createHall(scene, pipe.level === 'lite'); gates = createGates(scene, hero, solids, clearSpot);
      campfire = new THREE.Group(); for (let i = 0; i < 5; i++) { const l = mesh('cyl', '#5a3a22', .22, 1.3, .22, 0, .2, 0, campfire); l.rotation.set(1.25, i * 1.256, 0, 'YXZ'); } const flame = mesh('cone', '#ffb347', .7, 1.3, .7, 0, .8, 0, campfire); flame.material = glow('#ff8a2a', 2.6); const warm = new THREE.PointLight('#ff9a4d', 26, 16); warm.position.y = 1.4; campfire.add(warm); campfire.flame = flame; campfire.position.set(27, 0, 34); campfire.visible = false; scene.add(campfire); clearSpot(solids, 27, 34);
      const drop = (f) => { f.gone = true; if (f.person) fights.release(f); const i = foes.indexOf(f); if (i >= 0) foes.splice(i, 1); scene.remove(f.g); };
      saga = createSaga({ zone: () => (realm ? realm.zone() : 'home'), shape: (g, id, c) => realm.shape(g, id, c), beaten: (id) => !!realm.status().beat[id], finished: () => {}, love: (o) => fx2.begin({ ...o, day0: life ? life.clock().split(' ')[1] : 1 }), loveEnd: () => fx2.end(), heat: (n) => { const id = Object.keys(save.lovers || {}).find((k) => romance && romance.figure(k) === n); return id ? save.lovers[id] : save.love * 9; }, rig: () => heroRig, stat: (k) => party && party.stat(k), sfx: (k) => audio.sfx(k), snow: (on) => fx2.snow(on), still: (on) => fx2.still(on), gone: () => dead, lite: pipe.level === 'lite', note: (s, v) => audio.note(s, v), indoors: () => !!realm && realm.zone() === 'house', bounds: () => P.zone || null, hour: (h) => { if (h != null && life) life.setHour(h); return life ? life.hour() : 12; }, fireworks: (n) => { for (let i = 0; i < n; i++) setTimeout(() => { if (!dead) fx2.firework(hero.position.x + rnd(-14, 14), rnd(9, 15), hero.position.z + rnd(8, 20), ['#ff7ab0', '#ffd166', '#8fd3ff', '#9dffc4', '#c79bff'][i % 5]); }, i * 520); }, tough: () => clamp(P.atk * (P.mul || 1) / 13, 1, 14), fights: () => fights, party: () => party, drop, fond: (id, n) => romance.add(id, n), gate: (id) => gates.list().find((g) => g.id === id), abyss: () => party.abyss(), fire: (on) => { if (campfire.visible !== on) campfire.visible = on; }, calm: () => { if (heroRig) heroRig.restore(); heroMove = null; },
        others: () => (romance ? romance.folk().map((f) => romance.figure(f.id)) : []).filter((n) => n && n.name), life: () => motion, box, solids, load3d, scene, hero, foes, foe, hurt, save, P, story, chest, burst, gain, goal, bossHp, queenHp: KINDS.queen.hp * bossHp * diff, aura,
        paused: () => !!(party && party.active()) || !!(realm && realm.zone() !== 'home'), framed: (on, mood) => { box.classList.toggle('w3-kiss', on); box.dataset.mood = on && mood || ''; }, room: (r, dim) => home && home.stage(r, dim), hd: (on) => pipe.cine(on), keep: () => store.set('mk:w3:quest', save), addScore: (n) => { score += n; }, solid: (sx, sz) => solids.push({ x: sx, z: sz, r: .5 }) });
      update = saga.update; onKill = saga.kill; onUse = saga.use; info = () => 'Lv ' + save.level + ' · Score ' + Math.round(score);   /* the quest itself is in the tracker under the map */
    };
  }

  if (mode === 'dungeon') {
    limit = 17; ground('#3a3357', 19); hemi.intensity = 1.2; sun.intensity = 1.3;
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, x = Math.sin(a) * 17.4, z = Math.cos(a) * 17.4; mesh('cyl', '#2b2444', .35, 2.6, .35, x, 1.3, z, scene); mesh('cone', '#ff9a3c', .6, 1, .6, x, 3, z, scene).material = glow('#ff8a2a', 2.2); if (i % 2 === 0) { const l = new THREE.PointLight('#ff8a3c', 40, 16); l.position.set(x * .9, 3, z * .9); scene.add(l); } }
    const rune = new THREE.Mesh(new THREE.RingGeometry(6, 6.4, 48), glow('#8b6cff', 1.6)); rune.rotation.x = -Math.PI / 2; rune.position.y = .03; scene.add(rune);
    for (let i = 0; i < 70; i++) { const [x, z] = ring(3, 18), k = makeRock('#6a5f95', false); k.position.set(x, .03, z); k.scale.setScalar(rnd(.12, .42)); k.rotation.y = rnd(0, 6); scene.add(k); }
    const stoneWall = groundMaterial('#6a5c96', 'stone');
    for (let i = 0; i < 34; i++) { const a = i / 34 * Math.PI * 2; const w = mesh('box', '#554b7d', 3.6, rnd(2.5, 4), 1.4, Math.sin(a) * 19, 1.5, Math.cos(a) * 19, scene); w.geometry = rbox(); w.material = stoneWall; w.rotation.y = a; }
    let floor = 0, wait = 2;
    update = (dt) => { if (foes.length) return; wait -= dt; if (wait > 0) return; wait = 2.5; if (floor) { P.hp = Math.min(P.max, P.hp + P.max * .3); P.atk += 1.5; score += floor * 100; } floor++; const boost = 1 + floor * .14;
      if (floor % 5 === 0) foe('boss', 0, -12, floor / 8); else for (let i = 0; i < Math.min(12, 2 + floor); i++) { const a = rnd(0, 7); foe(['slime', 'wisp', 'brute', 'thorn', 'shell', 'prism', 'mole'][Math.floor(rnd(0, Math.min(7, 1 + floor / 2)))], Math.cos(a) * 14, Math.sin(a) * 14, boost); }
      say(floor % 5 === 0 ? 'Floor ' + floor + ': boss' : 'Floor ' + floor, 2); };
    info = () => 'Floor ' + floor + ' · Enemies ' + foes.length + ' · Score ' + Math.round(score);
    intro = 'Clear each floor. Every 5th floor has a boss.';
    P.stat = () => ({ floor });
  }

  if (mode === 'survival') {
    limit = 50; canChop = true; ground('#86c06c', 54); meadow(52); const water = makeWater(240, '#14589e', '#3cc4c4'); water.position.y = -.4; scene.add(water); scatter(55, tree, 6, 50); scatter(28, rock, 8, 50);
    let wood = 0, stone = 0, time = 0, nights = 0, night = false, spawn = 0; const turrets = [], fires = [];
    const day = 45, dark = 35;
    const chopped = (s) => { if (s.kind === 'wood') { wood += 3; P.woodTotal = (P.woodTotal || 0) + 3; } else stone += 2; score += 5; drop(s); say('+' + (s.kind === 'wood' ? '3 wood' : '2 stone'), 1); setTimeout(() => { if (!dead) scatter(1, s.kind === 'wood' ? tree : rock, 16, 48); }, 15000); };
    P.chop = () => { const f = V(Math.sin(P.face), 0, Math.cos(P.face)); for (const s of solids.slice()) { if (!s.kind) continue; const dx = s.x - hero.position.x, dz = s.z - hero.position.z, d = Math.hypot(dx, dz); if (d < 2.6 && (dx * f.x + dz * f.z) / (d || 1) > .2) { s.hp--; burst(s.x, 1, s.z, s.kind === 'wood' ? '#8a5a34' : '#8d91a3', 6); if (s.hp <= 0) chopped(s); return; } } };
    const spot = () => [hero.position.x + Math.sin(P.face) * 2.2, hero.position.z + Math.cos(P.face) * 2.2];
    const builds = { wall: () => { if (wood < 5) return say('A wall needs 5 wood'); wood -= 5; const [x, z] = spot(); const m = mesh('box', '#a9743f', 1.8, 1.8, 1.8, x, .9, z, scene); m.geometry = rbox(); solids.push({ x, z, r: 1, obj: m }); }, fire: () => { if (wood < 8) return say('A campfire needs 8 wood'); wood -= 8; const [x, z] = spot(); mesh('cyl', '#5b3a22', 1.2, .3, 1.2, x, .15, z, scene); mesh('cone', '#ff8c2a', .8, 1.2, .8, x, .8, z, scene); const l = new THREE.PointLight('#ff9a3c', 20, 14); l.position.set(x, 2, z); scene.add(l); fires.push({ x, z }); }, turret: () => { if (wood < 10 || stone < 8) return say('A turret needs 10 wood and 8 stone'); wood -= 10; stone -= 8; const [x, z] = spot(); mesh('cyl', '#6b708a', 1.2, 1.4, 1.2, x, .7, z, scene); mesh('ball', '#6ef3d6', .7, .7, .7, x, 1.7, z, scene); solids.push({ x, z, r: .7 }); turrets.push({ x, z, cd: 0 }); } };
    P.builds = builds;
    update = (dt) => { time += dt; const t = time % (day + dark), now = t > day; if (now !== night) { night = now; if (!night) { nights++; score += 1000; say('Sunrise. You survived night ' + nights + '.', 3); for (const f of foes.splice(0)) scene.remove(f.g); } else say('Night falls. Defend yourself!', 3); }
      const k = night ? .25 : 1; hemi.intensity += (1.7 * k - hemi.intensity) * dt; sun.intensity += (1.4 * k - sun.intensity) * dt; scene.background.lerp(new THREE.Color(night ? '#0c1230' : '#9fd3ff'), dt); scene.fog.color.copy(scene.background);
      const su = dome.material.uniforms; su.night.value += ((night ? 1 : 0) - su.night.value) * dt; su.high.value.lerp(new THREE.Color(night ? '#02030d' : '#2a63e0'), dt); water.material.uniforms.glint.value = night ? .35 : 1;
      if (night) { spawn -= dt; if (spawn <= 0 && foes.length < 6 + nights * 2) { const a = rnd(0, 7); foe(['slime', 'slime', 'wisp', 'brute'][Math.floor(rnd(0, Math.min(4, 2 + nights)))], clamp(hero.position.x + Math.cos(a) * 18, -48, 48), clamp(hero.position.z + Math.sin(a) * 18, -48, 48), 1 + nights * .15); spawn = Math.max(1, 3 - nights * .3); } }
      for (const u of turrets) { u.cd -= dt; if (u.cd > 0) continue; const f = foes.find((f) => Math.hypot(f.g.position.x - u.x, f.g.position.z - u.z) < 12); if (f) { u.cd = 1; burst(f.g.position.x, 1.5, f.g.position.z, '#6ef3d6', 5); hurt(f, 9); } }
      for (const c of fires) if (near(c, 3.5)) P.hp = Math.min(P.max, P.hp + 4 * dt);
    };
    info = () => (night ? '🌙 Night ' : '☀️ Day ') + (nights + 1) + ' · Wood ' + wood + ' · Stone ' + stone + ' · Score ' + Math.round(score);
    intro = 'Attack trees and rocks to gather. Build before night.';
    P.stat = () => ({ woodTotal: P.woodTotal || 0, nights });
  }

  if (mode === 'arena') {
    limit = 20; ground('#4b3a6b', 22); const rope = new THREE.Mesh(new THREE.TorusGeometry(21, .3, 8, 80), glow('#ff5dd1', 1.8)); rope.rotation.x = Math.PI / 2; rope.position.y = .5; scene.add(rope);
    for (const [r, c] of [[6, '#6ef3d6'], [13, '#8b6cff']]) { const m = new THREE.Mesh(new THREE.RingGeometry(r, r + .25, 64), glow(c, 1.5)); m.rotation.x = -Math.PI / 2; m.position.y = .03; scene.add(m); }
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, x = Math.sin(a) * 26, z = Math.cos(a) * 26; mesh('box', '#2e2350', 4, 5, 4, x, 2.5, z, scene); mesh('box', '#6ef3d6', .4, 6, .4, x * .9, 3, z * .9, scene).material = glow(['#6ef3d6', '#ff5dd1', '#ffd166'][i % 3], 2); }
    for (const [x, z] of [[8, 8], [-8, 8], [8, -8], [-8, -8]]) { mesh('cyl', '#8173ab', 2, 3.5, 2, x, 1.75, z, scene); solids.push({ x, z, r: 1.1 }); }
    let round = 0, wait = 2;
    update = (dt) => { if (foes.length) return; wait -= dt; if (wait > 0) return; wait = 3; if (round) { score += 500; P.hp = P.max; } round++; const n = Math.min(6, 1 + Math.ceil(round / 2)); for (let i = 0; i < n; i++) { const a = i / n * 6.28 + 3.14; foe('rival', Math.sin(a) * 16, Math.cos(a) * 16, 1 + round * .12); } say('Round ' + round, 2); };
    info = () => 'Round ' + round + ' · Rivals ' + foes.length + ' · Score ' + Math.round(score);
    intro = 'Beat the rival bots. Mix elements for big damage.';
    P.stat = () => ({ round });
  }

  if (mode === 'city') {
    limit = 46; noFight = true; ground('#b9c4cf', 52); scatter(36, tree, 38, 50); for (let i = -40; i <= 40; i += 40) { mesh('box', '#5c6470', 100, .05, 6, 0, .03, i, scene); mesh('box', '#5c6470', 6, .06, 100, i, .03, 0, scene); }
    const label = (text, x, y, z) => { const c = document.createElement('canvas'); c.width = 512; c.height = 96; const g = c.getContext('2d'); g.fillStyle = '#17130f'; g.fillRect(0, 0, 512, 96); g.fillStyle = '#fff'; g.font = '600 44px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 50, 490); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c) })); s.scale.set(8, 1.5, 1); s.position.set(x, y, z); scene.add(s); };
    const places = [['Websites', '/studio', '#5b4be0'], ['SEO', '/hire/seo-services-small-business-delhi', '#22a06b'], ['Automation', '/landing-pages/automation', '#e2a400'], ['E-commerce', '/landing-pages/ecommerce-operations', '#e5484d'], ['Projects', '/work', '#3b82f6'], ['Start a project', '/start-a-project', '#d946a6'], ['All games', '/play', '#0ea5a5'], ['About', '/about', '#8a5a34']];
    const doors = places.map(([name, url, c], i) => { const a = i / 8 * 6.283 + .39, x = Math.sin(a) * 30, z = Math.cos(a) * 30, h = 7 + (i % 3) * 2; mesh('box', c, 7, h, 7, x, h / 2, z, scene).material = facade(c, h); mesh('box', '#f4f1ea', 7.6, .4, 7.6, x, h + .2, z, scene); solids.push({ x, z, r: 4.2, h: h }); label(name, x, h + 1.4, z); return { name, url, x: x * .82, z: z * .82 }; });
    const stars = []; scatter(20, (x, z) => { const m = mesh('rock', '#ffd166', .8, .8, .8, x, 1, z, scene); stars.push(m); }, 5, 24);
    let t = 0, door = null;
    update = (dt) => { t += dt; for (const s of stars) { s.rotation.y += dt * 2; if (s.visible && near(s.position, 1.3)) { s.visible = false; score += 100; burst(s.position.x, 1, s.position.z, '#ffd166'); api.score(score); if (stars.every((q) => !q.visible)) { score += Math.max(0, Math.round(3000 - t * 10)); end('All stars collected!'); } } }
      const d = doors.find((d) => near(d, 3.5)); if (d !== door) { door = d; if (d) say('Press Use to visit ' + d.name, 3); } };
    onUse = () => { if (door) location.assign(door.url); };
    info = () => 'Stars ' + stars.filter((s) => !s.visible).length + '/20 · Score ' + Math.round(score);
    intro = 'Explore marketerr City. Collect stars and visit the buildings.';
    P.stat = () => ({ stars: stars.filter((s) => !s.visible).length });
  }

  if (mode === 'drive') {
    noFight = true; limit = 118; ground('#232844', 175);
    const wet = groundMaterial('#2b3150', 'night');
    for (let i = -5; i <= 5; i++) { mesh('box', '#3a4160', 240, .05, 8, 0, .03, i * 22, scene).material = wet; mesh('box', '#3a4160', 8, .06, 240, i * 22, .03, 0, scene).material = wet; }
    const cols = ['#6c5ce7', '#00b894', '#e17055', '#0984e3', '#fd79a8'];
    const towers = ['#2a2f55', '#33294f', '#1f3352'].map((c) => facade(c, 10, true));
    hemi.intensity = 1.1; sun.intensity = .9;
    instances('box', '', 520, (o, i) => { const line = (i % 10) - 5; const along = -115 + Math.floor(i / 20) * 9; o.rotation.set(0, i % 20 < 10 ? 0 : Math.PI / 2, 0); o.position.set(i % 20 < 10 ? line * 22 : along, .07, i % 20 < 10 ? along : line * 22); o.scale.set(.25, .02, 3); }, glow('#ffe9a3', .9));
    instances('ball', '', 100, (o, i) => { o.position.set((i % 10 - 5) * 22 + 4.3, 4.2, (Math.floor(i / 10) - 5) * 22 + 4.3); o.rotation.set(0, 0, 0); o.scale.setScalar(.8); }, glow('#ffd28a', 2.5));
    instances('cyl', '#3a3f5c', 100, (o, i) => { o.position.set((i % 10 - 5) * 22 + 4.3, 2.1, (Math.floor(i / 10) - 5) * 22 + 4.3); o.rotation.set(0, 0, 0); o.scale.set(.18, 4.2, .18); });
    for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) { const x = i * 22 + 11, z = j * 22 + 11, h = rnd(5, 18); mesh('box', '#222744', 11, h, 11, x, h / 2, z, scene).material = towers[Math.floor(rnd(0, towers.length))]; mesh('box', cols[Math.floor(rnd(0, 5))], 11.3, .25, 11.3, x, h, z, scene).material = glow(cols[Math.floor(rnd(0, 5))], 1.6); solids.push({ x, z, r: 6.4, h }); }
    hero.remove(fallbackBody);
    const paint = new THREE.MeshPhysicalMaterial({ color: '#e81e5a', metalness: .65, roughness: .22, clearcoat: 1, clearcoatRoughness: .04, envMap: envRT.texture, envMapIntensity: .7 }), glass = new THREE.MeshPhysicalMaterial({ color: '#0a1020', metalness: .9, roughness: .04, envMap: envRT.texture, envMapIntensity: .45 });
    const part = (m, sx, sy, sz, y, z, rad) => { const o = new THREE.Mesh(new RoundedBoxGeometry(sx, sy, sz, 6, rad), m); o.position.set(0, y, z); o.castShadow = o.receiveShadow = true; hero.add(o); return o; };
    part(paint, 1.85, .55, 3.5, .66, 0, .24); part(paint, 1.7, .3, 1.3, .9, 1, .14); part(glass, 1.45, .55, 1.65, 1.12, -.25, .26); part(paint, 1.3, .12, 1, 1.42, -.35, .05); const wheels = [], tyre = new THREE.MeshStandardMaterial({ color: '#0b0b0f', roughness: .85 }), rim = new THREE.MeshStandardMaterial({ color: '#cfd6e6', metalness: 1, roughness: .2 });
    for (const [x, z] of [[-1, 1.15], [1, 1.15], [-1, -1.15], [1, -1.15]]) { const steer = new THREE.Group(), spin = new THREE.Group(); steer.position.set(x * .93, .42, z); steer.add(spin); hero.add(steer);
      const t = new THREE.Mesh(new THREE.TorusGeometry(.3, .13, 14, 32), tyre); t.rotation.y = Math.PI / 2; spin.add(t); for (let k = 0; k < 5; k++) { const sp = new THREE.Mesh(G.box, rim); sp.scale.set(.1, .52, .07); sp.rotation.x = k / 5 * Math.PI; spin.add(sp); } wheels.push({ steer, spin, front: z > 0 }); } mesh('box', '#fff6c2', 1.4, .2, .1, 0, .75, 1.72, hero).material = glow('#fff1b8', 1.6); mesh('box', '#ff2050', 1.5, .16, .1, 0, .78, -1.72, hero).material = glow('#ff1f4f', 1.5); mesh('box', '#6ef3d6', 1.9, .06, 3.1, 0, .36, 0, hero).material = glow('#38ffd2', .8); mesh('box', '#ff3b6b', 1.9, .1, .5, 0, 1.15, -1.55, hero);
    const lamp = new THREE.SpotLight('#fff1c4', 30, 40, .55, .6); lamp.position.set(0, 1.2, 1.6); lamp.target.position.set(0, 0, 14); hero.add(lamp, lamp.target);
    const beacon = mesh('cyl', '#6ef3d6', 4, 30, 4, 0, 15, 0, scene); beacon.material = new THREE.MeshBasicMaterial({ color: '#6ef3d6', transparent: true, opacity: .35 });
    let v = 0, time = 60, jobs = 0; const target = () => { beacon.position.set(Math.round(rnd(-4, 4)) * 22, 15, Math.round(rnd(-4, 4)) * 22); }; target();
    P.drive = (dt) => { const gas = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - move.y - padMove.y, turn = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + move.x + padMove.x;
      v += clamp(gas, -1, 1) * 24 * dt; v *= Math.pow(.45, dt); v = clamp(v, -10, 32 * speed); P.face -= clamp(turn, -1, 1) * dt * 2.2 * clamp(v / 8, -1, 1); hero.rotation.y = P.face;
      const ox = hero.position.x + Math.sin(P.face) * v * dt, oz = hero.position.z + Math.cos(P.face) * v * dt; hero.position.x = ox; hero.position.z = oz; collide(hero.position, 1.2); if (Math.hypot(hero.position.x - ox, hero.position.z - oz) > .01) v *= .9;
      for (const w of wheels) { w.spin.rotation.x += v * dt / .4; if (w.front) w.steer.rotation.y = -clamp(turn, -1, 1) * .45; }
      P.speed = Math.abs(v); yaw += Math.atan2(Math.sin(P.face - yaw), Math.cos(P.face - yaw)) * Math.min(1, dt * 3); };
    update = (dt) => { time -= dt; if (Math.hypot(hero.position.x - beacon.position.x, hero.position.z - beacon.position.z) < 4) { jobs++; score += 300 + Math.round(time) * 5; time = Math.min(60, time + 18 - Math.min(10, jobs * diff * .6)); say('Delivered! Next drop is lit.', 2); target(); } if (time <= 0) { time = 0; end('Out of time.'); } };
    info = () => { const d = Math.round(Math.hypot(hero.position.x - beacon.position.x, hero.position.z - beacon.position.z)); return '⏱ ' + Math.ceil(time) + 's · Drops ' + jobs + ' · ' + d + ' m · ' + Math.round(Math.abs(v) * 4) + ' km/h'; };
    intro = 'Drive to the glowing beacon before time runs out.';
    P.stat = () => ({ drops: jobs });
  }

  const DRIFT = {
    quest: [{ color: '#ffb3d1', n: 260, size: .2, fall: .55, sway: 1.4, additive: false }, { color: '#fff2a8', n: 190, size: .16, fall: -.2, sway: .8, high: 5, bright: 1.6 }, { color: '#ffe9c0', n: 150, size: .03, fall: -.04, sway: .5, spread: 15, high: 4.5, bright: .8 }],
    survival: [{ color: '#ffe9c0', n: 130, size: .03, fall: -.04, sway: .5, spread: 15, high: 4.5, bright: .8 }, { color: '#d8ff7a', n: 170, size: .2, fall: -.1, sway: 1.2, high: 5, bright: 2 }],
    dungeon: [{ color: '#ff8a3a', n: 260, size: .17, fall: -1.1, sway: .9, spread: 18, high: 8, bright: 2.2 }, { color: '#9d7bff', n: 90, size: .24, fall: -.3, sway: .6, spread: 18, bright: 1.6 }],
    arena: [{ color: '#ff6fd8', n: 180, size: .2, fall: -.9, sway: .5, bright: 2 }, { color: '#6ef3d6', n: 180, size: .2, fall: -.6, sway: .5, bright: 2 }],
    city: [{ color: '#fff3b0', n: 160, size: .18, fall: .25, sway: 1, bright: 1.6 }],
    drive: [{ color: '#8fb4ff', n: 900, size: .13, fall: 17, sway: .2, spread: 30, high: 16 }] }[mode].map((o) => { const d = makeDrift(o); scene.add(d.points); return d; });

  /* ---------- buttons ---------- */
  if (mode !== 'drive') {
    if (!noFight) { button('attack', '⚔️'); button('skill', '🔥'); button('swap', 'Fire'); button('dodge', 'Dodge'); }
    button('jump', 'Jump');
    if (!noFight) { const b = button('lock', '🎯'); b.classList.add('w3-lock'); b.setAttribute('aria-label', 'Lock on a target'); b.onpointerdown = (e) => { e.preventDefault(); lockOn(); }; }
    if (mode === 'quest' || mode === 'city') button('use', 'Use');
    if (mode === 'quest') { button('ride', '').setAttribute('aria-label', 'Ride the Moss Stag'); button('sight', '').setAttribute('aria-label', 'Element sight'); }
    if (mode === 'survival') { button('wall', 'Wall 5🪵'); button('fire', 'Fire 8🪵'); button('turret', 'Turret'); }
  } else stick.title = 'Up to accelerate, left and right to steer';
  if (mode === 'quest') {
    const sel = el('select', 'w3-outfit'); sel.setAttribute('aria-label', 'Outfit');
    wardrobe = () => { sel.replaceChildren(...outfits.map(([o, lv]) => { const lock = lv > (save.level || 1) && !wears()[o], op = el('option', '', OUTFITS[o][0] + (lock ? (lv > 90 ? ' (shop)' : ' (level ' + lv + ')') : '')); op.value = o; op.disabled = lock; return op; })); sel.value = store.get('mk:w3:outfit') || outfit; }; wardrobe(); sel.onchange = () => closet.wear(sel.value); box.appendChild(sel);
    const bank = el('button', 'w3-bank', 'Finish & save score'); bank.type = 'button'; bank.onclick = () => end('Run finished. Your progress is saved.'); box.appendChild(bank);
  }
  const tidy = tidyHud({ box, pad: mode !== 'drive' ? pad : null, touch });

  loadMotion(/*MOTION*/'855a7d33'/*MOTIONEND*/);
  const audio = createAudio(box); const PLACE = { quest: 'home', survival: 'home', dungeon: 'ember', drive: 'neon', arena: 'fight', city: 'home' };
  box.addEventListener('w3line', (e) => audio.say(e.detail[0], e.detail[1]));
  let visitFolk = null, tips = null, bonds = null, life = null, home = null, loves = null, chat = null, photo = null, soundT = 0;
  const world = buildWorld(mode, scene, solids, pipe.level === 'lite');
  const story = createStory(mode, box, P.stat, () => { score += 250; });
  if (questStart) {
    questStart();
    const keep = () => store.set('mk:w3:quest', save);
    const pose = (name) => { anim(name); P.posing = 4; };
    party = createParty({ hall, fights: () => fights, figure: (id) => romance && romance.figure(id), fond: (id, n) => romance.add(id, n), skyTop, snap: () => { aim.set(hero.position.x, 1.3, hero.position.z); yaw = camYaw = Math.PI; }, folk: () => visitFolk, extra: [
      { id: 'home', label: 'Home', render: (body, el, btn, close, refresh) => home.panel(body, el, btn, close, refresh) },
      { id: 'love', label: 'Romance', render: (body, el, btn) => { body.append(el('p', '', 'Talk to a companion and choose Interact ♥ to open the wheel. Either of you can say no or stop at any time.')); bonds.panel(body, romance.met(), btn); } },
      { id: 'voyage', label: 'Voyage log', render: (...a) => plus.pages.voyage(...a) },
      { id: 'notes', label: 'Field notes', render: (...a) => plus.pages.notes(...a) },
      { id: 'titles', label: 'Titles', render: (...a) => plus.titles.page(...a) },
      { id: 'coop', label: 'Play together', render: (...a) => plus.coop.page(...a) },
      { id: 'life', label: 'Journal', render: (body, el, btn, close, refresh) => { plus.pages.theatre(body, close); body.append(el('p', '', life.clock() + '. Friends move between the village, the plaza and the evening spots.'));
        const shots = AGE.minor ? [] : album(); if (shots.length) { const row = el('div', 'q-album'); for (const s of shots) { const f = el('figure', ''), i = el('img'); i.src = /^data:image\/jpeg;base64,/.test(s.pic) ? s.pic : ''; i.alt = ''; f.append(i, el('figcaption', '', (s.title ? s.title + ' · ' : '') + s.who + ' · day ' + s.day)); row.append(f); } body.append(el('h4', '', 'Album'), row); }
        /* what went on in the village, and the favour Aiko is doing */
        if (plus && plus.village) { const now = plus.errands.text(), news = plus.village.news().slice(0, 6); if (now) body.append(el('h4', '', 'A small favour'), el('p', '', now)); if (news.length) { const list = el('div', 'q-nights'); for (const n of news) { const e = el('div', 'q-night'), t = el('div', ''); t.append(el('strong', '', n.text), el('span', '', 'Day ' + n.day)); e.append(el('i', '', { mend: '🤝', tiff: '🌧️', built: '🔨' }[n.kind] || '💬'), t); list.append(e); } body.append(el('h4', '', 'Village news'), list); plus.village.read(); } }
        /* every evening Aiko said yes to, newest first */
        const nights = AGE.minor ? [] : romance.evenings(); if (nights.length) { const list = el('div', 'q-nights'); for (const n of nights) { const e = el('div', 'q-night'), t = el('div', ''); t.append(el('strong', '', n.title), el('span', '', n.name + (n.day ? ' · day ' + n.day : ''))); e.append(el('i', '', n.icon), t, btn('', 'Watch again', () => { close(); if (!romance.replay(n)) say(n.name + ' is not here right now.', 2.5); })); list.append(e); } body.append(el('h4', '', 'Our evenings'), list); }
        const plans = AGE.minor ? [] : romance.plans(); if (plans.length) { const list = el('div', 'q-nights'); for (const p of plans) { const e = el('div', 'q-night'), t = el('div', ''); t.append(el('strong', '', p.title), el('span', '', p.name + (p.today ? ' · today' : ' · day ' + p.day))); e.append(el('i', '', p.icon), t, btn('', 'Cancel', () => { p.cancel(); refresh(); })); list.append(e); } body.append(el('h4', '', 'Plans'), list); }
        const told = romance.tales().filter((q) => q.n); if (told.length) { const list = el('div', 'q-nights'); for (const q of told) { const e = el('div', 'q-night'), t = el('div', ''); t.append(el('strong', '', q.title), el('span', '', q.name)); e.append(el('i', '', q.n >= 3 ? '📖' : '✉️'), t, el('b', '', q.n + '/3')); list.append(e); } body.append(el('h4', '', 'Stories people told you'), list); }
        if (shots.length || nights.length || told.length) body.append(el('h4', '', 'Friends'));
        const grid = el('div', 'q-journal'); body.append(grid);
        for (const id of romance.friends()) { const j = life.journal([id])[0], others = life.journal(romance.friends()).find((o) => o.name === j.name), e = el('div', 'q-entry'), t = el('div', ''); t.append(el('strong', '', j.name), el('small', '', '♥ ' + j.love + '/100'), el('small', 'q-stage', STAGES[life.closeness(id).stage] + (life.closeness(id).cold ? ' · needs time' : '')), el('span', '', (({ kinds, days }) => kinds + ' kinds of moments on ' + days + ' days')(life.closeness(id))), el('span', '', others.friends ? 'Closest: ' + others.friends : ''), el('span', '', j.memories.length ? j.memories.join(' · ') : 'No shared moments yet.'), btn('', 'Chat', () => { close(); chat.open(id); })); e.append(face(id), t); grid.append(e); } } }], load3d, scene, hero, foes, foe, hurt, P, save, story, box, burst, say, gain, chest, keep: () => store.set('mk:w3:quest', save), pause: () => story.cine() || over, reset: saga.reset, npc: () => saga.npc, zones: ZONES, realm: () => realm, note: (k) => realm && realm.note(k),
      press, key: (c) => ctl.name(c), options: (body, el, btn) => { picturePage(body, picture, true); comfortPage(body, box, true); ctl.page(body, el, btn); if (saves) saves.page(body); if (voice) voice.page(body); if (monitor) monitor.page(body, () => party.close()); }, due: (id) => (!plus ? 0 : id === 'voyage' ? plus.pages.waiting() : id === 'notes' ? plus.pages.notesWaiting() : 0), outfit: () => wardrobe && wardrobe(), wardrobe: closet, track, showAiko: (on) => { if (motion && motion.root) motion.root.visible = on; else if (aikoModel) aikoModel.visible = on; }, cinema: (colors, elem, name, move, id) => { fx2.cutin(id || 'aiko', colors[0], name, move); ultT = 2.4; ctl.buzz(220, .9); audio.sfx('burst'); story.banner(name, move); box.classList.add('w3-ulting'); colors.forEach((c, i) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 48, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: .3, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })); m.position.copy(hero.position); scene.add(m); ultRings.push({ m, t: -i * .35 }); }); } });
    life = createLife({ minds: true, known: (id) => { const from = { mira: [0, 3], rin: [3, 9], kael: [4, 8], vex: [8, 20], caspian: [11, 24], isolde: [13, 26], nyx: [17, 30], ren: [18, 30], neve: [24, 34], tobin: [6, 99] }[id], v = (save.lovers || {})[id] || 0; return Math.max(from ? (save.quest >= from[1] ? 3 : save.quest >= from[0] ? 1 : 0) : 0, v >= 80 ? 3 : v >= 45 ? 2 : v >= 12 ? 1 : 0); }, save, say, keep, story, hero, seen: (id, kind, near) => romance && romance.together().seen(id, kind, near) });
    chat = createChat({ box, save, audio, life, keep });
    photo = createPhoto({ place: () => ZONES[realm.zone()].name, level: () => save.level || 1, size, resize: (w, h) => { pipe.size(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); }, box, at: (e) => land.at(e), renderer, cam, hero, pipe: { render: () => pipe.render() }, life, audio, yaw: () => yaw + Math.PI, pose });
    home = createHome({ dress: () => wardrobe && wardrobe(), sit: (...a) => !!plus && plus.emotes.sit(...a), scene, hero, save, story, say, keep, party, solids, life, audio, pose, photo: () => photo.enter(), heal: () => { P.hp = P.max; }, travel: () => realm.travel('house'), friends: () => romance.friends() });
    loves = createLoveQuests({ save, story, say, party, life, keep, saga, home, add: (id, n) => romance.add(id, n), realm: { zone: () => realm.zone() } });
    bonds = createBonds({ folk: () => visitFolk, closeMenu: () => party.close(), box, save, story, say, keep, saga, party, life, audio, hero, add: (id, n) => romance.add(id, n), social: () => romance.social(), hurt: (id) => romance && romance.together().hurt(id), slow: (id) => romance && romance.together().slow(id), deal: (id) => romance && romance.together().deal(id) });
    romance = createRomance({ favours: () => plus && plus.errands, occupied: () => !!plus && (plus.paused() || plus.riding()), wearing: () => closet.wearing(), wear: (id) => closet.wear(id), audio, gone: () => dead, heal: () => { P.hp = P.max; }, peace: () => !party.active() && !fights.allies().length && !foes.some((f) => f.g.position.distanceTo(hero.position) < 12), regional: (id) => quests && quests.figure(id), jobs: () => quests, solids, bonds, load3d, scene, hero, save, story, say, saga, party, keep, life, home, chat, quests: loves, realm: () => realm, box, arrive: () => { P.vx = P.vz = P.vy = 0; P.face = hero.rotation.y; yaw = camYaw = hero.rotation.y + .95; pitch = camPitch = .24; aim.set(hero.position.x, 1.3, hero.position.z); }, fireworks: (n) => { for (let i = 0; i < n; i++) setTimeout(() => { if (!dead) fx2.firework(hero.position.x + rnd(-14, 14), rnd(9, 15), hero.position.z + rnd(-20, 20), ['#ff7ab0', '#ffd166', '#8fd3ff', '#9dffc4', '#c79bff'][i % 5]); }, i * 420); } });
    realm = createRealm({ pay: () => (ease().xp > 1 ? 1.25 : 1), fights: () => fights, scene, hero, foes, foe, P, save, story, say, party, damage, burst, solids, reset: saga.reset, arrive: (id) => { if (quests) quests.arrive(id); if (plus) plus.arrive(id); if (id === 'house') home.enter(); else home.leave(); audio.place(id); }, snap: () => { aim.set(hero.position.x, hero.position.y + 1.3, hero.position.z); yaw = camYaw = Math.PI; }, keep: () => store.set('mk:w3:quest', save) });
    quests = createQuests({ load3d, scene, hero, foes, foe, save, story, say, party, realm, burst, keep: () => store.set('mk:w3:quest', save) });
    const inVillage = () => realm.zone() === 'home';
    pets = createPets({ beasts: world.beasts || [], hero, P, story, audio, save, say, keep, cam, gone: () => dead, emote: (...a) => saga.emote(...a), dust: (n) => { party.data.dust += n; }, framed: (on) => { box.classList.toggle('w3-kiss', on); box.dataset.mood = on ? 'friend' : ''; }, calm: () => { if (heroRig) heroRig.restore(); heroMove = null; }, blocked: (px, pz) => solids.some((o) => Math.hypot(o.x - px, o.z - pz) < o.r + .6) });
    /* everyone you can talk to where you are now */
    const folk = () => { if (party.active() || plus && plus.inside()) return []; const friends = romance.folk(), known = new Set(friends.map((f) => f.id)); return friends.concat(inVillage() ? Object.entries(saga.npc).filter(([id, n]) => n.g.visible && !known.has(id)).map(([id, n]) => ({ id, name: CAST[id].name, p: n.g.position })) : quests.givers().filter((f) => !known.has(f.id))); };
    /* walk straight up to someone from the map: stand in front of them, facing them */
    const visit = (id) => { const f = folk().find((o) => o.id === id); if (!f || story.busy()) return false; const c = P.zone || { x: 0, z: 0 }; let dx = c.x - f.p.x, dz = c.z - f.p.z; const d = Math.hypot(dx, dz); if (d < .5) { dx = 0; dz = 1; } else { dx /= d; dz /= d; }
      hero.position.set(f.p.x + dx * 1.9, 0, f.p.z + dz * 1.9); collide(hero.position, .45); P.vx = P.vz = 0; yaw = camYaw = P.face = hero.rotation.y = Math.atan2(f.p.x - hero.position.x, f.p.z - hero.position.z); aim.set(hero.position.x, 1.3, hero.position.z); hudT = 0; return true; };
    /* a pot, a shrine or a pool right in front of Aiko wins over somebody standing a little further off */
    const closer = () => { const q = party.active() ? 1e9 : plus.reach(); return q < 5 && !folk().some((f) => Math.hypot(f.p.x - hero.position.x, f.p.z - hero.position.z) < q); };
    visitFolk = { list: folk, go: visit };
    tips = createGuide({ box, hero, foes, story, ZONES, store, press, zone: () => realm.zone(), travel: (id) => (id === 'home' ? (inVillage() ? false : (realm.home(), true)) : realm.travel(id)),
      chests: () => (inVillage() ? saga.chests.filter((c) => c.g.visible).map((c) => c.g.position) : []),
      people: folk, go: visit, gates: () => (inVillage() && !party.active() ? gates.list() : []), goGate: (id) => { const o = gates.list().find((g) => g.id === id); if (!o || story.busy()) return false; const r = Math.hypot(o.x, o.z); hero.position.set(o.x * (r - 2.8) / r, 0, o.z * (r - 2.8) / r); P.vx = P.vz = 0; yaw = camYaw = P.face = hero.rotation.y = Math.atan2(o.x, o.z); aim.set(hero.position.x, 1.3, hero.position.z); hudT = 0; return true; }, cam, quiet: () => story.cine() || fights.allies().length > 0 || party.open() || party.active() || !!(photo && photo.on()) || !!(chat && chat.isOpen()) || over,
      marks: () => (party.active() || plus.inside() ? [] : plus.marks()),
      data: () => { const hint = party.hint() || (realm.zone() === 'house' && !romance.hint() ? home.hint() : null) || plus.hint() || (closer() && plus.hint(true)) || romance.hint() || (inVillage() ? saga.hint() || (gates.near() || {}).hint || pets.hint() : quests.hint()) || (party.active() ? null : plus.hint(true)), extra = !party.active() && plus.mark(), said = !party.active() && plus.title();
        if (plus.paused()) return { text: '', mark: null, hint: null };
        if (party.active()) return { text: '', mark: null, hint: null };
        if (extra || said) { const g = inVillage() ? saga.guide() : { text: quests.title(), mark: quests.mark() }; return { text: said || g.text, mark: extra || (said ? null : g.mark), hint }; }
        if (inVillage()) return { ...saga.guide(), hint };
        return { text: quests.title() || (realm.zone() === 'house' ? 'Your home. Use the map to go back.' : 'Explore, or use the map to travel.'), mark: quests.mark(), hint }; } });
    const [u, k, o, inf] = [update, onKill, onUse, info];
    update = (dt) => { if (plus && plus.inside()) return; if (realm.zone() !== 'home') { realm.tick(dt); quests.tick(dt, clock.value); } else if (!party.active()) u(dt); };
    onKill = (f) => { if (f.name) { hitStop = .5; shake = Math.max(shake, .5); if (!f.person) fights.quiet(); } party.kill(f); realm.kill(f); quests.kill(f); plus.kill(f); if (!party.active() && realm.zone() === 'home') k(f); else gain(/^(boss|queen|king)$/.test(f.kind) ? 400 : 18); };
    onUse = () => { if (story.busy()) return story.advance(); if (realm.zone() === 'house') { if (romance.interact()) return realm.note('love'); home.use(); return; } if (party.interact()) return; if (plus.use()) return; if (closer() && plus.use(true)) return; if (romance.interact()) return realm.note('love'); if (realm.zone() !== 'home') { const near_ = quests.nearest(); if (near_) return quests.talk(near_); plus.use(true); return; } const gate = !saga.hint() && gates.near(); if (gate) return party.show('end', gate.id); if (!saga.hint() && pets.use()) return; if (!saga.hint() && plus.use(true)) return; o(); };
    info = () => (party.active() ? 'Lv ' + save.level + ' · ' + party.title() + ' · Score ' + Math.round(score) : realm.zone() !== 'home' ? 'Lv ' + save.level + ' · ' + realm.title() : inf()) + (P.shield > 1 ? ' · 🛡 ' + Math.round(P.shield) : '');
  }

  /* ---------- the newer systems: src/games/plus ---------- */
  if (mode !== 'drive') plus = createPlus({ quest: mode === 'quest', mode, rig: () => heroRig, gait: () => heroGait, mood: (n, secs) => { if (motion) motion.mood(n, secs); }, still: () => !!(saga && saga.staging()), folk: () => (saga ? Object.values(saga.npc).map((n) => n.g) : []), dome, hemi, model: () => aikoModel, skyTop, load3d, snap: () => { aim.set(hero.position.x, hero.position.y + 1.3, hero.position.z); yaw = camYaw = Math.PI; }, box, scene, cam, renderer, pipe, hero, P, foes, foe, hurt, damage, strike, burst, say, audio, ELEMENTS, save, touch, solids, collide, story, lite: pipe.level === 'lite', gone: () => dead, keep: () => store.set('mk:w3:quest', save), track,
    shake: (n) => { shake = Math.max(shake, n); }, buzz: (n) => ctl.buzz(n, .6), yaw: () => yaw, move: (name, len, hold, idle) => { heroMove = name ? { name, t: 0, len: len || moveLength(name), keep: !!hold, win: !!idle } : null; },
    saga: () => saga, romance: () => romance, home: () => home, temper: (id) => bonds.temper(id), party: () => party, realm: () => realm, life: () => life, weather: () => (fx2 ? fx2.state() : ''), wearing: () => closet.wearing(), nameOf: (id) => (CAST[id] || { name: id }).name, fireworks: (n) => { for (let i = 0; i < n; i++) setTimeout(() => { if (!dead) { audio.sfx('pop'); fx2.firework(hero.position.x + rnd(-16, 16), rnd(9, 16), hero.position.z + rnd(6, 22), ['#ff7ab0', '#ffd166', '#8fd3ff', '#9dffc4', '#c79bff'][i % 5]); } }, i * 420); } });
  if (mode === 'quest') { plus.follow(saga.away); plus.arrive('home'); }
  /* progress, testing and speaking: saves.js, monitor.js, voice.js */
  let bad = 0; const oops = () => { bad++; }; addEventListener('error', oops); addEventListener('unhandledrejection', oops); let saves = null, monitor = null, voice = null, going = false; const again = () => { store.frozen = true; location.reload(); };
  if (mode === 'quest') {
    saves = createSaves({ save, say, keep: () => store.set('mk:w3:quest', save), freeze: () => { store.frozen = true; }, restart: again });
    monitor = createMonitor({ box, renderer, scene, pipe, cam, hero, save, audio, minds: () => plus && plus.minds, gait: () => heroGait, model: () => aikoModel, physics: () => plus && plus.physics, emotes: () => plus.emotes, saves: () => saves, keep: () => store.set('mk:w3:quest', save), press, walk: (v) => { going = v; }, errors: () => bad });
    voice = createVoice({ box, say, story, press, emotes: plus.emotes, quiet: (v) => { if (v && window.speechSynthesis) speechSynthesis.cancel(); }, travel: (id) => (id === 'home' ? realm.home() : realm.travel(id)) });
    if (found.note) setTimeout(() => { if (!dead) say(found.note === 'restored' ? 'Your save was damaged. The copy from a minute earlier is back.' : 'Your save was damaged. What could be mended is here.', 7); }, 5000); else if (dog.times > 1) setTimeout(() => { if (!dead) say('The game was closed by force last time, so it starts with lighter graphics.', 6); }, 5000);
  }
  /* the graphics card can be taken away, for example when a phone runs out of memory: keep the progress and offer to go on */
  const cardLost = (e) => { if (dead) return; e.preventDefault(); if (mode === 'quest') store.set('mk:w3:quest', save); const v = el('div', 'px-lost'), b = el('button', 'pull', 'Go on'); b.type = 'button'; b.onclick = again; v.append(el('b', '', 'The picture was lost'), el('p', '', 'Your device needed the memory for something else. Your progress is saved.'), b); box.append(v); }; renderer.domElement.addEventListener('webglcontextlost', cardLost);
  dressBox(box);

  /* ---------- loop ---------- */
  /* The title screen of the installed app: the real village, filmed from the hill, until the player taps. Nothing of the game itself runs yet. */
  let waiting = mode === 'quest' && !!api.title, shown = 0, told = false; const spot0 = V(0, 0, 0), eye0 = V(0, 0, 0), look0 = V(0, 0, 0); if (waiting) box.classList.add('w3-title');
  function titleFrame(dt, now) {
    const t = clock.value; if (!shown && !eye0.y) spot0.copy(hero.position); world.step(dt, t, { night: life ? 1 - daylight(life.hour()) : 0, hero: hero.position }); hero.position.set(TITLE.at[0], 0, TITLE.at[1]); hero.rotation.set(0, TITLE.face, 0); P.face = TITLE.face;
    if (heroRig) heroRig.restore(); if (motion) motion.restore(); if (mixer) mixer.update(dt); if (motion) motion.apply(dt, hero); moving3d.eye.copy(cam.position); if (heroGait) heroGait.step(dt, { clip: 'Idle', mocap: opts().mocap }); heroPos.value.copy(hero.position);
    sunFollow(hero.position); dome.position.copy(hero.position); for (const d of DRIFT) d.step(dt, hero.position); back.position.set(hero.position.x - 14, 12, hero.position.z - 18); back.target.position.copy(hero.position); aura.visible = false; hud.textContent = '';
    const a = TITLE.face + Math.PI + Math.sin(t * .05) * .34 + .3, tall = cam.aspect < 1 ? 1.5 : 1, far = (5.4 + Math.sin(t * .037) * .7) * tall; eye0.set(hero.position.x + Math.sin(a) * far, 1.75 + Math.sin(t * .043) * .25, hero.position.z + Math.cos(a) * far); look0.set(hero.position.x + Math.sin(TITLE.face) * 5, 1.5, hero.position.z + Math.cos(TITLE.face) * 5); cam.position.copy(eye0); cam.lookAt(look0); if (cam.fov !== 50) { cam.fov = 50; cam.updateProjectionMatrix(); }
    if (life) daynight(life.hour(), null); if (plus) plus.tick(dt, t, { cine: true, still: true, inside: false, pace: 0, moving: false }); if (fx2) fx2.weather(dt, 'home', life ? life.hour() : 12, false); draw_();
    if (aikoModel && ++shown > 2 && !told) { told = true; api.ready({ begin }); } else if (api.step && !told) api.step(aikoModel ? .6 + shown * .13 : .3);
  }
  function begin() { if (!waiting) return; waiting = false; box.classList.remove('w3-title'); hero.position.copy(spot0); P.face = hero.rotation.y = yaw = camYaw = 0; P.vx = P.vz = 0; aim.set(spot0.x, 1.3, spot0.z); last = performance.now(); aura.visible = true; audio.start(); askAge(box); }
  const handAt = V(0, 0, 0); let raf = 0, last = performance.now(), pace = 1 / 60, hudT = 0, camYaw = yaw, camPitch = pitch, camFar = 6; const aim = V(0, 1.3, 0);
  function frame(now) {
    if (dead) return; raf = requestAnimationFrame(frame);
    const raw = (now - last) / 1000; last = now; pace += (Math.min(raw, .05) - pace) * .12; let dt = Math.abs(raw - pace) < pace * .5 ? pace : clamp(raw, 0, .05);   /* small timing noise of the browser is evened out */
    if (hitStop > 0) { hitStop -= dt; dt *= .15; } if (mixer || mode === 'drive') tune(raw); clock.value += dt; if (waiting) return titleFrame(dt, now);
    const pad_ = ctl.poll(raw > 0 ? Math.min(raw, .1) : 0); padMove.x = pad_.x; padMove.y = going ? -1 : pad_.y; if (saves) saves.tick(raw > 0 ? Math.min(raw, 1) : 0); if (monitor) monitor.frame(raw * 1000); padMove.jump = pad_.jump; padMove.attack = pad_.attack; if (pad_.lx || pad_.ly) { yaw -= pad_.lx * dt * 2.9; pitch = clamp(pitch + pad_.ly * dt * 1.7, .1, 1.1); lookedAt = now; }
    story.step(dt); if (!realm || realm.zone() === 'home') world.step(dt, clock.value, { night: life ? 1 - daylight(life.hour()) : 0, hero: hero.position }); holdLock(dt, now);
    const cine = story.cine(); if (cine && (acts.jump || acts.use || acts.attack)) story.advance(); if (saga) saga.tick(dt, clock.value); if (party) party.tick(dt, clock.value, cine || over); if (romance) romance.tick(dt, clock.value); if (quests) quests.animate(dt); if (fights) { if (zen > 0) zen -= dt; if (slowT > 0) slowT -= dt; fights.tick(slowT > 0 ? dt * .28 : dt, cine || !!(party && party.open())); hall.tick(dt, clock.value); gates.tick(dt, clock.value); if (campfire.visible) { campfire.flame.scale.set(.7 + Math.sin(clock.value * 13) * .08, 1.3 + Math.sin(clock.value * 17) * .2, .7); } }
    soundT -= dt; if (soundT <= 0) { soundT = .6; const near = foes.some((f) => f.g.position.distanceTo(hero.position) < 14); audio.place(near ? 'fight' : realm && realm.zone() !== 'home' ? realm.zone() : PLACE[mode]); }
    const still = (chat && chat.isOpen()) || (photo && photo.on()) || ctl.paused() || !!(saga && saga.staging()) || !!(plus && plus.paused());
    if (noteT > 0) { noteT -= dt; if (noteT <= 0 && !over) note.style.display = 'none'; }
    if (cine) { anim('Idle'); hero.rotation.x = hero.rotation.z = 0; if (sword.visible && !(fights && fights.allies().length)) { P.drawn = 0; sword.visible = false; } }   // nobody talks with a blade in hand, unless a fight is on
    if (!over && !cine && !still && !(party && party.open())) {
      P.comboT -= dt; P.inv -= dt; P.cd -= dt; P.skillCd -= dt; P.dodge -= dt; P.swing -= dt;
      if (mode === 'drive') P.drive(dt); else walk(dt);
      update(dt);
      const fdt = slowT > 0 ? dt * .28 : dt;
      if (!(plus && plus.inside())) for (const f of foes.slice()) {
        const dx = hero.position.x - f.g.position.x, dz = hero.position.z - f.g.position.z, d = Math.hypot(dx, dz) || 1; f.hit -= dt; f.slow -= dt;
        const calm = mode === 'quest' && !(party && party.active());
        if (calm && story.busy() && !f.ai) continue;
        /* the village is a safe place: enemies stop at its edge and lose interest */
        const border = calm && realm && realm.zone() === 'home' && f.tag !== 'vex'; if (border) { const r = Math.hypot(f.g.position.x, f.g.position.z); if (r < SAFE) { const k = SAFE / (r || 1); f.g.position.x = (f.g.position.x || SAFE) * k; f.g.position.z *= k; if (f.dash) f.dash = null; } }
        const hunter = !calm || f.tag || f.zone || f.angry || f.kind === 'boss' || f.kind === 'queen' || f.kind === 'rival';
        const safe = border && Math.hypot(hero.position.x, hero.position.z) < SAFE - 1;
        if (safe) f.angry = false;
        if (safe || (!hunter && d > 8)) { const h = f.home || (f.home = { x: f.g.position.x, z: f.g.position.z }), t = now / 1600 + f.g.id, wx = h.x + Math.sin(t) * 2 - f.g.position.x, wz = h.z + Math.cos(t) * 2 - f.g.position.z, wd = Math.hypot(wx, wz) || 1;
          f.g.position.x += wx / wd * Math.min(wd, f.v * .4 * dt); f.g.position.z += wz / wd * Math.min(wd, f.v * .4 * dt); f.g.rotation.y = Math.atan2(wx, wz); }
        else if (plus && plus.think(f, fdt, dx, dz, d, clock.value)) { if (f.hit > 0) f.g.scale.setScalar(1 + f.hit); else if (f.brain) f.g.scale.setScalar(1); continue; }
        else if (f.ai && fights && fights.drive(f, fdt, clock.value)) continue;
        else if ((f.g.rotation.y = Math.atan2(dx, dz), d > f.r + .6)) { const v = f.v * (f.slow > 0 ? .5 : 1) * fdt; f.g.position.x += dx / d * v; f.g.position.z += dz / d * v; if (f.kind !== 'wisp') collide(f.g.position, f.r * .7); }
        else if (hero.position.y < 1.5) damage(f.dmg);
        const hop = Math.sin(now / 220 + f.g.id), pop = f.hit > 0 ? 1 + f.hit : 1;
        f.g.position.y = f.kind === 'slime' ? Math.abs(hop) * .4 : f.kind === 'wisp' ? Math.sin(now / 300 + f.g.id) * .18 : Math.abs(Math.sin(now / 140 + f.g.id)) * .07;
        const sq = f.kind === 'slime' ? (Math.abs(hop) - .5) * .26 : Math.sin(now / 280 + f.g.id) * .02; f.g.scale.set(pop * (1 - sq * .6), pop * (1 + sq), pop * (1 - sq * .6));
        f.g.rotation.z = f.kind === 'slime' || f.kind === 'wisp' ? 0 : Math.sin(now / 140 + f.g.id) * .05;
      }
    }
    for (let i = fx.length - 1; i >= 0; i--) { const p = fx[i]; p.t -= dt; p.v.y -= 12 * dt; p.m.position.addScaledVector(p.v, dt); if (p.die) p.m.scale.setScalar(Math.max(.01, p.s * p.t / p.die)); if (p.t <= 0) { scene.remove(p.m); fx.splice(i, 1); } }
    if (heroRig) heroRig.restore(); if (motion) motion.restore(); if (mixer) mixer.update(dt); if (motion) motion.apply(dt, hero);
    moving3d.head.set(hero.position.x, hero.position.y + 1.55, hero.position.z); if (motion) { const tk = moving3d.talkTo, nearby = tk && tk.visible && tk.position.distanceToSquared(hero.position) < 36; if (nearby) watching.set(tk.position.x, tk.position.y + 1.5, tk.position.z); else watching.copy(cam.position); motion.watch(nearby || Math.hypot(P.vx || 0, P.vz || 0) < .1 ? watching : null); }
    moving3d.eye.copy(cam.position); moving3d.lite = pipe.level === 'lite'; if (heroGait) { heroGait.step(dt, { clip: cur && cur.getClip().name, quiet: !!(saga && saga.staging() && !saga.strolling()) || !!(plus && plus.riding()), hold: sword.visible, low: Math.max(0, .55 - P.hp / P.max) * 1.8, up: wonT > 0 || P.drawn > 0 && felled > 2 ? 1 : 0, mocap: opts().mocap, want: cine || still ? null : P.want, exert: plus ? plus.exert() : 0, load: plus ? plus.load() : 0, talk: !!(saga && saga.talking()), stance: plus ? plus.stance() : null }); if (heroGait.landed && !P.thud) { P.thud = true; audio.sfx('step'); dust(hero.position.x + .3, hero.position.z); dust(hero.position.x - .3, hero.position.z); if (heroGait.landed > .75) shake = Math.max(shake, .1); } else if (!heroGait.landed) P.thud = false; }
    /* Aiko's own attack, dodge and hit moves, layered over whatever clip is playing */
    if (wonT > 0 && (wonT -= dt) <= 0 && !heroMove && Math.hypot(P.vx || 0, P.vz || 0) < .3) { heroMove = { name: Math.random() < .5 ? 'victory' : 'victory2', t: 0, len: 2.2, win: true }; if (motion) motion.mood('happy', 3.5); if (sword) P.drawn = 2.4; }
    if (heroMove && heroMove.win && Math.hypot(P.vx || 0, P.vz || 0) > .4) heroMove = null;
    if (heroMove) { heroMove.t += dt / heroMove.len; if (heroMove.t >= 1 || cine && !heroMove.keep) heroMove = null; else if (heroRig) heroRig.play(heroMove.name, heroMove.t); }
    if (heroRig && sword.visible) heroRig.hold(sword);
    if (home && home.inside()) { const h = heroRig && heroRig.bone && heroRig.bone.hand_r, at_ = plus && plus.emotes.place, seated = at_ ? [[at_, 1]] : [], gid = home.guest(), gf = gid && romance.figure(gid); if (gf && gf.mind && gf.mind.seated) seated.push([gf.g.position, 1.1]); home.tick(dt, h ? h.getWorldPosition(handAt) : null, seated); }
    if (saga) saga.pose(); if (pets) { pets.tick(dt); pets.pose(heroRig); } if (party) party.pose(dt, clock.value); if (plus) { plus.pose(heroRig, Math.min(1, Math.hypot(P.vx || 0, P.vz || 0)), dt); if (plus.fallen() && sword.visible && heroRig) heroRig.hold(sword); } if (heroGait) heroGait.flex(dt, sword.visible);
    heroPos.value.copy(hero.position); numbers.step(raw > 0 ? Math.min(raw, .05) : 0); { const gy = plus ? plus.floor() : 0, off = !!(plus && plus.off()); shadowBlob.position.y = .04 - hero.position.y + gy; shadowBlob.visible = !off; aura.visible = !off && gy < 1; }
    if (mode !== 'drive') trail.step(dt, sword, P.swing > 0, ELEMENTS[P.el].c);
    sunFollow(hero.position); dome.position.copy(hero.position);
    for (const d of DRIFT) d.step(dt, hero.position);
    back.position.set(hero.position.x - 14, 12, hero.position.z - 18); back.target.position.copy(hero.position);
    aura.position.y = .05 - hero.position.y; aura.rotation.z += dt * 1.5; aura.material.opacity = .35 + Math.sin(now / 300) * .15;
    slash.material.opacity = P.swing > 0 ? P.swing / .2 * .8 : 0; slash.rotation.z = -Math.PI / 2 - 1.15 + (1 - Math.max(0, P.swing) / .2) * 1.4;
    if (waveT < 1) { waveT += dt * 2.6; wave.scale.setScalar(.5 + waveT * 5); wave.material.opacity = Math.max(0, 1 - waveT); }
    /* camera eases after the player, widens with speed and shakes on impact */
    const k = 1 - Math.exp(-dt * 11);
    camYaw += Math.atan2(Math.sin(yaw - camYaw), Math.cos(yaw - camYaw)) * k; camPitch += (pitch - camPitch) * k;
    aim.lerp(V(hero.position.x, hero.position.y < 0 ? hero.position.y + 1.1 : hero.position.y - (plus && plus.floor() > 1 ? 0 : Math.min(.9, hero.position.y * .3)) + 1.3 + (P.wing || 0) * .5, hero.position.z), 1 - Math.exp(-dt * 14));
    let far = (mode === 'drive' ? 10 : 6.2 + (P.wing || 0) * 1.6) * ctl.o.zoom;
    /* walls never come between the camera and the player */
    if (mode === 'quest') { const bx = -Math.sin(camYaw), bz = -Math.cos(camYaw), cs = Math.cos(camPitch); let free = far; for (const o of solids) { if (!(o.h > 2.4)) continue; const ox = o.x - aim.x, oz = o.z - aim.z, along = ox * bx + oz * bz; if (along < 0 || along > far + o.r) continue; const off2 = ox * ox + oz * oz - along * along, r2 = o.r * o.r; if (off2 >= r2 || ox * ox + oz * oz < r2 * 1.02) continue; const hit = (along - Math.sqrt(r2 - off2)) / cs - .25; if (aim.y + Math.sin(camPitch) * hit < o.h) free = Math.min(free, Math.max(1.5, hit)); } camFar += (free - camFar) * (free < camFar ? 1 - Math.exp(-dt * 18) : 1 - Math.exp(-dt * 3)); far = Math.min(far, camFar); }
    cam.position.set(aim.x - Math.sin(camYaw) * Math.cos(camPitch) * far, aim.y + Math.sin(camPitch) * far, aim.z - Math.cos(camYaw) * Math.cos(camPitch) * far); cam.lookAt(aim);
    if (plus && mode === 'quest') { if (yaw !== seenYaw) { seenYaw = yaw; plus.touched(); } plus.view(dt, clock.value, { yaw: camYaw, pitch: camPitch, far, aim, pace: Math.hypot(P.vx || 0, P.vz || 0), fight: foes.some((f) => f.angry && f.g.position.distanceTo(hero.position) < 16), free: !cine && !still && !over && ultT <= 0 && !(saga && saga.staging()) && !(party && party.open()) }); }
    /* opening scene: a slow crane shot that settles behind the player */
    const filmed = !!saga && (cine || saga.staging()) && ((pets && pets.camera(cam)) || saga.camera(cam)); pipe.haze(filmed ? (saga.inside() ? 0 : .1) : 1); pipe.film(filmed || !!(plus && plus.lenses && plus.lenses.film));   /* sun shafts would wash out faces seen close */
    if (cine && !filmed && mode !== 'drive' && story.time() < 30) { const t = story.time(), a = yaw + 2.6 - t * .16, r = far + 13 - Math.min(9, t * .8); cam.position.set(aim.x - Math.sin(a) * r, aim.y + 7 - Math.min(5, t * .45), aim.z - Math.cos(a) * r); cam.lookAt(aim.x, aim.y + .6, aim.z); }
    if (cine && ultT > 0) { ultT = 0; box.classList.remove('w3-ulting'); }
    if (ultT > 0) {                 // team burst: the camera pulls far back and circles
      ultT -= dt; const k2 = Math.sin(Math.PI * Math.min(1, Math.max(0, 1 - ultT / 2.4))), a = camYaw + (2.4 - ultT) * 1.1, r = far + 12 * k2; cam.position.set(hero.position.x - Math.sin(a) * r, 2.5 + 8 * k2, hero.position.z - Math.cos(a) * r); cam.lookAt(hero.position.x, 1.4, hero.position.z);
      if (ultT <= 0) box.classList.remove('w3-ulting'); }
    if (plus && !cine) plus.camera(cam);
    for (let i = ultRings.length - 1; i >= 0; i--) { const u = ultRings[i]; u.t += dt; const k3 = Math.max(0, u.t); u.m.scale.set(1 + k3 * 9, .25 + 1.5 * Math.max(0, 1 - k3), 1 + k3 * 9); u.m.material.opacity = u.t < 0 ? 0 : Math.max(0, .3 - k3 * .2); if (k3 > 1.5) { scene.remove(u.m); u.m.geometry.dispose(); u.m.material.dispose(); ultRings.splice(i, 1); } }
    if (shake > 0) { shake = Math.max(0, shake - dt * 1.4); cam.position.x += rnd(-shake, shake) * .5; cam.position.y += rnd(-shake, shake) * .5; }
    const fov = 58 + (mode === 'drive' ? (P.speed || 0) * .5 : P.dodge > .5 ? 10 : Math.min(1, Math.hypot(P.vx || 0, P.vz || 0)) * 3); if (!(cine && cam.userData.owned) && Math.abs(cam.fov - fov) > .05) { cam.fov += (fov - cam.fov) * k; cam.updateProjectionMatrix(); }
    hudT -= dt; if (hudT <= 0) { hudT = .15; hud.textContent = info(); fill.style.width = (P.hp / P.max * 100) + '%'; bar.style.display = noFight ? 'none' : ''; if (mode !== 'city') api.score(Math.round(score)); if (tips) tips.step(yaw); }
    for (const k in acts) delete acts[k];
    if (life && !realm.zone().match(/^(neon|ember)$/)) daynight(party.active() ? 12 : life.hour(), plus.inside() ? .75 : realm.zone() === 'moon' && !party.active() ? .4 : realm.zone() === 'reef' && !party.active() ? .62 : null);
    if (life) { const z = realm.zone(), d = z === 'neon' || z === 'ember' ? .3 : z === 'moon' ? .4 : z === 'reef' ? .62 : daylight(life.hour()); reflectSky(dt, z, d); if (motion) motion.dark = z === 'house' ? .3 : 1 - d; if (motion && plus) motion.exert = plus.exert(); }
    if (photo && photo.on()) photo.camera(); mirror(dt); sharpen(dt, !cine && !heroMove && Math.hypot(P.vx || 0, P.vz || 0) < .05 && !foes.some((f) => f.angry && f.g.position.distanceTo(hero.position) < 12) && !(plus && plus.off()));
    if (plus) plus.tick(dt, clock.value, { cine, still, inside: !!(saga && saga.inside()), pace: Math.hypot(P.vx || 0, P.vz || 0), moving: !!heroMove });
    if (tips) tips.tags();
    if (fx2) { fx2.weather(dt, realm.zone(), life ? life.hour() : 12, party.active() || realm.zone() === 'house' || realm.zone() === 'reef' || plus.inside() || plus.off() || saga.inside(), daylight(life ? life.hour() : 12)); fx2.clear(saga.near()); fx2.tick(dt, clock.value, saga.lips(), saga.view()); }
    /* the big menu covers the whole picture, so the world behind it is not drawn again until it closes */
    const covered = !!(party && party.open()) && !glass && !(photo && photo.on()); if (covered && hidden++ > 2) return; if (!covered) hidden = 0;
    renderer.shadowMap.autoUpdate = !half || !!cine; if (half) renderer.shadowMap.needsUpdate = !(shadowTurn = 1 - shadowTurn);
    draw_();
  }
  const cull = createCull({ scene, cam, solids, keep: [hero, dome] });
  function draw_() { cull.tick(.016, mode === 'quest' && !waiting && !(party && party.open()) && !(photo && photo.on())); if (relief) { const z = realm ? realm.zone() : 'home', sunk = plus && (plus.inside() || plus.off()), inHall = hall && hall.on, name = sunk || z === 'house' ? '' : inHall ? 'hall' : z !== 'home' ? z : { dungeon: 'stone', quest: 'meadow', survival: 'meadow', city: 'paving' }[mode] || ''; if (plus && plus.tracks) plus.tracks.tick(pace, hero.position, name); relief.tick(pipe.level, hero.position, name, hill(hero.position.x, hero.position.z) < .02, inHall || z !== 'home' ? .01 : 0); } lift(cam, hero.position); if (plus) plus.pre(cam); if (monitor) monitor.begin(); pipe.render(); if (monitor) monitor.end(); if (plus) plus.post(); if (fx2) fx2.after(renderer.domElement); lower(cam); }
  let hidden = 0, seenYaw = 0;
  /* the wardrobe is a mirror: Aiko turns to the player and stands beside the page, so every change is seen at once */
  let glass = null; const facing = () => { for (const a of [0, .8, -.8, 1.6, -1.6, 2.4, -2.4, Math.PI]) { const f = P.face + a, x = hero.position.x + Math.sin(f) * 3.2, z = hero.position.z + Math.cos(f) * 3.2; if (!solids.some((s) => Math.hypot(s.x - x, s.z - z) < (s.r || 1) + .5)) return f; } return P.face; };
  box.addEventListener('pointermove', (e) => { if (glass && e.buttons && e.target.matches('.q-main,.q-menu')) glass.a -= e.movementX * .012; });
  function mirror() {
    const want = !!(party && party.open() && party.tab() === 'style' && mode !== 'drive' && !(photo && photo.on()));
    if (!want) { if (glass) { glass = null; cam.clearViewOffset(); box.classList.remove('w3-mirror'); } return; } if (!glass) { glass = { a: 0 }; box.classList.add('w3-mirror'); P.face = hero.rotation.y = facing(); }
    const w = box.clientWidth || 1, h = box.clientHeight || 1, tall = w <= 700, r = tall ? 4.6 : 3.5, a = P.face + glass.a + Math.sin(clock.value * .5) * .12; hero.rotation.y = P.face;
    cam.position.set(hero.position.x + Math.sin(a) * r, hero.position.y + 1.2, hero.position.z + Math.cos(a) * r); cam.lookAt(hero.position.x, hero.position.y + .92, hero.position.z); cam.fov = 34; cam.setViewOffset(w, h, tall ? 0 : -w * .29, tall ? h * .25 : 0, w, h);
  }
  /* what metal, water and polished things mirror: the sky of this place at this hour, painted into a small cube a few times a day */
  const sky_ = { key: 'room', rt: envRT, wait: 0 }; function reflectSky(dt, z, d) {
    if (mode !== 'quest' || pipe.level === 'lite' || (sky_.wait -= dt) > 0) return; sky_.wait = 2; const inHall = hall && hall.on, key = z === 'house' ? 'room' : inHall ? 'hall' : z + Math.round(d * 4); if (key === sky_.key) return; sky_.key = key; const old = sky_.rt; if (key === 'room') { sky_.rt = envRT; scene.environment = envRT.texture; } else {
      const s = new THREE.Scene(), pm2 = new THREE.PMREMGenerator(renderer), low = new THREE.Mesh(new THREE.CircleGeometry(380, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(z === 'home' ? '#5f8f4a' : (ZONES[z] || {}).ground || '#4a4466').multiplyScalar(.18 + .5 * d) })); low.rotation.x = -Math.PI / 2; low.position.y = -7; s.add(new THREE.Mesh(dome.geometry, dome.material), low); try { sky_.rt = pm2.fromScene(s, .02, .5, 1200); scene.environment = sky_.rt.texture; } catch (e) { sky_.rt = envRT; } pm2.dispose(); low.geometry.dispose(); low.material.dispose(); }
    if (old !== envRT && old !== sky_.rt) old.dispose();
  }
  /* the village and most places darken after sunset */
  const noon = { hemi: hemi.intensity, sun: sun.intensity, env: scene.environmentIntensity, sunC: sun.color.clone() }, dusk = new THREE.Color('#ff9a5a'), moon = new THREE.Color('#8fa8ff'), nightSky = new THREE.Color('#0d1433'), dayBg = new THREE.Color(), lastBg = new THREE.Color(-1, -1, -1), dayFog = new THREE.Color();
  function daynight(h, set) {                     // set: a place with a light of its own, whatever the hour
    const d = set == null ? daylight(h) : set, edge = set == null ? 1 - Math.abs(d * 2 - 1) : 0;
    glowAt(d, clock.value); hemi.intensity = noon.hemi * (.32 + .68 * d); sun.intensity = noon.sun * (.14 + .86 * d); scene.environmentIntensity = noon.env * (.25 + .75 * d);
    sun.color.copy(moon).lerp(noon.sunC, d).lerp(dusk, edge * .55);
    if (!scene.background.equals(lastBg)) { dayBg.copy(scene.background); dayFog.copy(scene.fog.color); }   // travel changed the sky
    scene.background.copy(nightSky).lerp(dayBg, d); scene.fog.color.copy(nightSky).lerp(dayFog, d); lastBg.copy(scene.background);
    if (dome.material.uniforms) { dome.material.uniforms.night.value = 1 - d; if (!noon.high) noon.high = dome.material.uniforms.high.value.clone(); dome.material.uniforms.high.value.copy(nightSky).lerp(noon.high, d); }
  }
  function walk(dt) {
    let ix = move.x + padMove.x + (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0), iz = -move.y - padMove.y + (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
    if (plus && plus.fallen()) { ix = iz = 0; for (const k in acts) if (k !== 'view') acts[k] = false; }   // knocked down: nothing works until she stands again
    const l = Math.hypot(ix, iz); if (l > 1) { ix /= l; iz /= l; }
    const fwd = V(Math.sin(yaw), 0, Math.cos(yaw)), right = V(-fwd.z, 0, fwd.x), dir = fwd.multiplyScalar(iz).addScaledVector(right, ix), moving = dir.lengthSq() > .02;
    if (moving) P.face = Math.atan2(dir.x, dir.z); /* what the player asks for right now, a little ahead of what the body does */ P.want = [moving ? 5.6 * Math.min(1, l) * (P.quick || 1) * (plus ? plus.speed() : 1) : 0, Math.atan2(Math.sin(P.face - hero.rotation.y), Math.cos(P.face - hero.rotation.y))];
    if (plus) plus.walk(dt, acts, { attack: hitHeld || keys.KeyJ || padMove.attack, jump: jumpHeld || keys.Space || padMove.jump }, !noFight && hero.position.y < (plus.floor() || 0) + .2);
    /* in the water and on a wall Aiko moves by other rules: src/games/plus/body.js */
    if (plus && plus.motion(dt, { dir, moving, acts, jump: jumpHeld || keys.Space || padMove.jump, dive: dashHeld || keys.ShiftLeft || keys.ShiftRight || keys.KeyL || padMove.dash, fast: moving && l > .95 && (dashHeld || keys.ShiftLeft) })) { P.wing = 0; glider.visible = false; moving3d.glide = false; sword.visible = false; anim('Idle'); if (acts.use) onUse(); return; }
    const gy = plus ? plus.floor() : 0, grip = 1 - Math.exp(-dt * 13); P.vx = (P.vx || 0) + ((moving ? dir.x : 0) - (P.vx || 0)) * grip; P.vz = (P.vz || 0) + ((moving ? dir.z : 0) - (P.vz || 0)) * grip;
    if (acts.dodge && P.dodge <= 0) { audio.sfx('dodge'); heroMove = { name: 'dodge', t: 0, len: .42 }; P.dodge = .8; P.inv = .45; burst(hero.position.x, .5, hero.position.z, '#ffffff'); }
    if (acts.dodge) P.dash = true; if (!moving || !(dashHeld || keys.ShiftLeft || keys.ShiftRight || padMove.dash || ctl.held && ctl.held('dodge'))) P.dash = false; const boost = P.dodge > .55 ? 3 : 1; P.quick = (P.quick || 1) + ((P.dash ? 1.42 : 1) - (P.quick || 1)) * (1 - Math.exp(-dt * 6)); const step0 = 5.6 * dt * boost * (boost > 1 ? 1 : P.quick) * (plus ? plus.speed() : 1);
    /* uphill is slower, downhill a little faster */
    const [sx, sz] = slope(hero.position.x, hero.position.z), steep = gy > .3 || hero.position.y > gy + .05 ? 0 : P.vx * sx + P.vz * sz; P.steep = (P.steep || 0) + (steep - (P.steep || 0)) * (1 - Math.exp(-dt * 8)); const step = step0 * (1 - clamp(P.steep * .55, -.14, .4)), ground0 = hill(hero.position.x, hero.position.z);
    hero.position.x += (boost > 1 && !moving ? Math.sin(P.face) : P.vx) * step; hero.position.z += (boost > 1 && !moving ? Math.cos(P.face) : P.vz) * step;
    P.stepT = (P.stepT || 0) - dt; if (moving && hero.position.y === gy && P.stepT <= 0) { P.stepT = .3 / (P.quick || 1) / Math.max(.6, Math.hypot(P.vx, P.vz)); audio.sfx(plus ? plus.step(realm ? realm.zone() : mode, mode === 'quest' && realm.zone() === 'home' && Math.hypot(hero.position.x, hero.position.z) > 69.2) : 'step'); dust(hero.position.x, hero.position.z); if (plus) plus.foot(realm ? realm.zone() : mode, mode === 'quest' && realm.zone() === 'home' && Math.hypot(hero.position.x, hero.position.z) > 69.2); }
    collide(hero.position, .45);
    const zc = P.zone || { x: 0, z: 0, r: plus ? plus.limit(limit) : limit }, ox = hero.position.x - zc.x, oz = hero.position.z - zc.z, r = Math.hypot(ox, oz); if (r > zc.r) { hero.position.x = zc.x + ox * zc.r / r; hero.position.z = zc.z + oz * zc.r / r; }
    /* in the air a height is a real height: the ground falls away below a jump from a hill */
    if (hero.position.y > gy + .02) hero.position.y = Math.max(gy, hero.position.y + ground0 - hill(hero.position.x, hero.position.z));
    if (acts.jump && hero.position.y <= gy + .001) { audio.sfx('jump'); P.vy = canGlide ? 9 : 7; }
    P.vy -= 18 * dt; const gliding = canGlide && P.vy < 0 && hero.position.y > gy + .3 && (jumpHeld || keys.Space || padMove.jump); if (gliding) P.vy = P.plunge ? P.vy : Math.max(P.vy, -1.6); moving3d.glide = gliding && !P.plunge; P.wing = (P.wing || 0) + ((moving3d.glide ? 1 : 0) - (P.wing || 0)) * (1 - Math.exp(-dt * 10)); glider.visible = P.wing > .04; if (glider.visible) { glider.scale.set(P.wing, .35 + P.wing * .65, P.wing); glider.rotation.set(-.1 + Math.sin(clock.value * 3) * .025, 0, -clamp(P.bank || 0, -.4, .4)); }
    hero.position.y = Math.max(gy, hero.position.y + P.vy * dt); if (hero.position.y === gy) P.vy = 0;
    hero.rotation.y += Math.atan2(Math.sin(P.face - hero.rotation.y), Math.cos(P.face - hero.rotation.y)) * (1 - Math.exp(-dt * 16));
    hero.rotation.order = 'YXZ'; const turnBy = Math.atan2(Math.sin(P.face - hero.rotation.y), Math.cos(P.face - hero.rotation.y)), pace = Math.min(1, Math.hypot(P.vx || 0, P.vz || 0)), ease = 1 - Math.exp(-dt * 9);
    hero.rotation.x += ((P.dodge > .55 ? .32 : 0) - hero.rotation.x) * ease; hero.rotation.z += (Math.max(-.14, Math.min(.14, -turnBy * .35)) * pace - hero.rotation.z) * ease;
    P.posing = moving ? 0 : (P.posing || 0) - dt; if (P.posing <= 0) anim(heroGait ? 'Idle' : hero.position.y > .1 ? 'Jump' : moving ? 'Walk' : 'Idle');
    if (acts.swap) { P.el = (P.el + 1) % ELEMENTS.length; aura.material.color.set(ELEMENTS[P.el].c).multiplyScalar(2); if (buttons.swap) { buttons.swap.textContent = ELEMENTS[P.el].name; buttons.skill.textContent = ELEMENTS[P.el].i; } }
    /* attack in the air: drop like a stone and shake the ground */
    if (acts.attack && !noFight && mode === 'quest' && hero.position.y > gy + .9 && !P.plunge) { P.plunge = true; P.vy = -26; P.inv = Math.max(P.inv, .5); acts.attack = false; heroMove = { name: 'plunge', t: 0, len: .55 }; P.drawn = 1; }
    if (P.plunge && hero.position.y <= gy) { P.plunge = false; audio.sfx('slam'); ctl.buzz(110, .8); shake = Math.max(shake, .45); hitStop = .07; waveT = 0; wave.position.set(hero.position.x, .2, hero.position.z); wave.material.color.set(ELEMENTS[P.el].c).multiplyScalar(2.6); for (let i = 0; i < 30; i++) { const a = i / 30 * 6.28; burst(hero.position.x + Math.sin(a) * 2.6, .4, hero.position.z + Math.cos(a) * 2.6, ELEMENTS[P.el].c, 1); } strike(4.4, P.atk * 2.4, P.el, false); if (party) party.stat('plunge'); }
    if (acts.attack && P.cd <= 0 && !noFight) { face_(moving); const hit = party ? party.attack() : { kind: ARMS.sword, mult: 1, elem: null }, arm = hit.kind; P.cd = arm.cd; P.swing = .2; audio.sfx('attack'); P.combo = P.comboT > 0 ? (P.combo + 1) % 3 : 0; P.comboT = arm.cd + .55; { const name = (COMBO[Object.keys(ARMS).find((k) => ARMS[k] === arm)] || COMBO.sword)[P.combo]; heroMove = { name, t: arm.elemental ? .2 : .12, len: Math.max(arm.cd * 1.15, moveLength(name) * .95) }; P.drawn = 1.6; if (plus && !arm.shot) plus.swing(P.combo, ELEMENTS[hit.elem == null ? P.el : hit.elem].c, arm.range * .62); } if (!arm.shot) { hero.position.x += Math.sin(P.face) * (.12 + P.combo * .08); hero.position.z += Math.cos(P.face) * (.12 + P.combo * .08); collide(hero.position, .45); if (P.combo === 2) { shake = Math.max(shake, .18); waveT = .45; wave.position.set(hero.position.x, .2, hero.position.z); wave.material.color.set(ELEMENTS[P.el].c).multiplyScalar(2); } } if (canChop) P.chop();
      if (!arm.shot) strike(arm.range, P.atk * hit.mult, hit.elem, true);
      else { const f = foes.map((f) => [f, Math.hypot(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z)]).filter((a) => a[1] < arm.range).sort((a, b) => (b[0] === lock) - (a[0] === lock) || a[1] - b[1])[0]; if (f) { const t = f[0].g.position; P.face = Math.atan2(t.x - hero.position.x, t.z - hero.position.z); for (let i = 1; i < 9; i++) burst(hero.position.x + (t.x - hero.position.x) * i / 9, 1.1, hero.position.z + (t.z - hero.position.z) * i / 9, arm.elemental ? ELEMENTS[hit.elem == null ? P.el : hit.elem].c : '#ffe9a8', 1); hurt(f[0], P.atk * hit.mult, arm.elemental ? (hit.elem == null ? P.el : hit.elem) : null); } } }
    if (acts.skill && P.skillCd <= 0 && !noFight && !(party && party.field() !== 'aiko' && party.skill() && (plus.strike(6, ROSTER[party.field()].elem), true))) { P.skillCd = 3; heroMove = { name: 'cast', t: .15, len: .75 }; audio.sfx('skill'); const c = ELEMENTS[P.el].c; waveT = 0; wave.position.set(hero.position.x, .2, hero.position.z); wave.material.color.set(c).multiplyScalar(2.4); for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; burst(hero.position.x + Math.sin(a) * 3.5, .6, hero.position.z + Math.cos(a) * 3.5, c, 1); } strike(5, P.atk * 1.6, P.el, false); }
    if (buttons.skill) buttons.skill.style.opacity = P.skillCd > 0 ? .4 : 1;
    if (party && sword.userData.id !== party.weapon()) { sword.userData.id = party.weapon(); sword.clear(); sword.add(...weaponMesh(sword.userData.id).children); }
    P.drawn = (P.drawn || 0) - dt; sword.visible = (heroRig ? P.drawn > 0 : P.swing > 0) && !(party && party.field() !== 'aiko'); if (sword.visible && !heroRig) { const s = P.swing / .2; sword.rotation.set(P.combo === 2 ? s * 1.6 - .8 : 0, (P.combo === 1 ? 1 - s : s) * 2.4 - 1.2, 0); }
    if (acts.use) onUse();
    if (P.builds) for (const k in P.builds) if (acts[k]) P.builds[k]();
  }
  /* ---------- target lock ---------- */
  let lock = null; const aimRing = new THREE.Group(), aimMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4d6d').multiplyScalar(1.6), transparent: true, opacity: .9, depthWrite: false, side: THREE.DoubleSide });
  { const r = new THREE.Mesh(new THREE.RingGeometry(.86, 1, 48), aimMat); r.rotation.x = -Math.PI / 2; aimRing.add(r); for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.CircleGeometry(.2, 3), aimMat); t.rotation.x = -Math.PI / 2; t.rotation.z = i * Math.PI / 2; const a = i * Math.PI / 2; t.position.set(Math.cos(a) * 1.2, .01, -Math.sin(a) * 1.2); aimRing.add(t); } aimRing.visible = false; scene.add(aimRing); }
  const far_ = (f) => Math.hypot(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z);
  /* the enemy closest to the middle of the view, near ones first; pressing again moves on to the next, then lets go */
  function lockOn() {
    if (noFight || mode === 'drive' || story.cine()) return; const seen = foes.filter((f) => far_(f) < 24).map((f) => { const a = Math.atan2(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z) - yaw; return [f, far_(f) + Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) * 5]; }).sort((a, b) => a[1] - b[1]).map((a) => a[0]);
    if (!lock) { lock = seen[0] || null; tried = lock ? [lock] : []; if (!lock) say('No enemy close enough to lock on.', 1.5); } else { const next = seen.find((f) => !tried.includes(f)); lock = next || null; if (next) tried.push(next); }
    if (lock) ctl.buzz(25, .3); if (buttons.lock) buttons.lock.classList.toggle('on', !!lock);
  }
  let tried = [];
  function holdLock(dt, now) {
    if (lock && !foes.includes(lock)) { const n = foes.filter((f) => far_(f) < 14).sort((a, b) => far_(a) - far_(b))[0]; lock = n || null; tried = n ? [n] : []; if (buttons.lock) buttons.lock.classList.toggle('on', !!lock); }
    if (lock && far_(lock) > 30) { lock = null; if (buttons.lock) buttons.lock.classList.remove('on'); }
    aimRing.visible = !!lock && !story.cine(); if (!lock) return; const p = lock.g.position; aimRing.position.set(p.x, .09, p.z); aimRing.rotation.y += dt * 1.2; aimRing.scale.setScalar(Math.max(.75, lock.r * 1.35) * (1 + Math.sin(clock.value * 6) * .04));
    if (!ctl.o.turn || lookId != null || now - lookedAt < 900 || far_(lock) < 1.2) return; const want = Math.atan2(p.x - hero.position.x, p.z - hero.position.z); yaw += Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)) * (1 - Math.exp(-dt * 4));
  }
  /* turn to the locked enemy, or to the nearest one when standing still */
  function face_(moving) { const f = lock && far_(lock) < 9 ? lock : ctl.o.aim && !moving ? foes.filter((o) => far_(o) < 4.6 + o.r).sort((a, b) => far_(a) - far_(b))[0] : null; if (f) P.face = Math.atan2(f.g.position.x - hero.position.x, f.g.position.z - hero.position.z); }
  const dustMat = new THREE.MeshBasicMaterial({ color: '#d9cdb4', transparent: true, opacity: .4, depthWrite: false });
  function dust(x, z) { for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(G.ball, dustMat); m.scale.setScalar(rnd(.07, .13)); m.position.set(x + rnd(-.2, .2), .08, z + rnd(-.2, .2)); scene.add(m); fx.push({ m, v: V(rnd(-.6, .6), rnd(1.4, 2.4), rnd(-.6, .6)), t: .3 }); } }
  function strike(range, dmg, element, front) {
    if (plus) plus.strike(range, element);
    for (const f of foes.slice()) { const dx = f.g.position.x - hero.position.x, dz = f.g.position.z - hero.position.z, d = Math.hypot(dx, dz); if (d > range + f.r) continue; if (front && d > 1.2 && (dx * Math.sin(P.face) + dz * Math.cos(P.face)) / d < .25) continue; hurt(f, dmg, element); }
  }
  /* anonymous counters for Admin > Aiko's Quest > Player stats: chapters, levels and minutes, never who */
  let played = 0; const watch = mode === 'quest' ? setInterval(() => { if (document.hidden || dead) return; played += 10; for (const m of [1, 5, 10, 20, 30, 60]) if (played === m * 60) track('min' + m, true); for (let i = 1; i <= Math.min(45, save.quest || 0); i++) track('ch' + i); for (const l of [5, 10, 20, 30, 50]) if ((save.level || 1) >= l) track('lv' + l); }, 10000) : 0;
  if (mode === 'quest') { track('start'); const e = event(); if (e.end) setTimeout(() => { if (!dead) say('🎉 ' + e.name + ': ' + eventWords(e), 7); }, 9000); }
  say(mode === 'drive' ? '' : 'Loading…', 30);
  if (mode === 'quest' && !api.title) askAge(box);
  raf = requestAnimationFrame(frame);
  if (window.__MK_TEST) window.__mk3 = { cull, saved, relief, opt: setAll, opts, get plus() { return plus; }, get saves() { return saves; }, get fx2() { return fx2; }, get monitor() { return monitor; }, get voice() { return voice; }, audio, dog, world, EV: EVENINGS, get pets() { return pets; }, ctl, closet, lockOn, get lock() { return lock; }, renderer, get yaw() { return yaw; }, set yaw(v) { yaw = camYaw = v; }, get tips() { return tips; }, get bonds() { return bonds; }, get life() { return life; }, get home() { return home; }, get loves() { return loves; }, get chat() { return chat; }, get photo() { return photo; }, get saga() { return saga; }, get romance() { return romance; }, get realm() { return realm; }, get quests() { return quests; }, get party() { return party; }, get fx() { return fx2; }, zen: () => zen, damage, get fights() { return fights; }, get hall() { return hall; }, get rig() { return heroRig; }, get gait() { return heroGait; }, move: (m) => { heroMove = m; }, hurt, foe, save, story, hero, foes, P, press, cam, scene, pipe, get npc() { return saga.npc; } };

  return () => {
    dead = true; renderer.domElement.removeEventListener('webglcontextlost', cardLost); removeEventListener('error', oops); removeEventListener('unhandledrejection', oops); dog.stop(); if (monitor) monitor.dispose(); if (voice) voice.dispose(); if (relief) relief.dispose(); cull.dispose(); if (plus) plus.dispose(); land.stop(); tidy.stop(); clearInterval(watch); audio.stop(); cancelAnimationFrame(raf); ro.disconnect(); removeEventListener('keydown', kd); removeEventListener('keyup', ku);
    if (document.fullscreenElement === box) document.exitFullscreen();
    scene.traverse((o) => { if (o.isMesh && !Object.values(G).includes(o.geometry)) o.geometry.dispose(); });
    envRT.dispose(); pipe.dispose(); renderer.dispose(); renderer.forceContextLoss();
  };
}
window.MKGames = window.MKGames || {};
for (const [slug, mode] of [['aikos-quest', 'quest'], ['dungeon-raider', 'dungeon'], ['survival-island', 'survival'], ['city-drive', 'drive'], ['arena-battle', 'arena'], ['marketerr-city', 'city']]) window.MKGames[slug] = (stage, api) => start(mode, stage, api);
window.MKStudio = (el, opts) => createStudio(el, opts);
