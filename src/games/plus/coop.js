/* Play together: two players in one world. The browsers talk through a private room on the site's realtime service; nothing is stored.
   Shared: where you both are, what you wear, short ready-made calls, and the strength of a great beast. There is no free text. */
import * as THREE from 'three';
import { el, btn, box, light } from './kit.js';
import { ZONES } from '../realm.js';
import { makeRig } from '../moves.js';
import { makeStride } from '../stride.js';
import { aikoMotion } from '../aiko-fx.js';

const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', WEAR = /^(boss|casual|active|biker|tracksuit|office|executive|jumpsuit|kimono|kurti|saree|lehenga|gown|dress)$/, NAME = /^[A-Za-z0-9 _.-]{2,16}$/, BAD = /fuck|shit|bitch|cunt|nigg|rape|chutiya|madarchod|bhenchod|randi|porn/i;
export const CALLS = [['👋', 'Hello!', 'greet'], ['🏃', 'Follow me!', 'point'], ['✋', 'Wait for me', 'greet'], ['👹', 'Boss together?', 'cheer'], ['🎉', 'Well played!', 'cheer'], ['🙏', 'Thank you', 'bow']];
export const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(5)), (n) => ABC[n % ABC.length]).join('');
const num = (v, lo, hi) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : 0);
/* the wire: a room of the realtime service, joined with the site's public key */
export function wire(code, on) {
  const c = window.MARKETERR_SUPABASE; if (!c || typeof WebSocket !== 'function') { on.state('off'); return { send() {}, close() {} }; }
  const topic = 'realtime:aiko-' + code; let ws = null, ref = 1, beat = 0, tries = 0, dead = false, ready = false; const raw = (o) => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(o)); };
  function open() {
    on.state('joining'); ws = new WebSocket(c.url.replace(/^http/, 'ws') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(c.anonKey) + '&vsn=1.0.0');
    ws.onopen = () => { raw({ topic, event: 'phx_join', ref: String(ref++), payload: { config: { broadcast: { ack: false, self: false }, presence: { key: '' }, postgres_changes: [], private: false } } }); clearInterval(beat); beat = setInterval(() => raw({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(ref++) }), 25000); };
    ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (x) { return; } if (m.topic !== topic) return; if (m.event === 'phx_reply') { if (ready) return; if (m.payload && m.payload.status === 'ok') { ready = true; tries = 0; on.state('open'); } else { on.state('refused'); close(); } } else if (m.event === 'broadcast' && m.payload && m.payload.event === 'm' && m.payload.payload && typeof m.payload.payload === 'object') on.message(m.payload.payload); };
    ws.onclose = () => { ready = false; clearInterval(beat); if (dead) return; if (++tries > 4) return on.state('lost'); on.state('joining'); setTimeout(() => { if (!dead) open(); }, 800 * tries * tries); };
  }
  function close() { dead = true; clearInterval(beat); if (ws) { raw({ topic, event: 'phx_leave', payload: {}, ref: String(ref++) }); try { ws.close(); } catch (e) { /* already gone */ } } }
  open(); return { send(o) { if (ready) raw({ topic, event: 'broadcast', ref: String(ref++), payload: { type: 'broadcast', event: 'm', payload: o } }); }, close };
}

