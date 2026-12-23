/* Each companion's own three-part story: an invitation, a date somewhere in the world, and an evening at home.
   Choices matter; nothing goes further than a kiss. */
import { AGE } from './conf.js';
import { ROSTER, person } from './party.js';
import { ZONES } from './realm.js';

/* id: [place, what they ask, what they confide on the date, the answer they need, a poor answer, the evening at home] */
const Q = {
  kael: ['frost', 'There is a ridge in Frostpeak I mapped and never showed anyone. Walk it with me?', 'I map places so I cannot get lost. People are harder.', 'Then I will be a place you know by heart.', 'Just buy a better compass.', 'I brought the old map. I drew your door on it.'],
  rin: ['sand', 'Sandhaven has a spice stall my mother loved. I never go alone. Come?', 'Everyone brings me their hurts. I do not know where to put mine.', 'Put some here. I can carry them with you.', 'You are the healer, you will manage.', 'I cooked. It is medicine-adjacent. Be brave.'],
  vex: ['ember', 'The Caldera. I trained there when I had nothing. You may come. If you want.', 'I served the Queen because she was the first to say I was useful.', 'You do not have to be useful to be wanted.', 'At least you were good at it.', 'I brought no weapon. Notice that.'],
  taro: ['neon', 'Neon Harbor lights a thousand lanterns. I want to see which one you choose.', 'I light lamps because someone once did not come home in the dark.', 'Then keep one lit for me, and I will always come back.', 'Electric lamps would save you the work.', 'I made you a lantern. It is slightly crooked. So am I.'],
  nila: ['cove', 'The waves keep a better beat than I do. Come and argue with them.', 'I play loud because quiet rooms frighten me.', 'Then we can be quiet together until it feels safe.', 'So play louder.', 'No drum tonight. You will have to set the rhythm.'],
  bram: ['sand', 'They need a wall mended in Sandhaven. Keep me company? I talk while I work.', 'People see the arms and think that is all there is.', 'I see someone who fixes things nobody asked him to.', 'They are very good arms.', 'I built you a stool. Sit. Tell me if it wobbles.'],
  sora: ['frost', 'Come to Frostpeak when the air is still. I can show you the silence.', 'I froze a person I cared for, once. By accident. They left.', 'You are careful now. I am not leaving.', 'Warn me before you sneeze, then.', 'I have been practising warmth. Tell me if it works.'],
  ashen: ['ember', 'Race you to the Caldera rim. Loser says something honest.', 'I pick fights so nobody asks if I am lonely.', 'Then I am asking. Are you?', 'Fight me instead.', 'I did not burn dinner. I am as shocked as you.'],
  lumi: ['neon', 'A poem of mine is lit on a tower in Neon Harbor. I cannot look at it alone.', 'I write about courage. I have very little.', 'Showing me this took plenty.', 'It is only a sign.', 'Here is the draft I never finished. It needs your name.'],
  orin: ['cove', 'There is a cove where the harbour guard scattered an old friend. Stand with me.', 'I kept every oath but the one to keep him safe.', 'You kept faith with him. You still do.', 'Oaths are only words.', 'I have taken off the armour. I feel very tall and very exposed.'],
  marisol: ['cove', 'A captain shows her ship to few people. You are being shown.', 'Every port asks me to stay. I am afraid one day I will want to.', 'Want to. A ship can come home.', 'Then never drop anchor.', 'I left the hat at the door. Tonight I am only Marisol.'],
  kazan: ['ember', 'The stone in the Caldera is still soft. I want your handprint beside mine.', 'I last longer than most people. I have stopped starting things.', 'Start this one. A short while still counts.', 'Lucky you.', 'I moved your furniture. Gently. Only a little.'],
  rhea: ['frost', 'The best wind on the island is above Frostpeak. Come fall with me.', 'If I stay still, I think about where I was left.', 'Then stay still with me and see what changes.', 'So never stop running.', 'I have been sitting for a whole minute. Look how brave.'],
  dorian: ['neon', 'I have a table booked in Neon Harbor. I booked it for one, three years running.', 'The money is real. The charm I rehearse.', 'The one who forgets his speech is the one I like.', 'Keep the money and the charm.', 'No tailor tonight. This jumper has a hole in it.'],
  mei: ['sand', 'A tea merchant in Sandhaven keeps one rare leaf. Taste it with me.', 'I listen to everyone so long I forget I have a voice.', 'Talk. I have the whole pot to listen.', 'You are a lovely listener.', 'You pour tonight. Do not spill on my secrets.'],
  suri: ['cove', 'The shells sing at Pirate Cove. Very softly. You must come close.', 'I am quiet and people decide I have nothing to say.', 'I can wait for the words. I like hearing them.', 'Speak up, then.', 'I arranged the shells on your floor. They spell something.'],
  zia: ['neon', 'My first invention still runs on a rooftop in Neon Harbor. Want to meet it?', 'It was built so I had someone to talk to.', 'Then introduce us. And talk to me as well.', 'Does it make tea?', 'I switched everything off. This is just me. Hello.']
};
const NEED = [25, 40, 60];

