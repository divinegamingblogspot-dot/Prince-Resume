/* The animals of the island. Cats and sheep let Aiko come close; the shy ones have to be asked: she kneels, holds out a hand, and waits. */
import * as THREE from 'three';
import { pose2 } from './saga.js';

const pick = (a) => a[Math.floor(Math.random() * a.length)], ease = (v) => { v = Math.max(0, Math.min(1, v)); return v * v * (3 - 2 * v); };
/* kind: [what the button says, how far away she can ask, sound, what happens, what Aiko says] */
const ABOUT = {
  cat: ['Stroke the cat', 2.4, 'purr', ['The cat pretends not to have noticed you. Then it leans its whole weight on your hand.', 'A purr starts up, much too big for the size of the cat.'], ['Who is the real hero of this village? You are. Yes, you are.', 'I have to go. I really have to go. Five more minutes.']],
  deer: ['Hold out a hand to the deer', 8.5, 'chime', ['You kneel and wait. One step. Another. A cold nose touches your fingers.', 'She looks at you for a long time, and then she decides.'], ['Hello, beautiful. There is no hurry.', 'I will not tell anyone where you sleep.']],
  fox: ['Hold out a hand to the fox', 8.5, 'pop', ['The fox comes closer sideways, as if it were on its way somewhere else.', 'A quick sniff, a sneeze, and your sleeve now belongs to the fox.'], ['You are after my lunch, are you not?', 'I respect a fellow thief of dumplings.']],
  sheep: ['Hug the sheep', 2.8, 'pop', ['It is like putting your arms around a warm cloud that has opinions.', 'The sheep keeps chewing. This is the highest praise a sheep can give.'], ['How are you this soft? Is it a job? Is it hard work?', 'Baa. Sorry. That was rude, I do not speak it.']],
  hen: ['Feed the hen', 5, 'tick', ['The hen inspects the crumbs, then you, then the crumbs again.', 'Peck, peck, peck. She has the table manners of a queen.'], ['Excellent shape, madam. Very round.', 'You are the bravest one here, and you know it.']]
};
export function createPets(x) {
  const { beasts, hero, P, story, audio, save, say, keep } = x, known = save.pets || (save.pets = {}), kindOf = (b) => b.kind.replace(/\d/, '');
  let now = null, t = 0; const mid = new THREE.Vector3(), face = new THREE.Vector3(), side = new THREE.Vector3(), hold = new THREE.Vector3();
  const near = () => { let best = null, d = 1e9; for (const b of beasts) { const r = b.g.position.distanceTo(hero.position); if (r < ABOUT[kindOf(b)][1] && r < d) { d = r; best = b; } } return best; };
  const hint = () => { const b = !now && near(); return b ? ABOUT[kindOf(b)][0] : null; };
  function use() {
    const b = !now && !story.busy() && near(); if (!b) return false; const k = kindOf(b), [, , sound, does, says] = ABOUT[k], p = b.g.position, dx = p.x - hero.position.x, dz = p.z - hero.position.z, d = Math.hypot(dx, dz) || 1, reach = .46 + b.size * .92;
    t = 0; now = { b, k, sound, f: Math.atan2(dx, dz) }; P.vx = P.vz = 0; if (x.calm) x.calm(); x.framed(true); b.goal = [hero.position.x + dx / d * reach, hero.position.z + dz / d * reach]; side.set(dz / d, 0, -dx / d); if (x.blocked(hero.position.x + side.x * 2, hero.position.z + side.z * 2)) side.negate();
    story.play([['Narrator', pick(does)], ['Aiko', pick(says)]], { scene: true, done: end }); return true;
  }
  function end() {
    const s = now; if (!s) return; now = null; x.framed(false); s.b.goal = null; s.b.rest = 6; x.cam.userData.owned = false; const first = !known[s.k]; known[s.k] = (known[s.k] || 0) + 1; const kinds = Object.keys(ABOUT), left = kinds.filter((k) => !known[k]).length;
    if (first && !left) { x.dust(400); say('Every animal on the island trusts you. +✦400', 4); } else if (first) say('New animal friend. ' + (kinds.length - left) + ' of ' + kinds.length + '.', 3); keep();
  }
  function tick(dt) { if (!now) return; if (!story.cine()) return end(); t += dt; const s = now, close = Math.hypot(s.b.g.position.x - s.b.goal[0], s.b.g.position.z - s.b.goal[1]) < .35; if (close && !s.met) { s.met = t; audio.sfx(s.sound); const p = s.b.g.position; for (let i = 0; i < 3; i++) setTimeout(() => { if (!x.gone()) x.emote('♥', new THREE.Vector3(p.x, .5 + s.b.size * 1.1, p.z), '#ff8fb4', .5, 1.8); }, i * 420); } hero.rotation.y = P.face = s.f; }
  /* down on one knee, one hand out; once the animal is there the hand moves over its neck */
  function pose(rig) {
    if (!now || !rig) return; const s = now, k = ease(t / .7); rig.play('kneel', 1, k); s.b.head.getWorldPosition(hold); hero.updateMatrixWorld(true); const at = hero.position, fx = Math.sin(s.f), fz = Math.cos(s.f), met = s.met ? ease((t - s.met) / .6) : 0, w = Math.sin(t * 3.4) * .06;
    face.set(at.x + fx * .52, .78, at.z + fz * .52); hold.y += s.b.size * .16 + .06; hold.x += fx * w; hold.z += fz * w; face.lerp(hold, met * .92); pose2(hero, k, 'pet', 'hero', s.b.g.position, false, { hold: face, t, other: s.b.g });
  }
  function camera(cam) {
    if (!now) return false; const s = now, a = hero.position, b = s.b.g.position, u = ease(t / 6), close = s.met && t - s.met > 1.6, tall = cam.aspect < 1 ? 1.4 : 1; mid.set((a.x + b.x) / 2, 0, (a.z + b.z) / 2); const fx = Math.sin(s.f), fz = Math.cos(s.f);
    const d = a.distanceTo(b), size = s.b.size;
    if (d > 3 && !s.met) { /* over her shoulder, while the animal makes up its mind */ cam.position.set(a.x - fx * (1.9 - .3 * u) + side.x * .85, 1.45 - .2 * u, a.z - fz * (1.9 - .3 * u) + side.z * .85); cam.lookAt(a.x + fx * 2.2, .55, a.z + fz * 2.2); set(cam, 44); }
    else if (!close) { const r = (2.75 + size * .8 - .3 * u) * tall; cam.position.set(mid.x + side.x * r - fx * .4, .95, mid.z + side.z * r - fz * .4); cam.lookAt(mid.x, .6 + size * .1, mid.z); set(cam, 40); }
    else { const v = ease((t - s.met - 1.6) / 5), r = (2.45 + size * .7 - .25 * v) * tall; cam.position.set(mid.x + side.x * r + fx * .55, .72 + size * .25, mid.z + side.z * r + fz * .55); cam.lookAt(mid.x, .62 + size * .1, mid.z); set(cam, 36); }
    return true;
  }
  const set = (cam, deg) => { cam.userData.owned = true; if (cam.fov !== deg) { cam.fov = deg; cam.updateProjectionMatrix(); } };
  return { hint, use, tick, pose, camera, on: () => !!now, near };
}
