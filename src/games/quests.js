/* World quests: someone in each region has a short story of their own. Steps are talk, find, hunt and duel. */
import * as THREE from 'three';
import { makePerson, give3D } from './saga.js';
import { ZONES } from './realm.js';

const P = (skin, hair, top, trim, legs, more) => Object.assign({ skin, hair, top, trim, legs, boots: '#2b2440' }, more);
/* step: [kind, objective, lines shown when it starts, count] */
export const QUESTS = {
  cove: { title: 'The Captain and the Sunken Star', giver: 'Marisol', body: 'marisol', look: P('#d59a74', '#7a2b1c', '#8c2f2f', '#ffd166', '#241a14', { long: true }), reward: { dust: 1600, books: 30, sigils: 15, join: 'marisol' }, steps: [
    ['talk', 'Speak with Marisol at the pier', [['Marisol', 'So you are the girl who woke the lighthouse. I have a ship, a torn map and no crew.'], ['Aiko', 'What is at the end of the map?'], ['Marisol', 'The Sunken Star. It fell into these waters the night my old crew scattered.'], ['Aiko', 'Then let us find your pieces.']]],
    ['find', 'Recover the torn map pieces', [['Marisol', 'Three pieces, washed up around the cove. Bring them to me.']], 3],
    ['hunt', 'Clear the wreckers off the beach', [['Marisol', 'Wreckers. They saw the pieces shine. Keep them off my deck!'], ['Aiko', 'Stay behind me, captain.'], ['Marisol', 'Nobody has said that to me in years. I like it.']], 6],
    ['find', 'Dive for the three star shards', [['Marisol', 'The map is whole. The shards are in the shallows.'], ['Marisol', 'When this is over, will you stay for one night by the fire? Just to talk.'], ['Aiko', 'Ask me again when we have the star.']], 3],
    ['duel', 'Defeat Blacktide, the mutineer', [['Blacktide', 'That star was promised to me, Marisol!'], ['Marisol', 'You were promised a share. You took the whole crew.'], ['Aiko', 'Then he answers to both of us.']], 1],
    ['talk', 'Return the star to Marisol', [['Marisol', 'You gave it back. You could have kept it.'], ['Aiko', 'It was never mine.'], ['Marisol', 'Then take what is: a place on my ship, and me along with it.']]]
  ] },
  sand: { title: 'Water for Sandhaven', giver: 'Nadim', look: P('#c98d6b', '#2a1a10', '#c58a3d', '#fff0c2', '#5a3d22'), reward: { dust: 600, books: 14, sigils: 6 }, steps: [
    ['talk', 'Speak with Nadim in the city', [['Nadim', 'The wells are dry. The pump stones were stolen.'], ['Aiko', 'Where did they go?']]],
    ['find', 'Collect the pump stones', [['Nadim', 'The thieves dropped them as they ran. Three of them.']], 3],
    ['hunt', 'Drive the raiders from the well', [['Nadim', 'They are coming back for the stones!']], 5],
    ['talk', 'Tell Nadim the well is safe', [['Nadim', 'Listen. Water. The whole city will sleep well tonight.']]]
  ] },
  frost: { title: 'The Missing Lanterns', giver: 'Elin', look: P('#f3cdb5', '#e8d7a8', '#3a6ea5', '#f4faff', '#2a4466', { long: true, skirt: true }), reward: { dust: 600, books: 14, sigils: 6 }, steps: [
    ['talk', 'Speak with Elin in the snow', [['Elin', 'My brother lit the road home with lanterns. They have gone out.'], ['Aiko', 'We will light them again.']]],
    ['find', 'Find the frozen lanterns', [['Elin', 'Look along the street.']], 4],
    ['hunt', 'Break up the frost pack', [['Elin', 'Something followed the light. Be careful!']], 6],
    ['talk', 'Return to Elin', [['Elin', 'He is home. He saw the lights from the ridge. Thank you.']]]
  ] },
  neon: { title: 'Signal in the Static', giver: 'Juno', look: P('#e8bb9a', '#46e0ff', '#1d1f3a', '#ff3d9a', '#10131f', { pony: true }), reward: { dust: 700, books: 16, sigils: 8 }, steps: [
    ['talk', 'Speak with Juno under the towers', [['Juno', 'Something is eating the signal. Half the harbour cannot call home.'], ['Aiko', 'Show me.']]],
    ['find', 'Restore the relay nodes', [['Juno', 'Touch each node to restart it.']], 3],
    ['hunt', 'Purge the static swarm', [['Juno', 'They noticed. Here they come!']], 7],
    ['talk', 'Check in with Juno', [['Juno', 'Full bars. You are a legend, you know that?']]]
  ] },
  ember: { title: 'The Smith of the Caldera', giver: 'Garron', look: P('#a9745a', '#d8d8d8', '#3a2620', '#ff8a1f', '#20120e', { wide: 1.3, size: 1.1 }), reward: { dust: 900, books: 20, sigils: 12 }, steps: [
    ['talk', 'Speak with Garron at the forge', [['Garron', 'My forge is cold, and only ember ore wakes it.']]],
    ['find', 'Mine the ember ore', [['Garron', 'Mind the lava.']], 4],
    ['hunt', 'Defend the forge', [['Garron', 'The heat draws them. Hold the line!']], 8],
    ['talk', 'Return to Garron', [['Garron', 'Hear that hammer? Forty years, and it still sings. Take this.']]]
  ] }
};
export function createQuests(x) {
  const { scene, hero, foes, foe, save, story, say, keep, party, realm, burst } = x;
  const st = save.world || (save.world = {});
  let zone = null, npc = null, items = [], hunted = [], begun = false;
  const gem = new THREE.OctahedronGeometry(.35), gemMat = new THREE.MeshStandardMaterial({ color: '#ffe08a', emissive: '#ffc43d', emissiveIntensity: 2 });
  const state = (id) => st[id] || (st[id] = { step: 0 });
  function clear() { if (npc) scene.remove(npc.g); npc = null; for (const m of items) scene.remove(m); items = []; for (const f of hunted) { const i = foes.indexOf(f); if (i >= 0) foes.splice(i, 1); scene.remove(f.g); } hunted = []; begun = false; }
  const where = () => ZONES[zone];
  function arrive(id) {
    clear(); zone = QUESTS[id] ? id : null; if (!zone) return;
    const q = QUESTS[zone], z = where(); npc = makePerson(q.look); npc.g.position.set(z.x - 4.5, 0, z.z + 22); npc.g.rotation.y = 0; scene.add(npc.g); if (q.body) give3D(npc, q.body, x.load3d);
  }
  /* set out whatever the current step needs */
  function begin() {
    const q = QUESTS[zone], s = state(zone), step = q.steps[s.step]; if (!step || begun) return; begun = true;
    const [kind, , , n] = step, z = where();
    if (kind === 'find') for (let i = 0; i < n; i++) { const m = new THREE.Mesh(gem, gemMat); m.position.set(z.x + (i % 2 ? 1 : -1) * (3 + (i * 2.3) % 4), 1, z.z + 14 - i * 9); scene.add(m); items.push(m); }
    if (kind === 'hunt') for (let i = 0; i < n; i++) { const f = foe(['slime', 'wisp', 'brute', 'rival'][i % 4], z.x + Math.sin(i * 1.7) * 6, z.z + 4 + Math.cos(i * 1.7) * 6, 1.3); f.zone = zone; hunted.push(f); }
    if (kind === 'duel') { const f = foe('rival', z.x, z.z - 6, 6); f.zone = zone; f.g.scale.setScalar(1.6); f.r = 1.4; hunted.push(f); }
  }
  function next() {
    const q = QUESTS[zone], s = state(zone); s.step++; begun = false; keep();
    if (s.step >= q.steps.length) {
      const r = q.reward, d = party.data; d.dust += r.dust; d.books += r.books; d.sigils += r.sigils; if (r.join) party.gift(r.join);
      story.banner('World quest complete', q.title + ' · +' + r.dust + ' Stardust'); return;
    }
    const step = q.steps[s.step]; if (step[0] !== 'talk') { story.play(step[2]); begin(); }
  }
  function interact() {
    if (!zone || story.busy()) return false;
    const q = QUESTS[zone], s = state(zone); if (npc.g.position.distanceTo(hero.position) > 3) return false;
    const step = q.steps[s.step];
    if (!step) { story.play([[q.giver, 'Good to see you again. The road is kinder since you came.']]); return true; }
    if (step[0] === 'talk') { story.play(step[2], { done: next }); return true; }
    say(step[1], 2.5); begin(); return true;
  }
  function kill(f) { const i = hunted.indexOf(f); if (i < 0) return; hunted.splice(i, 1); if (!hunted.length) next(); }
  function tick(dt, t) {
    if (!zone) return;
    if (npc) { if (npc.m) npc.m.step(dt, 'Idle'); npc.g.rotation.y = Math.atan2(hero.position.x - npc.g.position.x, hero.position.z - npc.g.position.z); }
    if (!begun && state(zone).step > 0 && !story.busy()) begin();
    for (let i = items.length - 1; i >= 0; i--) { const m = items[i]; m.rotation.y = t * 2; m.position.y = 1 + Math.sin(t * 3 + i) * .15; if (Math.hypot(m.position.x - hero.position.x, m.position.z - hero.position.z) < 1.6) { burst(m.position.x, 1, m.position.z, '#ffe08a', 14); scene.remove(m); items.splice(i, 1); say(items.length ? items.length + ' left' : 'Got them all', 2); if (!items.length) next(); } }
  }
  const title = () => { if (!zone) return ''; const q = QUESTS[zone], step = q.steps[state(zone).step]; return step ? step[1] + (hunted.length > 1 ? ' (' + hunted.length + ')' : '') : ''; };
  return { arrive, clear, tick, interact, kill, title };
}
