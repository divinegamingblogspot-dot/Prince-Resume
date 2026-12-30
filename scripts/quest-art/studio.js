/* Browser side of people.mjs: a photo studio for the game's own characters and weapons. Everything it draws comes from
   the 3D models in /models and the weapon shapes in src/games/arms.js. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { styleAiko } from '../../src/games/gfx.js';
import { makePerson, give3D, CAST } from '../../src/games/saga.js';
import { ROSTER } from '../../src/games/party.js';
import { makeRig, MOVES } from '../../src/games/moves.js';
import { makeStride, stage as where } from '../../src/games/stride.js';
import { aikoMotion } from '../../src/games/aiko-fx.js';
import { setStyle, fit } from '../../src/games/look.js';
import { baseOf } from '../../src/games/dress.js';
/* standing poses made for pictures: the weapon stays inside the frame */
const ART = { low: { ru: [.05, .5, -.85], rl: [.2, .42, -.88], lu: [-.1, .62, -.78], ll: [.5, -.75, -.1], twist: -.2, lean: -.03 },
  across: { ru: [.5, .2, -.84], rl: [.55, -.5, .6], lu: [.2, .5, -.84], ll: [.6, -.6, -.3], twist: .2, lean: .02 },
  raise: { ru: [.1, .62, -.7], rl: [.1, .3, .93], lu: [0, .6, -.78], ll: [.45, -.8, -.15], twist: -.18, lean: -.06, head: -.05 },
  mage: { ru: [.12, .42, -.9], rl: [.92, .1, .02], lu: [.2, .8, .1], ll: [.25, .45, .85], twist: .1, lean: -.05 },
  staff: { ru: [.2, .6, -.62], rl: [.12, .25, .95], lu: [-.12, .66, -.74], ll: [.45, -.8, -.12], twist: -.1, lean: -.04 },
  proud: { ru: [-.12, .66, -.74], rl: [.45, -.8, -.12], lu: [-.12, .66, -.74], ll: [.45, -.8, -.12], lean: -.05, head: -.06 } };
for (const k in ART) MOVES['art_' + k] = [1, [[0, ART[k]], [1, ART[k]]]];
import { weaponMesh, WEAPONS } from '../../src/games/arms.js';