export function createLoveQuests(x) {
  /* dates and love stories are for adult players */
  const { save, story, say, party, life, keep, add, realm, home, saga } = x;
  const st = save.hearts || (save.hearts = {});
  const step = (id) => st[id] || 0;
  const name = (id) => person(id).name;
  const open = (id) => !!Q[id] && step(id) < 3 && ((save.lovers || {})[id] || 0) >= NEED[step(id)];
  const label = (id) => (step(id) >= 3 ? 'Our story ★' : open(id) ? 'Our story (' + (step(id) + 1) + '/3)' : 'Our story 🔒' + NEED[step(id)]);
  function advance(id, love) { st[id] = step(id) + 1; add(id, love); life.remember(id, step(id) === 2 ? 'date' : 'story'); keep(); }
  function hint(id) { const [zone] = Q[id]; return step(id) === 1 ? 'Map tab: travel to ' + ZONES[zone].name + '. ' + name(id) + ' will be waiting there.' : 'Map tab: go Home and invite ' + name(id) + '.'; }

  function run(id, n) {
    const [zone, ask, secret, good, poor, evening] = Q[id];
    if (step(id) >= 3) return story.play([[name(id), 'That evening is still my favourite thing to remember.']]);
    if (!open(id)) return say('Grow closer first: this part opens at ' + NEED[step(id)] + ' affection.', 3);
    if (step(id) === 0) return story.play([[name(id), ask], ['Aiko', 'I would love to.'], ['Narrator', hint.call(null, id) && 'A date is waiting in ' + ZONES[zone].name + '.']], { done: () => advance(id, 3) });
    if (step(id) === 1) {
      if (realm.zone() !== zone) return say(hint(id), 4);
      return story.play([[name(id), 'You came.'], ['Narrator', 'You wander until the talking turns slow and honest.'], [name(id), secret]], { scene: true, done: () => story.choose('What do you say to ' + name(id) + '?', [good, poor], (i) => {
        if (i === 0) story.play([[name(id), 'Nobody has said that to me before.']], { done: () => { party.data.dust += 100; advance(id, 8); say('Date complete · +✦100', 3); } });
        else story.play([[name(id), 'Ah. Maybe another day.'], ['Narrator', 'You can try this date again.']], { done: () => add(id, -4) });
      }) });
    }
    if (!home.inside() || home.guest() !== id) return say(hint(id), 4);
    const end = () => { party.data.dust += 200; advance(id, 10); say(name(id) + "'s story complete · +✦200", 3.5); };
    story.play([[name(id), evening], ['Narrator', 'The lamp is low and there is nowhere either of you has to be.']], { done: () => story.choose('How do you end the evening?', ['Kiss', 'Hold each other', 'Sit and talk'], (i) => {
      if (i === 2) return story.play([[name(id), 'Talk until the lamp gives up? Yes.'], ['Narrator', 'Morning finds two cups, and an argument about who fell asleep first.']], { done: end });
      saga.romance(i === 0 ? 'kiss' : 'hug', n, [[name(id), 'Stay close.'], ['Narrator', 'Morning finds two cups on the table.']], end);
    }) });
  }
  /* the companion travels ahead to meet you for the date */
  const waiting = (zone) => AGE.minor ? null : Object.keys(Q).find((id) => step(id) === 1 && Q[id][0] === zone && open(id)) || null;
  return { run, label, step, waiting, has: (id) => !!Q[id] };
}
