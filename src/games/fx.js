/* Everything that makes a moment feel big: weather and aurora, the close-up for a burst, the light and petals of a love scene,
   fireworks, the memory photo afterwards, and the combo counter. It only adds to the scene and always cleans up after itself. */
import { createSwarm } from './plus/swarm.js';
import { opts } from './opts.js';
import * as THREE from 'three';
import { makeDrift } from './gfx.js';
import { snowfall } from './realism.js';
import { full } from './art.js';
import { CONF } from './conf.js';

const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const rnd = (a, b) => a + Math.random() * (b - a), ALBUM = 'mk:w3:album';
export const album = () => { try { return JSON.parse(localStorage.getItem(ALBUM)) || []; } catch (e) { return []; } };
function paint(size, draw) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const heartTex = () => paint(96, (g, s) => { const r = g.createRadialGradient(s * .4, s * .36, 4, s / 2, s / 2, s * .55); r.addColorStop(0, '#fff'); r.addColorStop(.35, '#ff9cc0'); r.addColorStop(1, '#ff3d7a'); g.fillStyle = r; g.shadowColor = '#ff7aa8'; g.shadowBlur = 10; g.beginPath(); g.moveTo(s / 2, s * .82); g.bezierCurveTo(s * .02, s * .5, s * .18, s * .12, s / 2, s * .34); g.bezierCurveTo(s * .82, s * .12, s * .98, s * .5, s / 2, s * .82); g.fill(); });
const discTex = () => paint(128, (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, s * .08, s / 2, s / 2, s * .48); r.addColorStop(0, 'rgba(255,255,255,.42)'); r.addColorStop(.78, 'rgba(255,255,255,.5)'); r.addColorStop(.9, 'rgba(255,255,255,.95)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); });
const flareTex = () => paint(128, (g, s) => { const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); r.addColorStop(0, '#fff'); r.addColorStop(.18, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, s, s); g.globalCompositeOperation = 'lighter'; for (const [w, h] of [[s, 3], [3, s]]) { const q = g.createLinearGradient((s - w) / 2, (s - h) / 2, (s + w) / 2, (s + h) / 2); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.5, '#fff'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect((s - w) / 2, (s - h) / 2, w, h); } });

export function createFx({ renderer, scene, box, cam, pipe, sun, hemi, audio, lite, hero, day }) {
  const swarm = renderer ? createSwarm(renderer, scene) : null; const add = THREE.AdditiveBlending, strength = () => CONF.kissFx / 100;
  /* ---------- weather ---------- */
  const SKY = { petals: { color: '#ffb7d5', n: 260, size: .2, fall: .7, sway: 1.6, additive: false }, rain: { color: '#a9c8ff', n: 1100, size: .09, fall: 20, sway: .15, spread: 24, high: 16, additive: false }, snow: { color: '#ffffff', n: 3000, size: .13, fall: 1.4, sway: 1.1, spread: 15, high: 9, additive: false }, fireflies: { color: '#fff08a', n: 170, size: .17, fall: -.12, sway: 1.4, high: 5, bright: 2.2 } };
  const made = {}; let now = '', forced = null, white = 0, covers = null, still = false;
  const plan = (hour) => { const mine = opts().weather, want = forced || mine !== 'auto' && mine || ['auto', 'clear', 'petals', 'rain', 'snow', 'fireflies'][CONF.weather] || 'auto'; if (want !== 'auto') return want; if (CONF.winter && new Date().getMonth() === 11) return 'snow'; const d = day() % 5; return hour >= 19 || hour < 5 ? 'fireflies' : d === 3 && hour > 12 && hour < 16 ? 'rain' : d % 2 ? 'petals' : 'clear'; };
  function weather(dt, zone, hour, indoors, light = 1) {
    const next = indoors ? 'clear' : zone === 'home' ? plan(hour) : zone === 'frost' ? 'snow' : zone === 'grove' ? 'fireflies' : 'clear';
    if (next !== now) { now = next; if (SKY[now] && !made[now]) { made[now] = makeDrift(lite ? { ...SKY[now], n: Math.round(SKY[now].n / 3) } : SKY[now]); scene.add(made[now].points); } }
    /* on the higher levels the graphics card simulates every flake: plus/swarm.js */
    const real = swarm && swarm.can(pipe.level) && !still && /^(snow|petals)$/.test(now); if (swarm) { swarm.set(real ? now : '', pipe.level); if (real) swarm.tick(dt, hero.position, light); }
    for (const k in made) made[k].points.visible = k === now && !still && !real;   // a clear sky for stargazing; the snow on the ground stays
    if (made[now]) made[now].step(dt, hero.position);
    /* snow slowly settles on the grass and melts again afterwards */
    const goal = now === 'snow' && zone === 'home' ? 1 : 0; if (Math.abs(goal - white) > .002) { white += Math.sign(goal - white) * Math.min(Math.abs(goal - white), dt * .22);
      snowfall.value = white; if (!covers) { covers = []; scene.traverse((o) => { if (o.isMesh && o.userData.grass && o.material.color) covers.push([o.material.color, o.material.color.clone(), new THREE.Color(.62, .8, 1.15)]); }); }
      for (const [c, from, to] of covers) c.copy(from).lerp(to, white * .82); }
  }

  /* ---------- burst close-up ---------- */
  const cut = el('div', 'w3-cutin'); cut.hidden = true; box.append(cut); let cutT = 0;
  function cutin(id, color, name, move) { if (!CONF.cutin) return; const pic = el('img'); pic.src = full(id); pic.alt = ''; const text = el('div', ''); text.append(el('strong', '', move), el('span', '', name)); cut.style.setProperty('--c', color); cut.replaceChildren(el('i', ''), pic, text); cut.hidden = false; cut.classList.remove('on'); void cut.offsetWidth; cut.classList.add('on'); cutT = 1.15; }

  /* ---------- fireworks ---------- */
  const shells = []; let flare = null;
  function firework(x, y, z, color) { const n = lite ? 40 : 110, p = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), b = Math.acos(rnd(-1, 1)), s = rnd(5, 7.5); v.push(Math.sin(b) * Math.cos(a) * s, Math.cos(b) * s, Math.sin(b) * Math.sin(a) * s); p.set([x, y, z], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ color: new THREE.Color(color).multiplyScalar(2.4), size: .5, map: flare || (flare = flareTex()), transparent: true, depthWrite: false, blending: add })); m.frustumCulled = false; scene.add(m); shells.push({ m, v, t: 0 }); audio.sfx('pop'); }
  function sparks(dt) { for (let i = shells.length - 1; i >= 0; i--) { const s = shells[i], p = s.m.geometry.attributes.position; s.t += dt; for (let k = 0; k < p.count * 3; k++) { s.v[k] *= 1 - dt * 1.5; if (k % 3 === 1) s.v[k] -= dt * 2.4; p.array[k] += s.v[k] * dt; } p.needsUpdate = true; s.m.material.opacity = Math.max(0, 1 - s.t / 2); if (s.t > 2) { scene.remove(s.m); s.m.geometry.dispose(); s.m.material.dispose(); shells.splice(i, 1); } } }

  /* ---------- love scenes ---------- */
  const veil = el('div', 'w3-rose'); veil.append(el('i', ''), el('i', ''), el('i', '')); veil.hidden = true; box.append(veil);
  let love = null, kit = null, snap = null; const gold = new THREE.Color('#ffc27a'), rose = new THREE.Color('#ffb3cf'), moonlit = new THREE.Color('#9db4ff'), dusk = new THREE.Color('#e8b0a4'), starlit = new THREE.Color('#8fa4e8'), violet = new THREE.Color('#a48cff'), q = new THREE.Object3D();
  function build() {
    const petals = new THREE.InstancedMesh(new THREE.PlaneGeometry(.1, .065, 2, 1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, transparent: true, opacity: .95 }), lite ? 60 : 190), seeds = []; const bend = petals.geometry.attributes.position; for (let i = 0; i < bend.count; i++) bend.setZ(i, Math.abs(bend.getX(i)) * .45);
    for (let i = 0; i < petals.count; i++) { seeds.push([rnd(0, 6.28), rnd(.75, 3.6), rnd(0, 3.4), rnd(.25, .8), rnd(0, 9)]); petals.setColorAt(i, new THREE.Color(['#ffb1cd', '#ff8fb8', '#ffd9e6', '#fff3f7'][i % 4])); } petals.frustumCulled = false;
    const disc = discTex(), heart = heartTex(), spr = (map, color, blend) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, opacity: 0, blending: blend })); s.visible = false; scene.add(s); return s; };
    const bokeh = Array.from({ length: lite ? 12 : 34 }, (_, i) => spr(disc, ['#ffd08a', '#ff9cc0', '#ffe9c4', '#c9a2ff'][i % 4], add)), hearts = Array.from({ length: 16 }, () => spr(heart, '#ffffff', THREE.NormalBlending)), glow = spr(flare || (flare = flareTex()), '#fff0d8', add), ring = new THREE.Mesh(new THREE.RingGeometry(.94, 1, 72), new THREE.MeshBasicMaterial({ color: '#ffe0ec', transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: add }));
    ring.visible = petals.visible = false; scene.add(petals, ring); return { petals, seeds, bokeh, hearts, glow, ring };
  }
  /* s: { kind, mid, side, who, heat } ; heat is how much they love each other, 0 to 100 */
  function begin(s) { if (!strength()) return; if (!kit) kit = build(); love = { ...s, t: 0, touch: false, shot: false, next: 3.4, beat: .4, out: 0 }; kit.petals.visible = !s.mood; veil.dataset.mood = s.mood || ''; kit.bokeh.forEach((b, i) => { const back = rnd(2.6, 8), across = rnd(-1, 1) * back * .95; b.position.set(s.mid.x - s.side.x * back - s.side.z * across, rnd(.3, 3.8), s.mid.z - s.side.z * back + s.side.x * across); b.scale.setScalar(rnd(.16, .5) * (back / 4)); b.userData.p = rnd(0, 6.28); b.visible = true; }); veil.hidden = s.mood === 'friend'; veil.style.setProperty('--k', strength()); pipe.glow((s.mood ? .16 : .55 * .45) * strength()); if (s.mood !== 'friend' && s.mood !== 'club') audio.sfx('love'); }
  function touchDown(at) { love.touch = true; kit.ring.position.copy(at); kit.ring.visible = kit.glow.visible = !love.mood; kit.glow.position.copy(at); love.ringT = 0; if (love.mood === 'friend' || love.mood === 'club') return; audio.sfx('chime'); veil.classList.remove('hit'); void veil.offsetWidth; veil.classList.add('hit'); }
  function end(note) { if (!love) return; const s = love; love = null; kit.petals.visible = kit.ring.visible = kit.glow.visible = false; for (const b of kit.bokeh.concat(kit.hearts)) b.visible = false; veil.hidden = true; pipe.glow(0); pipe.focus(0, 0); if (note !== false && s.pic) card(s); }
  let sharp = 0; const clear = (on) => { sharp += ((on ? 1 : 0) - sharp) * .12; };   // a close shot of a kiss stays clean: nothing drifts between the lens and the two faces
  function romance(dt, t, lips, view) {
    if (!love) return; const s = love, k = Math.min(1, (s.t += dt) / 1.6) * strength(), { petals, seeds, bokeh, hearts, glow, ring } = kit, at = lips || { x: s.mid.x, y: 1.5, z: s.mid.z };
    /* evenings by lantern or starlight stay night: a soft moon, just bright enough to read a face */
    const plain = s.mood === 'friend';
    if (plain) { /* between friends the day stays the day */ }
    else if (s.mood === 'morning') { sun.color.lerp(gold, k * .3); sun.intensity += (Math.max(1.7, sun.intensity) - sun.intensity) * k; hemi.intensity += (Math.max(1.15, hemi.intensity) - hemi.intensity) * k; }
    else if (s.mood === 'club') { sun.color.lerp(moonlit, k); sun.intensity += (.42 - sun.intensity) * k; hemi.color.lerp(violet, k * .8); hemi.intensity += (.62 - hemi.intensity) * k; }
    else if (s.mood) { const star = s.mood === 'stars'; sun.color.lerp(moonlit, k * .8); hemi.color.lerp(star ? starlit : dusk, k * .6); sun.intensity += ((star ? .62 : .5) - sun.intensity) * k; hemi.intensity += ((star ? .8 : .86) - hemi.intensity) * k; }
    /* evening gold and rose, whatever the clock says */
    else { sun.color.lerp(gold, k * .75); hemi.color.lerp(rose, k * .4); if (sun.intensity < 1.5) sun.intensity += (1.5 - sun.intensity) * k; if (hemi.intensity < 1) hemi.intensity += (1 - hemi.intensity) * k; }
    if (!s.mood) seeds.forEach(([a, r, h, v, p], i) => { const u = a + s.t * v * (.55 + .5 / r), y = (h + s.t * (.16 + v * .2)) % 3.4; q.position.set(s.mid.x + Math.cos(u) * r, y, s.mid.z + Math.sin(u) * r); q.rotation.set(s.t * 1.7 + p, u, s.t * 1.1 + p); q.scale.setScalar(Math.min(1, y * 3, (3.4 - y) * 3) * Math.min(1, k * 1.4) * (r < 1 ? .7 : 1) * (1 - sharp * .95)); q.updateMatrix(); petals.setMatrixAt(i, q.matrix); }); petals.instanceMatrix.needsUpdate = true;
    for (const b of bokeh) { b.material.opacity = plain ? 0 : (1 - sharp * .9) * k * (.2 + .16 * Math.sin(t * 1.3 + b.userData.p)); b.position.y += dt * .06; }
    if (s.kind === 'kiss' ? s.t > 2.3 && !s.touch : s.t > 1.1 && !s.touch) touchDown(at);
    if (s.touch && !s.mood) { s.ringT += dt; const u = Math.min(1, s.ringT / 1.5); ring.lookAt(cam.position); ring.scale.setScalar(.05 + u * 1.9); ring.material.opacity = (1 - u) * .7 * strength(); glow.position.set(at.x, at.y, at.z); glow.scale.setScalar(.25 + Math.sin(t * 2.2) * .04 + (1 - u) * .8); glow.material.opacity = ((s.kind === 'kiss' ? .1 : .08) + (1 - u) * (1 - u) * .3) * strength() * (1 - sharp); }
    hearts.forEach((h, i) => { const life = ((s.t * .32 + i / hearts.length) % 1), on = s.touch && s.t > 2 + i * .12; h.visible = on; if (!on || plain || (s.mood && i % 3)) { h.visible = false; return; } const a = i * 2.4, r = .3 + (i % 5) * .13 + life * .5; h.position.set(at.x + Math.cos(a) * r - s.side.x * .25, at.y + .12 + life * 1.25, at.z + Math.sin(a) * r - s.side.z * .25); h.scale.setScalar((.05 + (i % 3) * .022) * Math.min(1, life * 6)); h.material.opacity = Math.min(1, (1 - life) * 2.2) * strength() * (1 - sharp); h.material.rotation = Math.sin(t * 2 + i) * .25; });
    if (s.kind === 'kiss') { s.beat -= dt; if (s.beat <= 0 && s.t < 9) { s.beat = Math.max(.72, 1.05 - s.t * .05); audio.sfx('heart'); veil.classList.toggle('beat'); } }
    if (s.heat >= 55 && s.kind === 'kiss' && s.t > s.next) { s.next = s.t + rnd(.55, 1); const d = rnd(16, 26), w = rnd(-10, 10); firework(s.mid.x - s.side.x * d - s.side.z * w, rnd(8, 13), s.mid.z - s.side.z * d + s.side.x * w, ['#ff7ab0', '#ffd166', '#8fd3ff', '#c79bff'][Math.floor(rnd(0, 4))]); }
    if ((s.mood !== 'friend' || s.title) && (s.shot || 0) < 2 && s.t > (s.kind === 'kiss' ? [2.9, 5.6] : [2, 4])[s.shot || 0]) { s.shot = (s.shot || 0) + 1; snap = s; }   // a second, closer picture replaces the first
    const eye = view || at; pipe.focus(cam.position.distanceTo(q.position.set(eye.x, eye.y, eye.z)), (plain ? .011 : .018) * k * (1 - sharp * .45));
  }
  /* the picture has to be taken in the same breath as the frame is drawn */
  function after(canvas) { if (!snap) return; const s = snap; snap = null; try { const c = document.createElement('canvas'), w = canvas.width, h = canvas.height, k = Math.max(420 / w, 280 / h); c.width = 420; c.height = 280; c.getContext('2d').drawImage(canvas, (420 - w * k) / 2, (280 - h * k) / 2, w * k, h * k); s.pic = c.toDataURL('image/jpeg', .78); const all = album(); if (s.shot > 1) all.shift(); all.unshift({ who: s.who, kind: s.kind, title: s.title, day: day(), pic: s.pic }); localStorage.setItem(ALBUM, JSON.stringify(all.slice(0, 12))); } catch (e) { /* storage full or blocked: the scene still plays */ } }
  const polaroid = el('div', 'w3-memory'); polaroid.hidden = true; box.append(polaroid); let polT = 0;
  function card(s) { const i = el('img'); i.src = s.pic; i.alt = ''; polaroid.replaceChildren(i, el('strong', '', (s.title ? s.title + ' with ' : 'With ') + s.who), el('span', '', 'Day ' + s.day0 + ' · saved to your album')); polaroid.hidden = false; polT = 3.6; }

  /* ---------- combo ---------- */
  const combo = el('div', 'w3-combo'); combo.hidden = true; box.append(combo); let hits = 0, comboT = 0, best = 0;
  function hit() { if (!CONF.comboOn) return 0; hits++; comboT = 2.6; best = Math.max(best, hits); if (hits > 2) { combo.hidden = false; combo.replaceChildren(el('b', '', String(hits)), el('span', '', hits >= 60 ? 'UNSTOPPABLE' : hits >= 35 ? 'BRILLIANT' : hits >= 15 ? 'GREAT' : 'COMBO')); combo.classList.remove('pop'); void combo.offsetWidth; combo.classList.add('pop'); } return Math.min(.5, hits * .01); }

  return { get swarm() { return swarm; }, weather, cutin, firework, begin, end, hit, after, snow: (on) => { forced = on ? 'snow' : null; }, still: (on) => { still = on; }, loving: () => !!love, combo: () => best, state: () => now,
    clear, tick(dt, t, lips, view) { romance(dt, t, lips, view); sparks(dt); if (cutT > 0) { cutT -= dt; if (cutT <= 0) cut.hidden = true; } if (polT > 0) { polT -= dt; if (polT <= 0) polaroid.hidden = true; } if (comboT > 0) { comboT -= dt; if (comboT <= 0) { hits = 0; combo.hidden = true; } } } };
}
