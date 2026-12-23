/* Act two, "The Hollow Tide": what the lighthouse was built to keep down. New people, duels, a stand at the gate, a night by the
   fire, the Spiral Abyss and the Hollow King. Each step has a title, a goal, a place to go and what happens there. */
import { AGE } from './conf.js';

const GRAY = { ruins: [-34, 20], beach: [45, 26], gate: [0, -45], grove: [46, -8], fire: [27, 34], shore: [-46, 4], field: [0, -52] };
const at = ([x, z]) => ({ x, z });

export function actTwo(c) {
  const { save, story, place, hide, npc, near, dist, foes, hug, scene, advance, x, over } = c;
  const F = () => x.fights();
  const talk = (lines, done) => story.play(lines, { scene: true, done: done || (() => {}) });
  const wave = (n, kinds, [px, pz], r, boost, tag) => { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + Math.random() * .5; x.foe(kinds[i % kinds.length], px + Math.sin(a) * r, pz + Math.cos(a) * r, boost * Math.sqrt(x.tough())).tag = tag; } };
  const left = (tag) => foes.filter((f) => f.tag === tag).length;
  let on = false, wave_ = 0, gap = 0, foeOf = null;
  const fresh = () => { on = false; wave_ = 0; gap = 0; foeOf = null; };
  /* the loser of a story duel kneels where they fell, and the talking starts there */
  const beaten = (id, then) => (f) => { const p = f.g.position; x.drop(f); const n = place(id, p.x, p.z, f.g.rotation.y); n.move = 'kneel'; then(n); };
  const stand = (id) => { if (npc[id]) npc[id].move = null; };

  const steps = [
    { title: 'A Letter From Below', who: 'mira', goal: () => 'Ask Elder Mira about the late message', mark: () => c.at('mira'),
      use: () => { if (!near('mira')) return false; talk([['Elder Mira', 'The messages are all coming home. Even the ones that are far too late.'], ['Elder Mira', 'This one is dated a hundred years ago. It was sent from under our lighthouse.'], ['Aiko', '"The lamp is not a light. It is a lid." Signed, Ren, First Keeper.'], ['Elder Mira', 'I have read those old names in one place only: Caspian\'s notes. He is digging at the western ruins.'], ['Aiko', 'Then I had better reach him before whatever is under the lid does.']], () => advance()); return true; } },

    { title: 'The Archivist', goal: () => (on ? 'Protect Caspian ' + (8 - left('hollow1')) + '/8' : 'Find Caspian at the western ruins'), mark: () => (on ? null : at(GRAY.ruins)),
      update: () => { if (!npc.caspian || !npc.caspian.g.visible) place('caspian', ...GRAY.ruins, 1.9);
        if (on || dist(at(GRAY.ruins)) > 6) return; on = true;
        talk([['Caspian', 'Please do not step on that. Or that. You are standing on a hundred years of history.'], ['Aiko', 'Caspian? Mira sent me. What was the lighthouse built to hold?'], ['Caspian', 'Not what. Who. A keeper called Ren went down to close the way himself, and nobody wrote why.'], ['Caspian', 'Ah. We have company. They have no faces. I dislike that very much.']], () => { place('kael', GRAY.ruins[0] + 4, GRAY.ruins[1] - 3, 0); F().join('kael', npc.kael); wave(8, ['hollow', 'hollow', 'wisp'], GRAY.ruins, 9, 1.1, 'hollow1'); story.shout('Kael', 'I followed the footprints. Glad I did!'); }); },
      kill: (f) => { if (f.tag !== 'hollow1' || left('hollow1')) return; F().dismiss();
        talk([['Caspian', 'I hit one with a dictionary. I want that recorded.'], ['Kael', 'They were not after us. They were after his notes.'], ['Caspian', 'Because of this page. "The Spiral turns under the lamp, and the King turns under the Spiral."']], () => story.choose('Caspian is shaking, though he is trying to hide it.', ['You were brave', 'We need those notes copied'], (i) => { save.love += 1; x.fond('caspian', i ? 4 : 10);
          talk(i ? [['Caspian', 'Already done. Three times. I am thorough when I am terrified.']] : [['Caspian', 'I was loud, which is similar. Thank you.']], () => advance(() => story.play([['Caspian', 'The harbour watch has closed the beach road. Commander Isolde does not like surprises. You are one.']]))); })); } },

    { title: 'Steel and Salt', goal: () => (foeOf ? 'Win the duel with Isolde' : 'Meet Commander Isolde on the beach'), mark: () => (foeOf ? null : at(GRAY.beach)),
      update: () => { if (on) return; place('isolde', ...GRAY.beach, -2.2); if (dist(at(GRAY.beach)) > 6) return; on = true;
        talk([['Isolde', 'Road is closed. Faceless men walked out of the sea last night, straight past my watch.'], ['Aiko', 'They are going for the lighthouse. Let me through and I can stop them.'], ['Isolde', 'Everyone who dies at sea says something like that first.']], () => story.choose('Isolde rests a hand on her sword.', ['Then test me', 'I do not want to fight you'], (i) => {
          talk(i ? [['Isolde', 'Good. I would not trust you if you did. Draw anyway.']] : [['Isolde', 'Now that is the first sensible thing I have heard all week.']], () => { hide('isolde');
            foeOf = F().duelist('isolde', GRAY.beach[0], GRAY.beach[1], 5.5 * x.tough(), { tag: 'isolde', person: npc.isolde, on: [[.6, () => story.shout('Isolde', 'You read my feet. Who taught you?')], [.25, () => talk([['Isolde', 'Enough warming up. Show me what you do when you are tired.'], ['Aiko', 'I have been tired since the slimes.']])]] });
            foeOf.lines = ['Guard up!', 'Again. Faster.', 'The sea does not wait!', 'Better.']; foeOf.leave = beaten('isolde', () => {}); }); })); },
      kill: (f) => { if (f.tag !== 'isolde') return; talk([['Isolde', 'Hah. My knee has not touched this beach in eleven years.'], ['Aiko', 'Are you hurt?'], ['Isolde', 'Only where I keep my pride.']], () => { stand('isolde'); talk([['Isolde', 'The watch is yours if you call for it, and so am I. They will come for the north gate next. That is what I would do.']], () => { x.fond('isolde', 12); advance(); }); }); } },

    { title: 'Lanterns Against the Dark', goal: () => (on ? 'Hold the north gate: wave ' + Math.max(1, wave_) + '/3 · ' + left('gate') + ' left' : 'Join the others outside the north gate'), mark: () => (on ? null : at(GRAY.gate)),
      update: (dt) => {
        if (!on) { place('isolde', -4, -40, Math.PI); place('kael', 4, -40, Math.PI); place('rin', 0, -39, Math.PI); if (dist(at(GRAY.gate)) > 8) return; on = true; gap = 1;
          return talk([['Rin', 'I count twenty. No, thirty. Aiko, there are a lot of them.'], ['Isolde', 'Nobody passes the gate. Watch your neighbour, not your fear.'], ['Kael', 'There are children asleep behind us. That makes it simple.'], ['Aiko', 'Light every lantern you have. Let them see exactly who they picked.']], () => { for (const id of ['isolde', 'kael', 'rin']) F().join(id, npc[id]); }); }
        if (left('gate')) return; gap -= dt; if (gap > 0) return; gap = 2.4;
        if (wave_ >= 3) { if (wave_ === 3) { wave_ = 4; F().dismiss(); talk([['Kael', 'They are running. They are actually running.'], ['Rin', 'Sit down, all of you, and let me look at those cuts.'], ['Isolde', 'One of them did not run. Black mask, two swords. Watched the whole thing from the blossom grove, like a judge.']], () => { hide('isolde'); advance(); }); } return; }
        wave_++; story.banner('Wave ' + wave_, ['The Faceless', 'The Second Tide', 'The Captain of the Hollow'][wave_ - 1]);
        if (wave_ < 3) wave(5 + wave_ * 2, wave_ === 1 ? ['hollow', 'slime'] : ['hollow', 'hollow', 'brute'], [0, -56], 6, 1.1 + wave_ * .15, 'gate'); else { wave(4, ['hollow'], [0, -56], 6, 1.3, 'gate'); F().boss(x.foe('boss', 0, -60, .8 * x.tough()), 'titan', 'Hollow Captain').tag = 'gate'; }
      } },

    { title: 'The Masked Blade', goal: () => (foeOf ? 'Survive the masked fighter' : 'Follow the watcher to the blossom grove'), mark: () => (foeOf ? null : at(GRAY.grove)),
      update: () => { if (on) return; place('nyx', ...GRAY.grove, -1.4); if (dist(at(GRAY.grove)) > 6) return; on = true;
        talk([['Nyx', 'You hold your sword like someone who has a home to go back to.'], ['Aiko', 'And you hold two like someone who does not.'], ['Nyx', 'Careful. That one nearly landed.'], ['Nyx', 'Go home, lamp girl. What is under there wants company, and I am trying to keep it bored.']], () => { hide('nyx');
          foeOf = F().duelist('nyx', GRAY.grove[0], GRAY.grove[1], 7 * x.tough(), { tag: 'nyx', person: npc.nyx, name: 'The Masked Blade', on: [[.7, () => story.shout('Nyx', 'Oh, you are good. That is a pity.')]] }); foeOf.lines = ['Too honest.', 'Left. No, your other left.', 'You should have stayed home.', 'Breathe. You forget to breathe.'];
          foeOf.on.push([.35, (f) => { const p = f.g.position; F().quiet(); x.drop(f); x.burst(p.x, 1.4, p.z, '#c58bff', 30); foeOf = null; const n = place('nyx', p.x, p.z, f.g.rotation.y); talk([['Nyx', 'Enough. My mask.'], ['Aiko', 'You are not one of them. You are bleeding.'], ['Nyx', 'I have been standing on that lid for nine years. Alone. You think you can do better?'], ['Aiko', 'I think you should not have to do it alone.'], ['Nyx', '...Do not follow me.']], () => { hide('nyx'); x.burst(n.g.position.x, 1, n.g.position.z, '#c58bff', 30); advance(); }); }]); }); } },

    { title: 'A Quiet Fire', goal: () => 'Rest at the campfire on the south shore', mark: () => at(GRAY.fire),
      update: () => { x.fire(true); if (!on) { place('rin', GRAY.fire[0] - 2.2, GRAY.fire[1] + .6, 1.4); place('kael', GRAY.fire[0] + 2.2, GRAY.fire[1] + .8, -1.4); place('isolde', GRAY.fire[0] + .4, GRAY.fire[1] + 2.6, Math.PI); }
        if (on || dist(at(GRAY.fire)) > 5) return; on = true;
        talk([['Rin', 'Nobody talks about swords for one hour. That is a medical instruction.'], ['Isolde', 'What do people usually talk about?'], ['Kael', 'Food. The sea. Who snores.'], ['Rin', 'You snore.'], ['Aiko', 'She guarded that thing for nine years. Nine years, and nobody even knew her name.'], ['Isolde', 'Then learn it. That is how you end that sort of loneliness.']], () => story.choose('There is room by the fire. Who do you sit with?', ['Kael', 'Rin', 'Isolde'], (i) => { const id = ['kael', 'rin', 'isolde'][i], name = ['Kael', 'Rin', 'Isolde'][i], says = [[['Kael', 'When this is over I am going to sleep for a week. You are invited to the week.']], [['Rin', 'You are allowed to be scared, you know. I am. I just do it while holding bandages.']], [['Isolde', 'I forgot fires could be for this. I mostly use them to see who is coming.']]][i];
          const end = () => { x.fond(id, 14); P_rest(); advance(() => story.play([['Caspian', 'Aiko! The spiral on the west side of the green. It opened. By itself. I would like to note that I did not touch it.']])); };
          if (AGE.minor) talk(says.concat([['Narrator', 'The fire burns low, and for one hour nothing is wrong.']]), end); else scene('sit', npc[id], says.concat([['Narrator', name + ' leans in a little. The fire burns low, and for one hour nothing is wrong.']]), end); })); } },

    { title: 'Into the Spiral', goal: () => 'Clear floor 1 of the Spiral Abyss (west gate)', mark: () => x.gate('abyss'), update: () => { x.fire(false); if (x.abyss() >= 1) { if (on) return; on = true; talk([['Caspian', 'You came back up! Good. The writing on the walls, did you see it?'], ['Aiko', 'It is a name. The same name, over and over. Nyx.'], ['Caspian', 'Ren had a sister in the old records. The name was handed down. Every Nyx since has stood guard for him.'], ['Aiko', 'She is at the western shore. She will go down there herself if we let her.']], () => advance()); } } },

    { title: 'The Last Guard', goal: () => (foeOf ? 'Stop Nyx' : 'Find Nyx on the western shore'), mark: () => (foeOf ? null : at(GRAY.shore)),
      update: () => { if (on) return; place('nyx', ...GRAY.shore, 1.6); if (dist(at(GRAY.shore)) > 6) return; on = true;
        talk([['Nyx', 'I told you not to follow.'], ['Aiko', 'You did. I am a terrible listener.'], ['Nyx', 'The lid is cracked. Somebody has to go down and be the new one. It is my name on the wall.'], ['Aiko', 'Then you will have to get past me, and I am very annoying.']], () => { hide('nyx');
          foeOf = F().duelist('nyx', GRAY.shore[0], GRAY.shore[1], 7.5 * x.tough(), { tag: 'nyx2', person: npc.nyx, on: [[.65, () => story.shout('Nyx', 'Why do you care?!')], [.4, () => talk([['Nyx', 'Everybody I guarded forgot I was there.'], ['Aiko', 'I did not. I asked for your name.']])], [.15, () => story.shout('Nyx', 'Stop... stop being kind to me!')]] }); foeOf.lines = ['Move!', 'Let me go!', 'You do not understand!', 'Stay down!']; foeOf.leave = beaten('nyx', () => {}); }); },
      kill: (f) => { if (f.tag !== 'nyx2') return; talk([['Nyx', 'I cannot... I am so tired, Aiko.'], ['Aiko', 'I know. Put them down.']], () => story.choose('Two swords fall in the wet sand.', ['Hold her', 'Offer your hand'], (i) => { stand('nyx'); x.fond('nyx', i ? 12 : 16); const after = () => talk([['Nyx', 'If we all go, he will hear us coming.'], ['Aiko', 'Good. I would hate to surprise him.']], () => advance());
        if (i === 0) hug('nyx', [['Nyx', 'What are you... oh.'], ['Narrator', 'Nine years is a long time to hold your breath. She lets it go.']], after); else talk([['Nyx', 'Nobody offers me that hand. They usually check it for knives.'], ['Aiko', 'Check mine too, then.']], after); })); } },

    { title: 'The Hollow King', goal: () => (foeOf ? 'Defeat the Hollow King' : 'Gather everyone at the Titan field'), mark: () => (foeOf ? null : at(GRAY.field)),
      update: () => {
        if (!on) { place('nyx', -3.4, -43, Math.PI); place('isolde', 3.4, -43, Math.PI); place('kael', -6.2, -41, Math.PI); if (dist(at(GRAY.field)) > 9) return; on = true;
          return talk([['Hollow King', 'So many voices. I remember voices.'], ['Nyx', 'Ren went down to hold you. Where is he?'], ['Hollow King', 'He is the door. He has been so quiet. I was starting to like him.'], ['Aiko', 'We have come to open it.'], ['Isolde', 'Watch! Forward!']], () => { for (const id of ['nyx', 'isolde', 'kael']) F().join(id, npc[id]);
            foeOf = F().boss(x.foe('king', 0, -62, x.bossHp * x.tough()), 'king', 'The Hollow King'); foeOf.tag = 'king'; foeOf.on = [[.66, () => talk([['Hollow King', 'You bring friends into the dark. How cruel.'], ['Aiko', 'They walked in by themselves. That is what friends are.']])], [.33, () => { talk([['Narrator', 'Behind the crown, for a heartbeat, there is a man\'s face.'], ['Ren', 'Nyx? Is that... no. You are too young. Strike the ring behind him. NOW.'], ['Nyx', 'You heard him!']]); wave(4, ['hollow'], [0, -54], 8, 1.2, 'court'); }]]; }); }
        if (foeOf && foeOf.on.length && foeOf.hp < foeOf.max * foeOf.on[0][0]) foeOf.on.shift()[1](); },
      kill: (f) => { if (f.tag !== 'king') return; for (const o of foes.filter((o) => o.tag === 'court' || o.tag === 'called')) x.drop(o); F().quiet(); F().dismiss(); place('ren', 0, -52, 0).move = 'kneel'; place('nyx', -2.4, -48, 2.6); place('isolde', 3, -47, -2.6);
        talk([['Narrator', 'The crown falls and rolls and is only a ring of old iron.'], ['Ren', 'It is warm. I had forgotten that the ground is warm.'], ['Nyx', 'You wrote to us. It took a hundred years to arrive.'], ['Ren', 'And you came anyway.'], ['Aiko', 'Your lamp stays lit, Keeper. You do not have to hold the door any more.']], () => { stand('ren'); advance(); }); } },

    { title: 'First Light', goal: () => 'Meet everyone on the village green', mark: () => ({ x: 0, z: 9 }),
      update: () => { if (!on) { const ring = [['ren', 0, 13], ['nyx', 2.6, 12.4], ['isolde', 4.4, 10.4], ['caspian', -2.6, 12.4], ['kael', -4.4, 10.4], ['rin', -4.6, 8]]; for (const [id, px, pz] of ring) place(id, px, pz, Math.atan2(-px, 9 - pz)); }
        if (on || dist({ x: 0, z: 9 }) > 3.6) return; on = true; for (const id of ['kael', 'rin', 'isolde']) if (npc[id]) { npc[id].move = 'cheer'; }
        talk([['Rin', 'There she is! Somebody give that woman a bun!'], ['Caspian', 'I have finished the chapter. It ends with everybody alive, which is unusual in my field.'], ['Isolde', 'The watch voted. You are an honorary commander. There is no pay.'], ['Ren', 'They tell me messages arrive in a moment now. What do people do with all the time they save?'], ['Nyx', 'Mostly this, I think. Standing around being glad.']], () => story.choose('The sun comes up over a very loud village.', ['To everyone who waited', 'To everyone who came'], (i) => { for (const id in npc) stand(id);
          talk([['Aiko', i ? 'To everyone who came when it would have been easier not to.' : 'To everyone who waited in the dark for an answer.'], ['Nyx', 'I will drink to that. What are we drinking?'], ['Rin', 'Tea.'], ['Nyx', '...I will drink to that anyway.'], ['Narrator', 'On the hill, the lamp goes on burning. It is only a light now.']], () => { x.party().data.dust += 1600; advance(() => story.play([['Narrator', 'Act two complete: +1600 Stardust. Ren, Nyx, Isolde and Caspian now live in the village.']])); }); })); } }
  ];
  const P_rest = () => { x.P.hp = x.P.max; };
  return { steps, fresh };
}
