/* World quests: someone in each region has a short story of their own. Steps are talk, find, hunt and duel. */
import * as THREE from 'three';
import { makePerson, give3D, TALK } from './saga.js';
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
  sand: { title: 'Water for Sandhaven', giver: 'Nadim', body: 'nadim', look: P('#c98d6b', '#2a1a10', '#c58a3d', '#fff0c2', '#5a3d22'), reward: { dust: 600, books: 14, sigils: 6 }, steps: [
    ['talk', 'Speak with Nadim in the city', [['Nadim', 'The wells are dry. The pump stones were stolen.'], ['Aiko', 'Where did they go?']]],
    ['find', 'Collect the pump stones', [['Nadim', 'The thieves dropped them as they ran. Three of them.']], 3],
    ['hunt', 'Drive the raiders from the well', [['Nadim', 'They are coming back for the stones!']], 5],
    ['talk', 'Tell Nadim the well is safe', [['Nadim', 'Listen. Water. The whole city will sleep well tonight.']]]
  ] },
  frost: { title: 'The Missing Lanterns', giver: 'Elin', body: 'elin', look: P('#f3cdb5', '#e8d7a8', '#3a6ea5', '#f4faff', '#2a4466', { long: true, skirt: true }), reward: { dust: 600, books: 14, sigils: 6 }, steps: [
    ['talk', 'Speak with Elin in the snow', [['Elin', 'My brother lit the road home with lanterns. They have gone out.'], ['Aiko', 'We will light them again.']]],
    ['find', 'Find the frozen lanterns', [['Elin', 'Look along the street.']], 4],
    ['hunt', 'Break up the frost pack', [['Elin', 'Something followed the light. Be careful!']], 6],
    ['talk', 'Return to Elin', [['Elin', 'He is home. He saw the lights from the ridge. Thank you.']]]
  ] },
  neon: { title: 'Signal in the Static', giver: 'Juno', body: 'juno', look: P('#e8bb9a', '#46e0ff', '#1d1f3a', '#ff3d9a', '#10131f', { pony: true }), reward: { dust: 700, books: 16, sigils: 8 }, steps: [
    ['talk', 'Speak with Juno under the towers', [['Juno', 'Something is eating the signal. Half the harbour cannot call home.'], ['Aiko', 'Show me.']]],
    ['find', 'Restore the relay nodes', [['Juno', 'Touch each node to restart it.']], 3],
    ['hunt', 'Purge the static swarm', [['Juno', 'They noticed. Here they come!']], 7],
    ['talk', 'Check in with Juno', [['Juno', 'Full bars. You are a legend, you know that?']]]
  ] },
  ember: { title: 'The Smith of the Caldera', giver: 'Garron', body: 'garron', look: P('#a9745a', '#d8d8d8', '#3a2620', '#ff8a1f', '#20120e', { wide: 1.3, size: 1.1 }), reward: { dust: 900, books: 20, sigils: 12 }, steps: [
    ['talk', 'Speak with Garron at the forge', [['Garron', 'My forge is cold, and only ember ore wakes it.']]],
    ['find', 'Mine the ember ore', [['Garron', 'Mind the lava.']], 4],
    ['hunt', 'Defend the forge', [['Garron', 'The heat draws them. Hold the line!']], 8],
    ['talk', 'Return to Garron', [['Garron', 'Hear that hammer? Forty years, and it still sings. Take this.']]]
  ] },
  grove: { title: 'The Forest That Forgot Its Song', giver: 'Willow', body: 'willow', look: P('#e8bb9a', '#7fbf6a', '#4c7a3a', '#fff0c2', '#3b2f22'), reward: { dust: 1000, books: 22, sigils: 12 }, steps: [
    ['talk', 'Speak with Willow under the great trees', [['Willow', 'The trees used to hum at dusk. Now they only creak.'], ['Aiko', 'What changed?'], ['Willow', 'Something took root in the heart of the grove.']]],
    ['find', 'Gather the three song seeds', [['Willow', 'They fell where the humming stopped.']], 3],
    ['hunt', 'Cut back the creeping swarm', [['Willow', 'The roots feel the seeds. Keep them off!']], 8],
    ['find', 'Plant the seeds along the old path', [['Willow', 'One seed for morning, one for dusk, one for the dark.']], 3],
    ['duel', 'Face the Bramble Knight', [['Bramble Knight', 'Silence is safe. I keep it safe.'], ['Aiko', 'Safe is not the same as alive.']]],
    ['talk', 'Return to Willow', [['Willow', 'Listen. They are humming. I had forgotten how low it goes.']]]
  ] },
  skyreach: { title: 'The Last Keeper of Skyreach', giver: 'Oriel', body: 'oriel', look: P('#f3cdb5', '#f4f0ff', '#2c4a86', '#ffd166', '#1c2440'), reward: { dust: 1400, books: 30, sigils: 18 }, steps: [
    ['talk', 'Speak with Oriel at the broken gate', [['Oriel', 'I have kept these stones for a long time. You are the first to climb up and not ask for gold.'], ['Aiko', 'What do you need?']]],
    ['find', 'Recover the star tablets', [['Oriel', 'The storm scattered our history. Bring me what you can read.']], 4],
    ['hunt', 'Break the storm wardens', [['Oriel', 'They no longer know a friend from a thief.']], 9],
    ['duel', 'Defeat the Hollow Champion', [['Hollow Champion', 'No one passes the archive.'], ['Oriel', 'You guarded it well. Rest now.']]],
    ['talk', 'Hear the history with Oriel', [['Oriel', 'The lighthouse you woke was built from here. The island remembers you now.']]]
  ] }
};
QUESTS.moon = { title: 'The Clock That Counts Tides', giver: 'Odile', body: 'odile', look: P('#d9a882', '#5f4a9c', '#8c6ad0', '#ffe9a8', '#2a2148', { pony: true }), reward: { dust: 1200, books: 26, sigils: 16 }, steps: [
    ['talk', 'Speak with Odile on the white road', [['Odile', 'I build clocks that tell you when the sea will be home. Every one of them stopped at the same minute.'], ['Aiko', 'Which minute?'], ['Odile', 'The one where nobody knew what to say. It happens at every party. This one has lasted a month.']]],
    ['find', 'Find the four clock springs', [['Odile', 'They jumped out when it stopped. Springs are like that. No patience.']], 4],
    ['hunt', 'Drive the shades from the road', [['Odile', 'They like a silence. Make some noise!']], 9],
    ['duel', 'Face the Quiet One', [['The Quiet One', '...'], ['Aiko', 'Not much of a talker.'], ['Odile', 'That is exactly what is wrong with him!']]],
    ['talk', 'Wind the clock with Odile', [['Odile', 'Listen. Tick. And there, a very long way down: tock. Eleven hours until the tide.'], ['Aiko', 'It is beautiful.'], ['Odile', 'It is on time. That is better.']]]
  ] };
