/* Being asked out, going on dates, and choosing one partner. For adult players only, and every character here is an adult.
   Nobody pays for anyone's time, "no" is always taken kindly, and a scene ends with a kiss at most, only with the partner she chose. */
import { AGE, CONF } from './conf.js';
import { person } from './party.js';

/* how each of them asks */
const ASKS = {
  kael: 'I walked past your door four times before I knocked. Would you have dinner with me? No maps. Just us.', rin: 'I have practised this on the clinic skeleton. It said yes. Aiko, would you go out with me tonight?', vex: 'I am bad at this, so I will say it once. Come out with me. ...Please.',
  taro: 'I left one lantern unlit. I was hoping we could light it together tonight.', nila: 'I wrote you a song with a gap in the middle. Come out with me and I will tell you what goes there.', bram: 'I washed. I bought a clean shirt. Would you, uh, like to go somewhere nice with me?',
  sora: 'I do not ask for much. I would like one evening with you. Only if you would like it too.', ashen: 'Straight question, straight answer. I like you. Dinner?', lumi: 'All my poems have turned into the same poem. Would you walk with me tonight so I can finish it?',
  orin: 'I have asked harbour masters for less with more ease. Aiko, may I take you out this evening?', marisol: 'The sea can have me tomorrow. Tonight I would rather have your company. What do you say?', kazan: 'Mountains are patient. I find that I am not. Will you spend the evening with me?',
  rhea: 'I raced the wind to get here first. Come out with me before it tells everyone!', dorian: 'I had a speech. It was excellent. All I remember is your name. Would you have dinner with me?', mei: 'I have poured tea for everyone in this village. Tonight I would like to sit down with just you.', suri: 'I am not very loud. So come closer. Would you go out with me tonight?', zia: 'Calculating... odds of you saying yes: unknown. I hate that. Will you go out with me?',
  /* the people of the other lands (everyone listed here is a grown-up) */
  mira: 'At my age one stops waiting for the right moment. Sit with me this evening, Aiko. I would like that very much.', caspian: 'I looked up how to ask. Every book disagrees. So: would you spend the evening with me?', isolde: 'I give orders all day. This is not one. Would you have the evening free, for me?', nyx: 'I do not ask twice, so listen well. Go out with me.',
  neve: 'I thought about you and it did not snow. That has never happened. Will you stay a while, with me?', ren: 'I missed a hundred years. I would rather not miss tonight. Will you spend it with me?', nadim: 'The well is full, the city is asleep, and I am out of excuses. Would you go out with me?', elin: 'I, um. I lit two lanterns. One is for you. Would you like to walk with me?', juno: 'New message, one recipient, no backspace: want to go out with me tonight?',
  garron: 'I can shape iron, not sentences. I like you. Will you step out with an old smith?', willow: 'The grove goes quiet when you visit, so it can listen. So do I. Will you spend the evening with me?', oriel: 'I have catalogued every star but one. She is standing here. May I have your evening?', samir: 'No haggling, no tricks, best offer I have: me, you, sunset. What do you say?',
  hale: 'The soup is on, the kitchen is warm, and I set two places by accident. Three times now. Stay for the evening?', rook: 'I am fast at everything except this. Will you go out with me?', brisa: 'I cooked for two and told the crew to vanish. Will you keep me company tonight?', tamsin: 'It is all in a letter, but my hands shook too much to post it. It says: would you go out with me?', finch: 'Forget the kite. Come and lie in the grass and look up with me tonight?'
};
const MORE = ['I keep finding reasons to walk this way. You are the reason. Would you go out with me?', 'I would like to know you when nobody needs saving. Are you free tonight?', 'You make this whole place brighter. May I take you out this evening?', 'I rehearsed something clever. It is gone. Dinner? With me?', 'Everyone says I should just ask. So I am asking. Would you like to go on a date?', 'I saved you the seat with the best view. Will you come and sit with me tonight?'];
const NO = { later: ['Another time, then. I will be here.', 'Of course. No hurry at all.', 'Then I have something to look forward to.'], no: ['Thank you for being honest with me. I still like our talks.', 'I understand. Friends is a good thing to be.', 'That took kindness to say. We are all right, you and I.'] };
/* place: [name, where she stands, where they stand, the hour, how it opens, what to do there, and what comes of it] */
const PLACES = [
  ['A picnic at the pond', [36.6, 39.2], [35.4, 40.2], 17.6, 'The basket is too full and the blanket is too small. Neither of you minds.', [['Share the last cake', 'You halve it badly. They give you the bigger half and pretend not to notice.', 'dance'], ['Watch the lilies', 'A frog lands on the blanket. You both hold very still so it will stay.', 'sit'], ['Ask about their childhood', 'They tell you something they have not told anyone here. You keep it safe.', 'sit']]],
  ['Stars from the lighthouse', [-54.4, 38.6], [-53.2, 39.6], 21.6, 'The great lamp turns slowly overhead. Between its sweeps the sky is full of stars.', [['Name a star together', 'You choose a small one, low in the east. It has your names now, whatever the maps say.', 'hands'], ['Sit close and stay warm', 'One coat, two people. It turns out that is enough.', 'cuddle'], ['Make a wish', 'Neither of you says it aloud. Both of you smile at the same moment.', 'hands']]],
  ['Dancing at the fountain', [-1, 9.8], [.4, 10.2], 19.8, 'Someone has hung lanterns around the fountain. A fiddle starts up behind the market.', [['Lead the dance', 'You lead. They follow half a step behind, laughing.', 'dance'], ['Let them lead', 'Slow, careful, and only one stepped-on toe.', 'dance'], ['Sway without steps', 'No steps at all. Just the music and the water.', 'dance']]],
  ['An evening at the market', [21.2, 11.8], [20.4, 13], 18.4, 'The stalls smell of oranges and warm bread, and every shopkeeper knows exactly what is going on.', [['Choose a gift for each other', 'You find them something small and perfect. They have already found yours.', 'hands'], ['Try the strangest snack', 'It is blue. It is delicious. Neither of you asks what it is.', 'dance'], ['Walk arm in arm', 'You go around twice, because once was not enough.', 'hands']]],
  ['Sunset on the pier', [6.6, 65.4], [5.4, 64.4], 18.9, 'The boards creak, the boats rock, and the whole sea has turned gold.', [['Dangle your feet over the edge', 'The water is cold. Their shoulder is warm.', 'sit'], ['Talk about the future', 'It is easier to say big things to the horizon. They listen to every one.', 'hands'], ['Just watch it go down', 'You say nothing until the last light is gone. It is the best conversation all week.', 'cuddle']]],
];
/* away from the village they stay where they are and make an evening of it */
const HERE = (a, b) => ['A quiet evening here', a, b, 18.8, 'The day is done. For once nobody needs saving, and there is nowhere either of you has to be.', [['Walk hand in hand', 'You take the long way round, and then you take it again.', 'hands'], ['Sit down together', 'They point out everything they love about this place. You are most of the list.', 'sit'], ['Dance without music', 'You hum. They get the tune wrong. It is perfect.', 'dance']]];
const TALKS = [['What do you like best about this place?', ['The quiet', 'The people', 'Right now, this'], ['"I hoped you would say that."', '"They like you too, you know."', 'They forget what they were about to say.']], ['What are you most afraid of?', ['Losing people', 'Standing still', 'Asking you that'], ['"Then we shall be hard to lose."', '"Then let us keep moving, together."', '"You just did. And look, still here."']], ['Do you ever get tired of being the hero?', ['Sometimes', 'Not with help', 'Tonight I am only Aiko'], ['"Then put it down for a while. I am here."', '"You will always have mine."', '"Then I am very glad to meet you, Aiko."']]];