const EL = ['#ff6b35', '#6ecbff', '#c58bff', '#3f8cff', '#5ff0c0', '#e0b04a'];
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .84; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; document.body.append(renderer.domElement);
const pm = new THREE.PMREMGenerator(renderer), env = pm.fromScene(new RoomEnvironment(), .04).texture;
const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const load = (url, done, wear) => loader.load(url, (g) => { const m = g.scene; if (wear) m.userData.wear = wear; m.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = o.receiveShadow = true; } }); styleAiko(m); m.updateMatrixWorld(true); done(m, g.animations); });
const weaponOf = { kael: 'pike', rin: 'codex', vex: 'dawn', isolde: 'titan', nyx: 'dawn', neve: 'dawn', ren: 'comet', caspian: 'codex', mira: 'chorus', bram: 'cleaver', kazan: 'cleaver', orin: 'comet', sora: 'dawn', ashen: 'dawn', garron: 'cleaver', taro: 'pike', rhea: 'pike', nila: 'chorus', lumi: 'chorus', marisol: 'dawn', dorian: 'dawn', mei: 'codex', suri: 'chorus', zia: 'gale', aiko: 'dawn' };
/* [move, moment in the move, turn of the body] */
const POSE = { aiko: ['raise', .42], kael: ['staff', .4], rin: ['mage', .35], vex: ['low', .55], isolde: ['low', -.5], nyx: ['across', .45], neve: ['raise', -.4], ren: ['staff', .4], caspian: ['mage', -.35], mira: ['mage', .35], bram: ['low', .4], kazan: ['low', -.4], orin: ['staff', .35], sora: ['raise', .35], ashen: ['across', .4], garron: ['proud', -.3], taro: ['staff', .45], rhea: ['staff', .4], nila: ['mage', .35], lumi: ['mage', -.35], marisol: ['low', .45], dorian: ['raise', .3], mei: ['mage', .35], suri: ['mage', -.4], zia: ['low', .4] };
function stage(tint) {
  const s = new THREE.Scene(); s.environment = env; s.environmentIntensity = .26;
  const key = new THREE.DirectionalLight('#ffe9cf', 1.6); key.position.set(2.4, 4.2, 4.6); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -1.6, right: 1.6, top: 2.4, bottom: -1, near: .5, far: 12 }); key.shadow.radius = 3; key.shadow.bias = -.0006; key.shadow.normalBias = .02;
  const rim = new THREE.DirectionalLight(tint, 2.6); rim.position.set(-3, 2.6, -3.4); const rim2 = new THREE.DirectionalLight('#ffffff', 1.1); rim2.position.set(3.2, 1.4, -3);
  s.add(new THREE.HemisphereLight('#fff0e6', '#8a6a80', .85), key, rim, rim2); return s;
}
const out = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.filter = 'sepia(.09) saturate(1.24) contrast(1.05)'; g.drawImage(renderer.domElement, 0, 0, w, h); return c.toDataURL('image/webp', .86); };
/* Aiko in an outfit, standing on her own two (heeled) feet; feet come from the walking code, arms from the picture poses */
const FEET = { arms: [[.02, .27, -1], [.2, .02, -1], [.02, .27, -1], [.2, .02, -1]], r: [.01, .115, 0], l: [.13, .15, 0], sway: .08, side: -.025, hip: .16, tilt: .04 };
const settle = (p, stance, hold) => { where.eye.set(0, 1.4, 3); for (let i = 0; i < 70; i++) { p.rig.restore(); p.life.restore(); p.mix.update(1 / 60); p.life.apply(1 / 60, p.root); p.gait.step(1 / 60, { clip: 'Idle', stance, hold }); p.root.updateMatrixWorld(true); p.gait.flex(1 / 60); } p.root.updateMatrixWorld(true); };
const aiko = (wear, root) => new Promise((ok) => load('/models/aiko/' + baseOf(wear) + '.glb', (m, clips) => { setStyle(m, {}); fit(m, 1.75); root.add(m); root.updateMatrixWorld(true); const mix = new THREE.AnimationMixer(m); mix.clipAction(clips.find((c) => c.name === 'Idle')).play(); mix.update(.4); const rig = makeRig(root, m); ok({ root, model: m, mix, rig, life: aikoMotion(m), gait: makeStride(root, m, rig) }); }, wear));
window.shootPerson = async (id) => {
  const tint = EL[(ROSTER[id] || {}).elem ?? 2] || '#c58bff', s = stage(tint), root = new THREE.Group(); s.add(root); let rig, model, me = null;
  if (id === 'aiko') { me = await aiko('boss', root); rig = me.rig; model = me.model; settle(me, FEET, true); }
  else { const p = makePerson(CAST[id] || (ROSTER[id] && ROSTER[id].look) || CAST.vex); root.add(p.g); give3D(p, id, load); for (let i = 0; i < 400 && !p.m; i++) await new Promise((r) => setTimeout(r, 100)); if (!p.m) return null; where.eye.set(0, 1.4, 3); where.hero = null; if (weaponOf[id]) p.blade = true; for (let i = 0; i < 60; i++) p.m.step(1 / 60, 'Idle'); rig = p.m.rig; model = p.m.model; }
  model.traverse((o) => { const d = o.morphTargetDictionary; if (d) { if (d.Smile != null) o.morphTargetInfluences[d.Smile] = .45; if (d.Blink != null) o.morphTargetInfluences[d.Blink] = 0; } });
  const [art, turn] = POSE[id] || ['proud', id.charCodeAt(1) % 2 ? .4 : -.35], move = 'art_' + art, k = .5;
  root.rotation.y = turn; root.updateMatrixWorld(true); rig.play(move, k, 1); let held = null; if (weaponOf[id] && art !== 'proud') { const w = held = weaponMesh(weaponOf[id]); w.scale.setScalar(weaponOf[id] === 'pike' ? .56 : .66); root.children[0].type === 'Group' && id !== 'aiko' ? root.children[0].add(w) : root.add(w); (id === 'aiko' ? rig : rig).hold(w); }
  root.updateMatrixWorld(true);
  const cam = new THREE.PerspectiveCamera(20, 3 / 4, .1, 50); cam.position.set(0, 1.05, 7.1); cam.lookAt(0, 1.02, 0); renderer.setSize(1440, 1920, false); renderer.setClearColor(0, 0); renderer.render(s, cam); const full = out(720, 960);
  /* the head, looking nearly at the camera */
  root.rotation.y = turn > 0 ? .32 : -.32; root.updateMatrixWorld(true); const wmesh = []; root.traverse((o) => { if (o.userData.shot) wmesh.push(o); }); const head = model.getObjectByName('head').getWorldPosition(new THREE.Vector3());
  if (held) held.visible = false;
  const c2 = new THREE.PerspectiveCamera(20, 1, .1, 50); c2.position.set(head.x, head.y + .1, head.z + 1.28); c2.lookAt(head.x, head.y + .065, head.z); renderer.setSize(720, 720, false); renderer.render(s, c2); const face = out(220, 220);
  return { full, face };
};
window.shootWeapon = async (id) => {
  const w = WEAPONS[id], s = stage({ 3: '#8fd0ff', 4: '#c58bff', 5: '#ffd166' }[w.rare]), g = new THREE.Group(), m = weaponMesh(id); g.add(m); s.add(g); s.environmentIntensity = .8;
  const bb = new THREE.Box3().setFromObject(m), c = bb.getCenter(new THREE.Vector3()), z = bb.getSize(new THREE.Vector3()); m.position.sub(c); const spin = new THREE.Group(); s.add(spin); spin.add(g); g.rotation.set(-Math.PI / 2, 0, 0); g.rotation.z = 0; g.rotation.x = -Math.PI / 2; g.rotation.y = 0; const lay = new THREE.Matrix4(); g.rotation.set(-Math.PI / 2 + .12, .22, 0); spin.rotation.z = -.72; if (w.kind === 'bow') { g.rotation.set(0, Math.PI / 2 - .3, 0); spin.rotation.z = -.42; } if (w.kind === 'catalyst') { g.rotation.set(.62, -.5, 0); spin.rotation.z = 0; }
  const cam = new THREE.PerspectiveCamera(22, 1, .1, 50); cam.position.set(0, 0, Math.max(z.x, z.y, z.z) * 2.45 + .35); cam.lookAt(0, 0, 0); renderer.setSize(800, 800, false); renderer.setClearColor(0, 0); renderer.render(s, cam); return out(320, 320);
};
window.people = Object.keys(ROSTER).concat(['aiko', 'caspian', 'isolde', 'nyx', 'neve', 'ren', 'nadim', 'elin', 'juno', 'garron', 'willow', 'oriel', 'samir', 'hale', 'rook', 'brisa', 'tamsin', 'finch', 'pia']); window.weapons = Object.keys(WEAPONS); window.ready = 1;
/* Aiko in one outfit, for the shop */
window.shootWear = async (id, turn = .3, big = 1) => {
  const s = stage('#ff9fd6'), root = new THREE.Group(); s.add(root); const me = await aiko(id, root), model = me.model; root.rotation.y = turn; root.updateMatrixWorld(true);
  settle(me, { ...FEET, arms: [[-.24, .86, -.66], [.34, -.86, -.4], [.02, .27, -1], [.2, .02, -1]] });
  model.traverse((o) => { const d = o.morphTargetDictionary; if (d) { if (d.Smile != null) o.morphTargetInfluences[d.Smile] = .45; if (d.Blink != null) o.morphTargetInfluences[d.Blink] = 0; } });
  const cam = new THREE.PerspectiveCamera(20, 3 / 4, .1, 50); cam.position.set(0, 1, 5.9); cam.lookAt(0, .9, 0); if (id === 'mage') { cam.position.set(0, 1.12, 6.5); cam.lookAt(0, 1.02, 0); } renderer.setSize(1080, 1440, false); renderer.setClearColor(0, 0); renderer.render(s, cam); return out(330 * big, 440 * big);
};