/* side quests: a second person in each region */
export const SIDES = {
  sand: { title: 'The Spice Cart', giver: 'Samir', body: 'samir', reward: { dust: 350, books: 8, sigils: 3 }, steps: [
    ['talk', 'Help Samir in the market', [['Samir', 'My cart tipped and the wind took my spice jars. All of them.'], ['Aiko', 'How many is all?']]],
    ['find', 'Find the spice jars', [['Samir', 'Four. Please do not sneeze on them.']], 4],
    ['talk', 'Return to Samir', [['Samir', 'All four! Dinner is saved, and you are invited.']]]
  ] },
  frost: { title: 'Soup for the Watch', giver: 'Hale', body: 'hale', reward: { dust: 350, books: 8, sigils: 3 }, steps: [
    ['talk', 'Speak with Hale by the watch fire', [['Hale', 'The watch has not eaten since noon. The herbs grow under the snow.']]],
    ['find', 'Dig up the winter herbs', [['Hale', 'Green tips, three of them.']], 3],
    ['hunt', 'Keep the wolves of frost from the fire', [['Hale', 'They can smell the pot!']], 4],
    ['talk', 'Share the soup with Hale', [['Hale', 'Sit a moment. Hot soup and good company. That is the whole secret.']]]
  ] },
  neon: { title: 'Lost Drone', giver: 'Rook', body: 'rook', reward: { dust: 400, books: 9, sigils: 4 }, steps: [
    ['talk', 'Talk to Rook on the harbour', [['Rook', 'My courier drone went down in pieces. It was carrying a birthday message.']]],
    ['find', 'Collect the drone parts', [['Rook', 'Three parts. The memory chip glows.']], 3],
    ['talk', 'Give the parts to Rook', [['Rook', 'It plays! Someone is going to cry happy tonight.']]]
  ] },
  cove: { title: 'The Cook Who Would Not Sail', giver: 'Brisa', body: 'brisa', reward: { dust: 400, books: 9, sigils: 4 }, steps: [
    ['talk', 'Speak with Brisa at the camp', [['Brisa', 'No limes, no voyage. Ask any cook with sense.']]],
    ['find', 'Pick up the washed-up lime crates', [['Brisa', 'They are along the beach.']], 4],
    ['hunt', 'Chase the crab raiders', [['Brisa', 'Those are MY limes!']], 6],
    ['talk', 'Report to Brisa', [['Brisa', 'Now we can sail. Tell the captain I said please.']]]
  ] },
  ember: { title: 'Cooling Stones', giver: 'Pia', body: 'pia', reward: { dust: 500, books: 10, sigils: 6 }, steps: [
    ['talk', 'Speak with Pia, the forge apprentice', [['Pia', 'Master says the quench stones are missing. He says it very loudly.']]],
    ['find', 'Find the quench stones', [['Pia', 'Blue ones. You cannot miss them. I did, but you cannot.']], 3],
    ['talk', 'Return to Pia', [['Pia', 'You saved my apprenticeship.']]]
  ] },
  grove: { title: 'A Letter for the Hermit', giver: 'Tamsin', body: 'tamsin', reward: { dust: 500, books: 10, sigils: 6 }, steps: [
    ['talk', 'Speak with Tamsin', [['Tamsin', 'Fifty letters to my sister, and the wind has all of them.']]],
    ['find', 'Catch the scattered letters', [['Tamsin', 'Five will do. The good ones.']], 5],
    ['talk', 'Return the letters to Tamsin', [['Tamsin', 'I will walk them to her myself this time.']]]
  ] },
  skyreach: { title: 'The Kite Maker', giver: 'Finch', body: 'finch', reward: { dust: 600, books: 12, sigils: 8 }, steps: [
    ['talk', 'Meet Finch on the high steps', [['Finch', 'Best wind in the world, and my kite ribs are all over it.']]],
    ['find', 'Gather the kite ribs', [['Finch', 'Four light ones.']], 4],
    ['hunt', 'Scatter the sky pests', [['Finch', 'They chew the string!']], 7],
    ['talk', 'Fly the kite with Finch', [['Finch', 'Look at it go. Hold the line with me a while.']]]
  ] }
};
QUESTS.reef = { title: 'The Unsigned Letter', giver: 'Coralie', body: 'nila', look: P('#c98d6b', '#ff8fab', '#2f8f8a', '#ffe9b0', '#24404c', { long: true }), reward: { dust: 1300, books: 28, sigils: 18 }, steps: [
    ['talk', 'Speak with Coralie by the shelves', [['Coralie', 'I sort the letters by who wrote them. This one has no name, and it has been on my desk for nine years.'], ['Aiko', 'What does it say?'], ['Coralie', '"Yes." Only that. It is a very good "Yes". Somebody ought to have it.']]],
    ['find', 'Find the three torn stamps', [['Coralie', 'The stamps came off in the current. If we have the stamps, we have the harbour.']], 3],
    ['hunt', 'Keep the ink off the letter', [['Coralie', 'They can smell a good answer. Do not let them near it!']], 8],
    ['duel', 'Stop the Eraser', [['The Eraser', 'It is kinder if nobody knows.'], ['Aiko', 'Kinder to whom?']]],
    ['talk', 'Bring the stamps to Coralie', [['Coralie', 'Sandhaven. A stall by the well... The question must have been "Will you wait for me?"'], ['Aiko', 'Nine years. Do you think they are still waiting?'], ['Coralie', 'I looked it up. They have two children and a lemon tree. But it is nice to have it in writing.']]]
  ] };