export function createCoop(x) {
  const { scene, hero, P, d, save, say, keep, sfx, foes, hurt, load3d, tally, titles, vfx, moveNow } = x, me = newCode() + newCode(); let link = null, code = '', state = '', mate = null, acc = 0, was = '', idle = 0, beast = null, out = 0, card = null, paint = null, told = false;
  let name = ''; try { name = localStorage.getItem('mk:player') || ''; } catch (e) { /* private mode */ } if (!NAME.test(name) || BAD.test(name)) name = 'Player ' + (10 + Math.floor(Math.random() * 90));
  const refresh = () => { if (paint) paint(); };
  function join(c) { leave(true); code = c; told = false; link = wire(c, { state(s) { state = s; if (s === 'open') { link && link.send({ i: me, t: 'hi' }); say('Room ' + code + ' is open.', 2.4); } if (s === 'lost' || s === 'refused' || s === 'off') { say('The shared room cannot be reached right now.', 3); drop(); } refresh(); }, message: hear }); }
  function leave(quiet) { if (link) { link.send({ i: me, t: 'bye' }); link.close(); } link = null; code = state = ''; drop(); if (!quiet) say('You are playing alone again.', 2); refresh(); }
  function drop() { if (!mate) return; scene.remove(mate.g); mate.g.traverse((o) => { if (o.isSprite) { o.material.map.dispose(); o.material.dispose(); } }); mate = null; refresh(); }

  /* ---------- the other player ---------- */
  function hear(m) {
    if (typeof m.i !== 'string' || m.i.length !== 10 || m.i === me) return; if (m.t === 'full' && m.to === me && !mate) { say('That room already has two players.', 3); return leave(true); }
    if (mate && mate.id !== m.i) { if (m.t === 'hi' || m.t === 's') link.send({ i: me, t: 'full', to: m.i }); return; }
    if (m.t === 'bye') { if (mate) say(mate.name + ' has left.', 2.4); return drop(); } if (m.t === 'hi') { was = ''; return; }
    if (m.t === 's') { if (!mate) arrive(m.i); const z = ZONES[m.z] ? m.z : 'home', p = Array.isArray(m.p) ? m.p : [0, 0, 0], nm = NAME.test(m.n || '') && !BAD.test(m.n) ? m.n : 'Friend', wear = WEAR.test(m.o || '') ? m.o : 'casual', ti = titles.known(m.b); mate.to.set(ZONES[z].x + num(p[0], -14000, 14000) / 100, num(p[1], -1500, 3000) / 100, ZONES[z].z + num(p[2], -14000, 14000) / 100); if (mate.zone !== z || mate.g.position.distanceTo(mate.to) > 14) mate.g.position.copy(mate.to); mate.zone = z; mate.ry = num(m.r, -700, 700) / 100; mate.pose = /^(swim|climb)$/.test(m.a) ? m.a : ''; mate.lv = Math.round(num(m.l, 1, 90)); mate.seen = performance.now(); mate.busy = !!m.w; if (mate.wear !== wear) dress(wear); if (mate.name !== nm || mate.title !== ti) { mate.name = nm; mate.title = ti; label(); refresh(); } return; }
    if (!mate) return;
    if (m.t === 'c' && CALLS[m.k]) { const [icon, text, move] = CALLS[m.k]; mate.act = { name: move, t: 0 }; if (mate.zone === x.zone()) x.emote(icon + ' ' + text, new THREE.Vector3(mate.g.position.x, mate.g.position.y + 2.7, mate.g.position.z), '#ffffff', 1.1, 2.6); say(mate.name + ': ' + text, 2.4); sfx('chime'); }
    if (m.t === 'd' && beast && m.z === x.zone() && foes.includes(beast)) { const n = beast.max * num(m.v, 0, .08); beast.seenHp -= n; if (beast.hp - n <= 1) beast.hp = Math.max(1, beast.hp - n); else beast.hp -= n; vfx.hit(beast, '#ffffff', false); }
    if (m.t === 'k' && beast && m.z === x.zone() && foes.includes(beast)) { beast.on = []; beast.guard = 0; beast.hp = .5; hurt(beast, 5, null, true); }
  }
  function arrive(id) { const g = new THREE.Group(); scene.add(g); mate = { id, g, to: new THREE.Vector3(), name: 'Friend', zone: '', ry: 0, wear: '', lv: 1, seen: performance.now(), speed: 0, title: '' }; const s = new THREE.Mesh(new THREE.CircleGeometry(.5, 24), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .28, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.y = .04; g.add(s); mate.spot = new THREE.Mesh(new THREE.RingGeometry(.62, .74, 40), light('#9dffd6', .8, 1.5)); mate.spot.rotation.x = -Math.PI / 2; mate.spot.position.y = .05; g.add(mate.spot); sfx('love'); x.banner('Playing together', 'A friend has arrived'); refresh(); }
  function label() { if (mate.sign) { mate.g.remove(mate.sign); mate.sign.material.map.dispose(); mate.sign.material.dispose(); } mate.sign = titles.sign(mate.title, mate.name); mate.sign.position.y = 2.42; mate.g.add(mate.sign); }
  function dress(wear) { const m0 = mate; m0.wear = wear; load3d('/models/aiko/' + wear + '.lite.glb', (m, clips) => { if (mate !== m0 || m0.wear !== wear) return; if (m0.m) m0.g.remove(m0.m); const bb = new THREE.Box3().setFromObject(m), h = bb.max.y - bb.min.y; if (h > .01) { m.scale.multiplyScalar(1.72 / h); m.position.y = -bb.min.y * 1.72 / h; } m0.g.updateMatrixWorld(true); const turn = m0.g.rotation.y; m0.g.rotation.y = 0; m0.g.add(m); m0.g.updateMatrixWorld(true); m0.m = m; m0.mixer = new THREE.AnimationMixer(m); const idle = clips.find((c) => c.name === 'Idle') || clips[0]; if (idle) m0.mixer.clipAction(idle).play(); m0.life = aikoMotion(m); m0.rig = makeRig(m0.g, m); m0.gait = makeStride(m0.g, m, m0.rig); m0.g.rotation.y = turn; }); }

  /* ---------- every frame ---------- */
  let ph = 0; const last = new THREE.Vector3();
  function tick(dt) {
    if (!link) return; const zone = x.zone(), z = ZONES[zone];
    if (state === 'open') {
      acc += dt; idle += dt; const p = hero.position, body = [Math.round((p.x - z.x) * 100), Math.round(p.y * 100), Math.round((p.z - z.z) * 100)], o = { i: me, t: 's', n: name, z: zone, p: body, r: Math.round(Math.atan2(Math.sin(hero.rotation.y), Math.cos(hero.rotation.y)) * 100), a: x.body(), o: WEAR.test(x.wearing()) ? x.wearing() : 'casual', b: titles.id(), l: save.level || 1, w: x.away() ? 1 : 0 }, key = JSON.stringify(o); if (key !== was && acc > .24 || idle > 1.4) { acc = idle = 0; was = key; link.send(o); }
      const b = x.away() ? null : foes.find((f) => f.zone === zone && f.name && /^(boss|queen|king)$/.test(f.kind)) || null; if (b !== beast) { if (beast && !b && mate && mate.zone === zone && beast.shared) { link.send({ i: me, t: 'k', z: zone }); tally('coop'); say('Beaten together!', 2.6); keep(); } beast = b; if (b) b.seenHp = b.hp; out = 0; } if (beast && mate && mate.zone === zone && !mate.busy) { beast.shared = true; if (!told) { told = true; say('This great beast is shared: every hit of yours counts in both games.', 4); } out += Math.max(0, beast.seenHp - beast.hp); beast.seenHp = beast.hp; if (out > 0 && (send_ += dt) > .34) { send_ = 0; link.send({ i: me, t: 'd', z: zone, v: Math.min(.08, out / beast.max) }); out = 0; } }
    }
    if (!mate) return; if (performance.now() - mate.seen > 9000) { say(mate.name + ' lost the connection.', 2.6); return drop(); }
    const here = mate.zone === zone && !x.away() && !mate.busy; mate.g.visible = here; if (!here) return; last.copy(mate.g.position); mate.g.position.lerp(mate.to, 1 - Math.exp(-dt * 7)); const v = last.distanceTo(mate.g.position) / Math.max(dt, .001); mate.speed += (v - mate.speed) * Math.min(1, dt * 8); mate.g.rotation.y += Math.atan2(Math.sin(mate.ry - mate.g.rotation.y), Math.cos(mate.ry - mate.g.rotation.y)) * (1 - Math.exp(-dt * 9)); mate.g.rotation.order = 'YXZ'; mate.spot.visible = mate.g.position.y < .4;
    if (!mate.m) return; if (mate.rig) mate.rig.restore(); mate.life.restore(); mate.mixer.update(dt); mate.life.apply(dt, mate.g); const lean = mate.pose === 'swim' && mate.speed > .6 ? 1.35 : 0; mate.g.rotation.x += (lean - mate.g.rotation.x) * Math.min(1, dt * 6); mate.gait.step(dt, { clip: 'Idle', quiet: !!mate.pose }); if (!mate.rig) return; if (mate.pose) { ph = (ph + dt * .9) % 1; mate.rig.play(mate.pose === 'climb' ? 'climb' : lean ? 'swim' : 'tread', ph, 1); } else if (mate.act) { mate.act.t += dt / 1.6; if (mate.act.t >= 1) mate.act = null; else mate.rig.play(mate.act.name, mate.act.t); }
  }
  let send_ = 0; const call = (k) => { if (!mate) return; link.send({ i: me, t: 'c', k }); moveNow(CALLS[k][2], 1.6); x.emote(CALLS[k][0] + ' ' + CALLS[k][1], new THREE.Vector3(hero.position.x, hero.position.y + 2.7, hero.position.z), '#ffffff', 1.1, 2.4); };
  const link_ = () => location.origin + '/aiko?room=' + code, text = () => 'Play Aiko\'s Quest with me. Room ' + code + ': ' + link_();

  function page(b, _e, _b, shut, again) {
    paint = () => { if (b.isConnected && b.getClientRects().length) again(); }; b.append(box('q-head', el('h4', '', 'Play together'), el('p', '', 'Two players, one world. Walk, ride, swim and fight great beasts side by side.')));
    if (!link) { const n = el('input', 'q-code px-name'), c = el('input', 'q-code'), msg = el('p', 'px-note', ''); n.value = name; n.maxLength = 16; n.setAttribute('aria-label', 'Your nickname'); c.maxLength = 5; c.placeholder = 'Room code'; c.setAttribute('aria-label', 'Room code'); try { c.value = new URLSearchParams(location.search).get('room') || ''; } catch (e) { /* no address */ } for (const i of [n, c]) i.onkeydown = i.onkeyup = (e) => e.stopPropagation(); msg.setAttribute('role', 'status');
      const take = () => { const v = n.value.trim(); if (!NAME.test(v) || BAD.test(v)) { msg.textContent = 'Choose a nickname of 2 to 16 letters and numbers.'; return false; } name = v; try { localStorage.setItem('mk:player', v); } catch (e) { /* private mode */ } return true; };
      b.append(box('q-card', el('label', 'px-lab', 'Your nickname'), n, box('px-row', btn('pull', 'Make a room', () => { if (take()) { join(newCode()); again(); } })), el('label', 'px-lab', 'Or join a friend'), box('px-row', c, btn('pull', 'Join', () => { const v = c.value.trim().toUpperCase(); if (!/^[A-Z0-9]{5}$/.test(v)) { msg.textContent = 'A room code has five letters or numbers.'; return; } if (take()) { join(v); again(); } })), msg)); b.append(el('p', 'px-note', 'Only people with the code can join. There is no typing in the game, only ready-made calls. Your nickname, outfit and position go to your friend\'s game and are not stored.')); return; }
    b.append(box('q-card', box('px-codebox', el('b', '', code), el('span', '', state === 'open' ? (mate ? 'Playing with ' + mate.name : 'Waiting for your friend') : 'Connecting…')), box('px-row', btn('pull', 'Share the code', () => { if (navigator.share) navigator.share({ title: 'Aiko\'s Quest', text: text() }).catch(() => {}); else window.open('https://wa.me/?text=' + encodeURIComponent(text()), '_blank', 'noopener'); }), btn('', 'Copy link', (e) => { navigator.clipboard.writeText(link_()).then(() => { e.target.textContent = 'Copied'; }).catch(() => say(link_(), 8)); }), btn('', 'Leave the room', () => { leave(); again(); }))));
    if (mate) { b.append(box('px-line', el('i', 'px-ico', '🤝'), box('px-text', el('strong', '', mate.name + ' · Lv ' + mate.lv), el('span', '', (ZONES[mate.zone] || ZONES.home).name)), box('px-acts', btn('pull', 'Go there', () => { shut(); go(); }))), box('q-head px-head', el('h4', '', 'Say something')), box('px-row px-say', ...CALLS.map(([i, t], k) => btn('', i + ' ' + t, () => { shut(); call(k); })))); } b.append(el('p', 'px-note', 'Shared: great beasts, travel, riding, swimming and climbing. Each of you keeps your own story, ordinary enemies and rewards.'));
  }
  function go() { if (!mate) return; const z = mate.zone; if (z !== x.zone() && !x.travel(z)) return say('Not now.', 1.4); hero.position.set(mate.to.x + 1.2, 0, mate.to.z + 1.2); x.snap(); }
  addEventListener('pagehide', () => leave(true));
  return { page, tick, join, leave, call, go, on: () => !!link, mate: () => mate, code: () => code, state: () => state, mark: () => (mate && mate.zone === x.zone() ? { x: mate.g.position.x, z: mate.g.position.z, icon: '🤝', name: mate.name } : null), dispose: () => leave(true) };
}