export function createDates(x) {
  const { save, story, say, saga, hero, life, box } = x, d = save.dates || (save.dates = { day: '', asked: [], gone: {}, no: {} }), love = () => save.lovers || {};
  const pick = (a) => a[Math.floor(Math.random() * a.length)], name = (id) => person(id).name, today = () => life.clock().split(' ')[1], on = (id) => !AGE.minor && !!CONF.datesOn && x.bonds.allowed(id), partner = () => save.partner || null;
  let wait = 40 + Math.random() * 40, away = false; const veil = document.createElement('div'); veil.className = 'w3-fade'; box.appendChild(veil);
  const fade = (fn) => { veil.classList.add('on'); setTimeout(() => { fn(); setTimeout(() => veil.classList.remove('on'), 260); }, 420); };

  /* someone nearby plucks up the courage; at most one question a day from each person, and never again soon after a "no" */
  function tick(dt, near) {
    if (AGE.minor || away || story.busy() || (wait -= dt) > 0) return; wait = 70 + Math.random() * 80; if (d.day !== today()) { d.day = today(); d.asked = []; }
    if (d.asked.length >= CONF.datesPerDay) return; const who = Object.keys(love()).filter((id) => on(id) && love()[id] >= 15 && !d.asked.includes(id) && !(d.no[id] > Number(today())) && (!partner() || partner() === id) && near(id)); if (!who.length) return;
    const id = pick(who); d.asked.push(id); invited(id);
  }
  function invited(id) {
    const n = x.figure(id); if (!n) return; const mine = partner() === id, line = mine ? pick(['Same place as last time, or shall we be brave?', 'I miss you, and you are standing right here. Come out with me tonight?', 'I have cleared the whole evening. It is yours, if you want it.']) : ASKS[id] || pick(MORE);
    story.play([[name(id), 'Aiko? Do you have a moment?'], [name(id), line]], { done: () => story.choose('What do you say?', ['Yes, I would love to', 'Another time', mine ? 'Not tonight, love' : 'No, but thank you'], (i) => {
      if (i === 0) return where(id, n); if (i === 1 || mine) return story.play([[name(id), pick(NO.later)]]); d.no[id] = Number(today()) + 5; x.keep(); story.play([['Aiko', 'I care about you, but not in that way.'], [name(id), pick(NO.no)]]);
    }) });
  }
  /* Aiko asks first */
  function ask(id, n) {
    if (love()[id] < 15) return story.play([['Aiko', 'Would you like to do something together, the two of us?'], [name(id), 'I would like that. Let us get to know each other a little more first.']]);
    if (partner() && partner() !== id) return story.choose('You are with ' + name(partner()) + '. Go out with ' + name(id) + ' as friends?', ['As friends, yes', 'Never mind'], (i) => { if (!i) where(id, n, true); });
    story.play([['Aiko', pick(['I would like to take you out. Tonight, if you are free.', 'Come out with me? I am asking properly.', 'I was thinking: you, me, somewhere quiet.'])], [name(id), pick(['Yes. Yes, very much.', 'I thought you would never ask.', 'Let me get my coat before you change your mind.'])]], { done: () => where(id, n) });
  }
  const spot = (o) => [o.position.x, o.position.z], where = (id, n, friends) => (x.zone() !== 'home' ? go(id, n, HERE(spot(hero), spot(n.g)), friends) : story.choose('Where shall you go?', PLACES.map((p) => p[0]).concat('Surprise me'), (i) => go(id, n, PLACES[i] || pick(PLACES), friends)));
  function go(id, n, [title, a, b, hour, open, things], friends) {
    away = true; const back = spot(hero), home = life.hour();
    const finish = () => fade(() => { hero.position.set(back[0], 0, back[1]); away = false; if (home < hour) life.setHour(Math.max(home, hour + .8)); });
    fade(() => {
      const put = (o, [px, pz], [tx, tz]) => { o.position.set(px, 0, pz); o.rotation.y = Math.atan2(tx - px, tz - pz); }; put(hero, a, b); put(n.g, b, a); life.setHour(hour); x.arrive();
      story.banner(title, 'with ' + name(id));
      setTimeout(() => story.play([['Narrator', open], [name(id), pick(['I am glad it is you.', 'I kept thinking something would go wrong. Nothing has.', 'You look wonderful. I practised saying that.', 'Tell me if I talk too much. Or too little.'])]], { done: () => { const [q, opts, says] = pick(TALKS); story.play([[name(id), q]], { done: () => story.choose(q, opts, (i) => story.play([['Aiko', opts[i] + '.'], ['Narrator', says[i].startsWith('"') ? name(id) + ' smiles. ' + says[i] : says[i]]], { done: () => story.choose('What do you do together?', things.map((t) => t[0]), (k) => {
        const [, text, pose] = things[k], lines = [['Narrator', text], [name(id), pick(['I want to remember this exactly.', 'Can we do this again? Often?', 'This. This is what I hoped for.'])]]; saga.romance(pose, n, lines, () => { x.add(id, 10); d.gone[id] = (d.gone[id] || 0) + 1; life.remember(id, 'date'); x.keep(); ending(id, n, friends, finish); }, finish); }) })) }); } }), 900);
    });
  }
  function ending(id, n, friends, finish) {
    const mine = partner() === id, steady = !partner() && !friends && love()[id] >= 60 && d.gone[id] >= 2; if (friends) return story.play([[name(id), 'You are a good friend, Aiko. Goodnight.'], ['Aiko', 'Goodnight. Sleep well.']], { done: finish });
    const opts = [['Say goodnight', () => story.play([['Aiko', 'Thank you for tonight.'], [name(id), 'Thank you for saying yes.']], { done: finish })], ['Hug', () => saga.romance('hug', n, [[name(id), 'One more minute.'], ['Aiko', 'Two.']], () => { x.add(id, 4); finish(); }, finish)]];
    if (mine) opts.push(['Kiss', () => kiss(id, n, finish)]); if (steady) opts.push(['Ask to be together', () => together(id, n, finish)]);
    story.choose('The evening ends too soon.', opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  const kiss = (id, n, done) => saga.romance('kiss', n, [[name(id), pick(['May I?', 'Is this all right?', 'I have wanted to do this all evening.'])], ['Aiko', 'Yes.'], ['Narrator', 'It is short, and warm, and neither of you hurries away from it.'], [name(id), pick(['Goodnight, Aiko.', 'I will be smiling until morning.', 'Same time tomorrow?'])]], () => { x.add(id, 6); life.remember(id, 'kiss'); done(); }, done);
  function together(id, n, done = () => {}) {
    story.play([['Aiko', 'I do not want to keep guessing what this is. I choose you. Only you.'], [name(id), 'I was hoping. I did not dare to say it first. Yes, Aiko. With my whole heart.']], { done: () => { save.partner = id; x.keep(); story.banner('Together', 'Aiko and ' + name(id)); x.fireworks(5); kiss(id, n, done); } });
  }
  function us(id, n) {
    if (partner() === id) return story.choose('You and ' + name(id) + ' are together.', ['Say something sweet', 'Kiss', 'End it gently', 'Back'], (i) => { if (i === 0) story.play([['Aiko', pick(['I like who I am when you are around.', 'You are my favourite part of coming home.', 'I would choose you again tomorrow.'])], [name(id), pick(['Say it again. Slowly.', 'You cannot just say that while I am standing up.', 'And I you. Every time.'])]], { done: () => x.add(id, 3) }); if (i === 1) kiss(id, n, () => {}); if (i === 2) story.choose('Are you sure? You can stay friends.', ['Yes, end it', 'No, stay'], (k) => { if (k) return; save.partner = null; x.add(id, -20); x.keep(); story.play([['Aiko', 'You have been so good to me. I think we are better as friends.'], [name(id), 'It hurts. But I would rather have the truth from you. Friends, then.']]); }); });
    if (love()[id] >= 60 && !partner()) return together(id, n); story.play([[name(id), partner() ? 'You are with ' + name(partner()) + '. I am happy for you. Truly.' : 'Let us give it a little more time. I am not going anywhere.']]);
  }
  /* the story's own evening: Lantern Night, once, with the partner she chose */
  function lanternNight() {
    const id = partner(); if (!id || AGE.minor || d.night || save.quest < 7 || away || story.busy()) return false; const n = x.figure(id); if (!n || !n.g.visible) return false; d.night = true; away = true; x.keep(); const h = life.hour();
    fade(() => { hero.position.set(-.7, 0, 9.6); n.g.position.set(.6, 0, 10); hero.rotation.y = 1.3; n.g.rotation.y = -1.8; life.setHour(21.2); x.arrive(); story.banner('Lantern Night', 'A chapter of its own');
      setTimeout(() => story.play([['Narrator', 'Once a year the village puts out every lamp and lights one lantern for each person who came home safe.'], ['Narrator', 'This year there are more lanterns than anyone can count. Most of them are because of Aiko.'], [name(id), 'They saved the last one for us. We light it together, or not at all.'], ['Aiko', 'Together, then.']], { done: () => { x.fireworks(8); saga.romance('hands', n, [['Narrator', 'It rises past the rooftops, past the pink tree, past the floating islands.'], [name(id), 'I used to think home was a place.'], ['Aiko', 'And now?'], [name(id), 'Now I think it is whoever you light the lantern with.']], () => kiss(id, n, () => { x.fireworks(10); x.add(id, 10); story.play([['Narrator', 'Somebody starts to clap. Then the whole square does. Neither of you hears it.']], { done: () => { away = false; if (h > 21.2 || h < 5) life.setHour(h); } }); }), () => { away = false; }); } }), 900); }); return true;
  }
  return { tick, ask, us, partner, invited, lanternNight, on, get away() { return away; }, label: (id) => (partner() === id ? 'About us ♥' : null) };
}