SIDES.moon = { title: 'Sandwiches for the Ferry', giver: 'Barnaby', body: 'barnaby', reward: { dust: 550, books: 11, sigils: 7 }, steps: [
    ['talk', 'Speak with Barnaby the ferryman', [['Barnaby', 'No tide, no ferry. No ferry, no lunch: it is all in the hampers, and the hampers floated off.'], ['Aiko', 'How many hampers?'], ['Barnaby', 'Five. I am a big man, and it is a long crossing.']]],
    ['find', 'Fetch the hampers', [['Barnaby', 'Check the one with the blue ribbon first. That is the cheese.']], 5],
    ['talk', 'Return to Barnaby', [['Barnaby', 'All five! Sit. Eat. Nobody should save an island on an empty stomach.']]]
  ] };
export function createQuests(x) {
  const { scene, hero, foes, foe, save, story, say, keep, party, realm, burst } = x;
  const st = save.world || (save.world = {});
  let zone = null, list = [];                                    // the quest givers of the region you are in
  const gem = new THREE.OctahedronGeometry(.35), gemMat = new THREE.MeshStandardMaterial({ color: '#ffe08a', emissive: '#ffc43d', emissiveIntensity: 2 });
  const state = (key) => st[key] || (st[key] = { step: 0 });
  const where = () => ZONES[zone];
  function clear() {
    for (const e of list) { scene.remove(e.npc.g); for (const m of e.items) scene.remove(m); for (const f of e.hunted) { const i = foes.indexOf(f); if (i >= 0) foes.splice(i, 1); scene.remove(f.g); } }
    list = [];
  }
  function arrive(id) {
    clear(); zone = QUESTS[id] ? id : null; if (!zone) return; const z = where();
    for (const [key, q, dx, dz] of [[id, QUESTS[id], -4.5, 22], [id + '+', SIDES[id], 4.5, 14]]) {
      if (!q) continue;
      const npc = makePerson(q.look || P('#d9a882', '#3a2620', '#6b5a8a', '#ffd166', '#2b2440')); npc.g.position.set(z.x + dx, 0, z.z + dz); scene.add(npc.g); if (q.body) give3D(npc, q.body, x.load3d);
      npc.name = q.giver; npc.home = [z.x + dx, z.z + dz, 0]; list.push({ key, id: q.body, q, npc, items: [], hunted: [], begun: false });
    }
  }
  /* set out whatever the current step needs */
  function begin(e) {
    const s = state(e.key), step = e.q.steps[s.step]; if (!step || e.begun) return; e.begun = true;
    const [kind, , , n] = step, z = where(), side = e.key.endsWith('+') ? -1 : 1;
    if (kind === 'find') for (let i = 0; i < n; i++) { const m = new THREE.Mesh(gem, gemMat); m.position.set(z.x + side * (i % 2 ? 1 : -1) * (3 + (i * 2.3) % 4), 1, z.z + 14 - i * 9 - (side < 0 ? 4 : 0)); scene.add(m); e.items.push(m); }
    if (kind === 'hunt') for (let i = 0; i < n; i++) { const f = foe(['slime', 'wisp', 'brute', 'rival'][i % 4], z.x + Math.sin(i * 1.7) * 6, z.z + 4 + Math.cos(i * 1.7) * 6, 1.3); f.zone = zone; e.hunted.push(f); }
    if (kind === 'duel') { const f = foe('rival', z.x, z.z - 6, 6); f.zone = zone; f.g.scale.setScalar(1.6); f.r = 1.4; e.hunted.push(f); }
  }
  function next(e) {
    const s = state(e.key); s.step++; e.begun = false; keep();
    if (s.step >= e.q.steps.length) {
      const r = e.q.reward, d = party.data; d.dust += r.dust; d.books += r.books; d.sigils += r.sigils; if (r.join) party.gift(r.join);
      story.banner(e.key.endsWith('+') ? 'Side quest complete' : 'World quest complete', e.q.title + ' · +' + r.dust + ' Stardust'); return;
    }
    const step = e.q.steps[s.step]; if (step[0] !== 'talk') { story.play(step[2]); begin(e); }
  }
  const by = (id) => list.find((e) => e.id === id), stepOf = (e) => e && e.q.steps[state(e.key).step];
  function talk(id) {
    const e = by(id); if (!e || story.busy()) return false;
    const step = e.q.steps[state(e.key).step];
    if (!step) { story.play([[e.q.giver, 'Good to see you again. The road is kinder since you came.']]); return true; }
    if (step[0] === 'talk') { story.play(step[2], { scene: true, done: () => next(e) }); return true; }
    say(step[1], 2.5); begin(e); return true;
  }
  function kill(f) { for (const e of list) { const i = e.hunted.indexOf(f); if (i < 0) continue; e.hunted.splice(i, 1); if (!e.hunted.length) next(e); return; } }
  function tick(dt, t) {
    if (!zone) return;
    for (const e of list) {
      if (!e.begun && state(e.key).step > 0 && !story.busy()) begin(e);
      for (let i = e.items.length - 1; i >= 0; i--) { const m = e.items[i]; m.rotation.y = t * 2; m.position.y = 1 + Math.sin(t * 3 + i) * .15; if (Math.hypot(m.position.x - hero.position.x, m.position.z - hero.position.z) < 1.6) { burst(m.position.x, 1, m.position.z, '#ffe08a', 14); scene.remove(m); e.items.splice(i, 1); say(e.items.length ? e.items.length + ' left' : 'Got them all', 2); if (!e.items.length) next(e); } }
    }
  }
  const title = () => { if (!zone) return ''; const e = list.find((e) => e.begun && e.q.steps[state(e.key).step]) || list.find((e) => e.q.steps[state(e.key).step]); if (!e) return ''; const step = e.q.steps[state(e.key).step]; return step[1] + (e.hunted.length > 1 ? ' (' + e.hunted.length + ')' : ''); };
  const hint = () => { const e = zone && list.find((e) => e.npc.g.position.distanceTo(hero.position) <= TALK); return e ? 'Talk to ' + e.q.giver : null; };
  const nearest = () => { const e = zone && list.find((e) => e.npc.g.position.distanceTo(hero.position) <= TALK); return e ? e.id : null; };
  const mark = () => { const e = list.find((e) => e.begun && e.q.steps[state(e.key).step]) || list.find((e) => e.q.steps[state(e.key).step]); if (!e) return null; return (e.items[0] && e.items[0].position) || (e.hunted[0] && e.hunted[0].g.position) || e.npc.g.position; };
  /* runs every frame, also during talks and scenes, so nobody freezes */
  function animate(dt) {
    for (const e of list) { const n = e.npc, near = n.g.position.distanceTo(hero.position) < 7; if (n.pose === 'idle' && near) { const a = Math.atan2(hero.position.x - n.g.position.x, hero.position.z - n.g.position.z); n.g.rotation.y += Math.atan2(Math.sin(a - n.g.rotation.y), Math.cos(a - n.g.rotation.y)) * Math.min(1, dt * 5); }
      if (n.m) n.m.step(dt, n.pose === 'idle' && story.busy() && near ? 'Talk' : 'Idle'); }
  }
  const givers = () => list.map((e) => ({ id: e.id, name: e.q.giver, p: e.npc.g.position }));
  return { arrive, clear, tick, animate, talk, figure: (id) => (by(id) || {}).npc || null, ready: (id) => (stepOf(by(id)) || [])[0] === 'talk', wants: (id) => (stepOf(by(id)) ? by(id).q.title : null), kill, title, hint, mark, givers, nearest };
}
