/* What two people do with their time once they like each other: evenings at Aiko's home, nights out at Neon Harbor, talking about
   what they are to each other, and staying over. For adult players only, and every character here is an adult (strangers included).
   Nothing in this file is ever paid for. Anyone can say no or stop, and what happens after the lamp goes out is nobody else's business. */
import { AGE, CONF } from './conf.js';
import { person } from './party.js';
import { EVENINGS, eveningLines } from './evenings.js';
import { STRANGERS } from './rooms.js';
import { OUTFITS } from './shop.js';

const pick = (a) => a[Math.floor(Math.random() * a.length)];
/* evenings at home: [what to call it, affection needed] */
export const HOME_NIGHTS = { homeCoffee: 10, homeTea: 10, homeCook: 20, homeRead: 30, homeDance: 40, homeStars: 45, homeTalk: 55, homeSlow: 70, homeGoodnight: 60 };
export const CITY_NIGHTS = { rooftop: 20, clubNight: 25 };
const MORNING = new Set(['homeCoffee']);

/* what each kind of person says when it matters */
const US = {
  shy: { only: 'Only me? Out of everyone? ...Yes. Yes. Please say it again, though, I was not ready.', open: 'I think I would lie awake counting. I am sorry. I would rather have all of you, or a very good friend.', free: 'That is all right. You do not owe me a name for it. Just do not vanish.', hurt: 'I saw you with somebody else. I went home and rearranged my shelves. All of them.', mend: 'You came and said it to my face. That is more than most people do. All right. We are all right.', slow: 'Slow is good. Slow is my favourite.' },
  reserved: { only: 'I do not give my word often. You have it. Only you.', open: 'No. I know what I am. I would pretend to be fine, and I would not be fine.', free: 'Honest. I can work with honest.', hurt: 'I am told you were kissing someone. I would have preferred to be told by you.', mend: 'Apology accepted. Do not make me practise accepting them.', slow: 'Then we take our time. I have plenty.' },
  warm: { only: 'Oh, come here. Yes. Of course yes. Only you.', open: 'My heart is big, love, but it is not built that way. Let me think... No. I would only get hurt, and then I would hurt you.', free: 'Then let us not hurry it. Good bread takes all night.', hurt: 'I am not shouting. I am only sad. I thought it was the two of us.', mend: 'Thank you for not making excuses. Sit. Have you eaten? We will be all right.', slow: 'As slow as you like. I am not going anywhere.' },
  playful: { only: 'Just us two? Against the world? Can we have matching jackets? Yes!', open: 'You know what? Yes. One rule: we tell each other things. No secrets, no sulking.', free: 'Undefined! My favourite sort of thing. Fine by me.', hurt: 'So. I made a joke about it, and then I noticed I was not laughing.', mend: 'Fine. Forgiven. But you owe me one dance and a very large pudding.', slow: 'Slow motion it is. Dramatic. I like it.' },
  bold: { only: 'Good. I was going to say it if you did not. You and me. Nobody else.', open: 'I can do that. Rule one, we are honest. Rule two, you still save me the last dance.', free: 'Then call me when you know. I will not wait by the door, but I will hear it knock.', hurt: 'You kissed someone else. I am going to be angry for about a minute, and then we are going to talk.', mend: 'That is a proper apology. Good. Now come here before I get soft about it.', slow: 'Slow? Me? ...For you, yes.' }
};
/* the kinds of person who can be happy without promising each other everything */
const EASY = new Set(['playful', 'bold']);
const TOPICS = [
  ['What makes you feel cared for?', { shy: 'When somebody remembers a small thing I said. You did that, once. I wrote it down.', reserved: 'When I am not asked to explain being quiet.', warm: 'When somebody else makes the tea for a change.', playful: 'When you laugh before I have finished the joke, because you know me.', bold: 'When someone argues with me and stays for dinner anyway.' }, 'Then I will remember that one too.'],
  ['What should I never do?', { shy: 'Do not laugh at something I made. Not even kindly.', reserved: 'Do not touch me when I am angry. Wait. I always come back.', warm: 'Do not tell me you are fine when you are not. I will know, and I will worry twice.', playful: 'Do not go quiet on me for days. I fill silence with terrible ideas.', bold: 'Do not decide things for me. Ask. I will probably say yes.' }, 'Thank you for telling me before I got it wrong.'],
  ['What do you do when you need time alone?', { shy: 'I go and count the boats. If I say "I am off to count boats", it is not about you.', reserved: 'I walk the long wall. If you see me there, wave, and keep walking.', warm: 'I bake far too much bread. If there are nine loaves, give me an hour.', playful: 'I climb something. The higher I am, the worse the day was.', bold: 'I hit a training post. It has done nothing wrong, poor thing.' }, 'All right. I will save you some supper, and I will not take it personally.'],
  ['What do you hope for?', { shy: 'A small house with a blue door, and somebody in it who knows how I like my toast.', reserved: 'To be somewhere long enough to be missed when I leave.', warm: 'A long table, and nobody at it who has to hurry home.', playful: 'To be ninety, and still get thrown out of places for laughing.', bold: 'To run out of things I am afraid of. I am down to two.' }, 'I would like to see that. I would like to be there for it.']
];
const STRANGER_LINES = {
  leon: ['I have watched you two. You dance like the floor is on fire. One song?', 'I drive the night ferry. I never get to see anyone\'s face properly.'], noor: ['You are Aiko. Do not worry, I will not make a fuss. I will just ask for one dance.', 'I repair clocks. This is the only place in the city where I do not hear them.'], dax: ['The next one is mine, no headphones. Would you dance with the man who picked it?', 'I play for a full room every night, and I go home and make toast for one.'],
  ines: ['You have good shoes and no fear. Dance with me?', 'I am a nurse. Twelve hours on my feet, and then I come here to stand up some more.'], theo: ['I am terrible at this. If you would also like to be terrible at this, I am free now.', 'I teach history. Please never tell my students that I can do this.'], yara: ['I bet my friends I would ask the first person who smiled. You smiled.', 'I build boats. They do not dance. I checked.']
};

export function createTogether(x) {
  const { save, story, say, saga, party, life, bonds, keep, add, audio } = x, us = save.us || (save.us = {}), name = (id) => person(id).name, love = (id) => (save.lovers || {})[id] || 0, day = () => Number(life.clock().split(' ')[1]) || 1, voice = (id) => US[bonds.temper(id)] || US.warm;
  const of = (id) => us[id] || (us[id] = { topics: 0 }), partner = () => save.partner || null, mine = (id) => partner() === id, open = (id) => bonds.allowed(id);
  const at = (n) => Math.round(n * CONF.romanceNeed);
  const title = (k) => EVENINGS[k].icon + ' ' + EVENINGS[k].title;
  /* once a day an evening brings them closer; more of the same is only for pleasure */
  function reward(id, kind, love_, trust) { const first = !life.knows(id, kind); life.remember(id, kind); if (first) { add(id, love_); bonds.small(id, trust, 4, 2); } bonds.keep(id); keep(); }

  /* ---------- at home ---------- */
  function home(id, n, back) {
    const v = love(id), keys = Object.keys(HOME_NIGHTS), opts = keys.map((k) => [v >= at(HOME_NIGHTS[k]) ? title(k) : '🔒 ' + EVENINGS[k].title + ' at ♥' + at(HOME_NIGHTS[k]), () => { if (v < at(HOME_NIGHTS[k])) { say(name(id) + ' would like to know you a little better first.', 2.5); return home(id, n, back); } if (k === 'homeGoodnight') return goodnight(id, n); if (k === 'homeSlow') return candles(id, n, back); spend(k, id, n); }]);
    opts.unshift(['🛏️ Get comfortable', () => comfy(id, n, () => home(id, n, back))]); opts.push(['Back', back]); story.choose('An evening at your home with ' + name(id) + '. What shall you do?', opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  const spend = (k, id, n, done) => saga.evening(k, n, eveningLines(k, name(id), bonds.temper(id), (save.quest || 0) >= 9, true), () => { reward(id, k, 5, 4); audio.sfx('love'); if (done) done(); else closing(id, n, MORNING.has(k)); }, () => { say('You call it a night. ' + name(id) + ' does not mind at all.', 3); }, { card: MORNING.has(k) ? 'A morning with ' + name(id) : 'At home with ' + name(id) });
  /* one song, a little closer with every verse, and it ends in a kiss without anybody having to ask */
  function candles(id, n, back) {
    if (!bonds.ready(id, 'deepkiss') || hurt(id)) { say(name(id) + (hurt(id) ? ' would rather talk first.' : ' needs to trust you a little more for this one.'), 3); return home(id, n, back); }
    spend('homeSlow', id, n, () => { life.remember(id, 'deepkiss'); seen(id, 'kiss', () => false); story.play([[name(id), pick(['Put the song on again.', 'I forgot there was a floor.', 'Stay right there. Do not move. I want to remember this.'])]]); });
  }
  /* how a good evening ends: only what this person is ready for, and "goodnight" is always on the list */
  function closing(id, n, morning) {
    if (AGE.minor || !open(id) || hurt(id) || story.busy()) return; const acts = [['softkiss', '💗 A quick kiss'], ['longkiss', '💞 A lingering kiss'], ['neckkiss', '🌺 A kiss on the neck'], ['deepkiss', '❤️‍🔥 A passionate kiss']].filter(([k]) => bonds.ready(id, k)); if (!acts.length) return;
    story.choose(name(id) + (morning ? ' has not let go of your hand.' : ' does not want the evening to end yet.'), [...acts.map((a) => a[1]), morning ? 'Time to go' : 'Goodnight'], (i) => { if (acts[i]) return bonds.perform(id, acts[i][0], () => n); story.play(morning ? [['Aiko', 'The day is waiting. Save me some coffee.'], [name(id), 'Always.']] : [['Aiko', 'Goodnight. I had a lovely time.'], [name(id), 'Goodnight, Aiko. I will be thinking about this one.']]); });
  }
  /* something comfortable: whatever she owns for an evening in, put on for real */
  function comfy(id, n, back) {
    const own = ['sleepwear', 'midnight', 'silkrobe', 'kimono'].filter((k) => OUTFITS[k] && x.wear && (((save.outfits || {})[k]) || (save.level || 1) >= OUTFITS[k][1])), opts = own.map((k) => [OUTFITS[k][0] + (x.wearing() === k ? ' ✔' : ''), () => { x.wear(k); life.remember(id, 'talk'); setTimeout(() => story.play([['Aiko', 'Better. Much better. What do you think?'], [name(id), { shy: 'I think... that I have forgotten what I was going to say.', reserved: 'You look at home. I like that you look at home.', warm: 'Oh, that is lovely. Come and sit before the tea gets cold.', playful: 'Unfair. I am wearing boots. I look like a delivery.', bold: 'I think we are not going out tonight.' }[bonds.temper(id)]]], { done: back }), 900); }]);
    if (!own.length) return story.play([['Aiko', 'I should really own some proper pyjamas.'], ['Narrator', 'Pyjamas, a lounge suit and a silk robe are in the shop, or free from level 5.']], { done: back });
    opts.push(['Back', back]); story.choose('What would you like to change into?', opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  /* a long goodnight; someone who is properly in love may be asked to stay */
  function goodnight(id, n) {
    spend('homeGoodnight', id, n, () => {
      const close = love(id) >= at(75) && bonds.of(id).trust >= at(40) && !hurt(id) && (mine(id) || of(id).deal === 'open'); if (!close || !CONF.stayOver) return closing(id, n);
      story.choose(name(id) + ' has a hand on the door, and is not opening it.', ['Ask ' + name(id) + ' to stay', 'Goodnight, then'], (i) => {
        if (i) return story.play([['Aiko', 'Go home, before I hide your shoes.'], [name(id), 'I dreamt of this door last night. I will dream of it again. Goodnight.']]);
        saga.evening('homeTalk', n, [['Aiko', 'Stay. If you would like to. Only if you would like to.'], [name(id), { shy: 'I would. I really would. Is it all right if I am a bit nervous?', reserved: 'Yes. I thought about it before you asked. Yes.', warm: 'I would love to. And if you change your mind, you just say so, and I will make us tea.', playful: 'I brought a toothbrush. I have been carrying it since Tuesday.', bold: 'I was hoping you would ask. Say the word and I will go, though. Any time.' }[bonds.temper(id)]], ['Aiko', 'The same goes for you.'], ['Narrator', 'You sit on the edge of the bed for a while, holding hands, in no hurry at all.']], () => {
          story.choose('The lamp is low.', ['Put out the lamp', 'Change my mind: just tea and talking'], (k) => {
            if (k) return story.play([['Aiko', 'Can we just talk tonight? I like this part.'], [name(id), pick(['So do I. Move over, I have a story about a goat.', 'Of course. I will get the blanket. You get the biscuits.'])], ['Narrator', 'You talk until the birds start. It is one of the best nights either of you can remember.']], { done: () => { reward(id, 'homeTalk', 6, 8); } });
            of(id).nights = (of(id).nights || 0) + 1; bonds.keep(id); audio.sfx('tick'); life.sleep(); x.heal();
            saga.dark('The lamp goes out. Rain on the roof, and nobody in a hurry.', 3400, () => { saga.evening('homeCoffee', n, [['Narrator', pick(['Morning. Somebody has made coffee, and somebody else is wearing the wrong jumper.', 'Morning. The rain has stopped. There are two cups on the counter, and one of them is already half empty.'])], ...eveningLines('homeCoffee', name(id), bonds.temper(id), true, true).slice(1)], () => reward(id, 'morning', 8, 6), () => {}, { card: 'The next morning', title: 'Morning' }); });
          });
        }, () => say('You leave it at goodnight. That is always allowed.', 3), { card: 'A quiet house', title: 'Stay a while' });
      });
    });
  }

  /* ---------- a night out ---------- */
  function out(id, n, back) {
    const v = love(id), opts = Object.keys(CITY_NIGHTS).map((k) => [v >= at(CITY_NIGHTS[k]) ? title(k) : '🔒 ' + EVENINGS[k].title + ' at ♥' + at(CITY_NIGHTS[k]), () => { if (v < at(CITY_NIGHTS[k])) { say(name(id) + ' is not sure about crowds with you yet. Talk a little more first.', 3); return out(id, n, back); } spend(k, id, n, k === 'clubNight' ? () => stranger(id, n) : null); }]);
    if (!AGE.minor && CONF.clubStrangers) {
      const need = at(CITY_NIGHTS.clubNight), friends = nightlife().contacts.filter((k) => STRANGERS[k] && ((save.strangerBonds || {})[k] || {}).contact);
      opts.push([(v >= need ? '💫 ' : '🔒 ') + 'Join a dance circle' + (v >= need ? '' : ' at ♥' + need), () => (v >= need ? danceCircle(id, n) : (say(name(id) + ' is not sure about crowds with you yet. Talk a little more first.', 3), out(id, n, back)))]);
      if (friends.length && v >= need) opts.push(['📱 Meet a familiar face', () => story.choose('Who is in town tonight?', [...friends.map((k) => STRANGERS[k].name + ' · ' + bondWord(k)), 'Back'], (i) => (friends[i] ? stranger(id, n, friends[i]) : out(id, n, back)))]);
    }
    if (!AGE.minor) opts.push(['★ Neon Harbor reputation', () => nightlifeCard(() => out(id, n, back))]);
    opts.push(['Back', back]); story.choose('The night boat to Neon Harbor leaves in ten minutes. Where to?', opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  /* A persistent, non-explicit nightlife profile: reputation unlocks recognition, never intimacy. */
  const nightlife = () => {
    const n = save.nightlife || (save.nightlife = {});
    for (const key of ['reputation', 'dances', 'kisses', 'refusals', 'visits']) if (!Number.isFinite(Number(n[key]))) n[key] = 0;
    if (!Array.isArray(n.contacts)) n.contacts = [];
    return n;
  };
  function trackNightlife(kind, who) {
    if (AGE.minor) return;
    const n = nightlife();
    n[kind] = Math.max(0, Number(n[kind]) || 0) + 1;
    n.reputation = Math.max(0, Math.min(100, (Number(n.reputation) || 0) + (kind === 'kisses' ? 3 : kind === 'dances' ? 2 : 0)));
    if (who && !n.contacts.includes(who)) n.contacts.push(who);
    n.lastVisit = day(); keep(); risen();
  }
  const TIERS = [[40, 'Neon regular', 250, 'Low Tide has started keeping a glass with your name on it.'], [15, 'Recognised face', 120, 'The doorman no longer looks at the list. He looks at your shoes, and nods.'], [5, 'Getting noticed', 60, 'Somebody at the bar said "that is her" and meant you.'], [0, 'New to the harbour', 0, '']];
  const tierOf = (r) => TIERS.find((k) => r >= k[0]), bondWord = (k) => { const v = ((save.strangerBonds || {})[k] || {}).affinity || 0; return v >= 30 ? 'a good friend' : v >= 12 ? 'a familiar face' : 'just met'; };
  /* being known there is worth something once, the first time each name is earned */
  function risen() { const n = nightlife(), k = tierOf(n.reputation); if (!k[2] || (n.tier || 0) >= k[0]) return; n.tier = k[0]; party.data.dust += k[2]; keep(); say('★ Neon Harbor: ' + k[1] + '. ' + k[3] + ' +✦' + k[2], 5); }
  function nightlifeCard(back) {
    const n = nightlife(), k = tierOf(n.reputation), up = TIERS[TIERS.indexOf(k) - 1], known = n.contacts.filter((c) => STRANGERS[c]).map((c) => STRANGERS[c].name + ' (' + bondWord(c) + ')');
    story.play([['Narrator', 'Neon Harbor · ' + k[1] + '. Reputation ' + n.reputation + ' of 100' + (up ? ', "' + up[1] + '" at ' + up[0] : '') + '.'], ['Narrator', 'Nights out: ' + n.visits + ' · dances: ' + n.dances + ' · mutual kisses: ' + n.kisses + '.'], ...(known.length ? [['Narrator', 'People you know there: ' + known.join(', ') + '.']] : []), ['Aiko', n.reputation >= 40 ? 'People are starting to know me here. I should still be myself.' : 'A good night is about the people, not the score.']], { done: () => back && back() });
  }
  /* A dance circle is a sequence of individually accepted dances, not forced group contact. */
  function danceCircle(id, n) {
    if (AGE.minor || !CONF.clubStrangers) return;
    const ids = Object.keys(STRANGERS).sort(() => Math.random() - .5).slice(0, 3); let index = 0, danced = 0;
    const finish = () => { if (danced) reward(id, 'club-circle-dance', 2, 2); risen(); story.play([['Narrator', danced ? 'The circle breaks into applause. Everyone gets to choose their own next song.' : 'You enjoy the music from the edge of the floor.'], [name(id), danced ? pick(['You were good out there. I clapped so hard my hands hurt.', 'I held your coat. I looked very important.']) : 'I like it here at the edge, too.']], { done: () => closing(id, n) }); };
    const next = () => {
      if (index >= ids.length) return finish(); const who = ids[index++], s = saga.crowd(who); if (!s) return next(); const them = STRANGERS[who].name, prior = (save.met || {})[who];
      story.choose(prior ? them + ' knows you, and holds out a hand: "You again! One song?"' : them + ' offers a hand for one song. Would you like to dance?', ['Yes, one song', 'No, thank you', 'That is enough for tonight'], (choice) => {
        if (choice === 2) return finish(); if (choice) { trackNightlife('refusals'); return story.play([['Aiko', 'Not this one, but thank you.'], [them, 'Of course. Enjoy the music.']], { done: next }); }
        saga.evening('clubStranger', s, [[them, pick(['Let us see if we can find the beat together.', 'I am glad you said yes. Just follow the lights.'])], ['Aiko', pick(['One song, and no pressure to be good at it.', 'This is fun. The floor is doing most of the work.'])], [them, 'That was lovely. Thank you for the dance.']], () => { danced++; trackNightlife('dances', who); met(who, 'dance'); next(); }, finish, { card: 'Neon Harbor · Dance circle', title: them });
      });
    };
    /* everyone goes in together first; then the circle opens */
    saga.evening('clubNight', n, [['Narrator', 'In the middle of the floor people have made a circle. One pair dances, everybody else keeps the beat.'], [name(id), pick(['Go on. I will hold your coat and shout.', 'You first. I want to see their faces.'])], ['Aiko', 'Watch my feet. If they get confused, wave.']], () => { trackNightlife('visits'); next(); }, () => {}, { card: 'A night out with ' + name(id), title: 'The dance circle' });
  }
  /* somebody else on the dance floor asks for a song; saying no is easy, and saying yes has consequences */
  function stranger(id, n, chosen) {
    if (!chosen) trackNightlife('visits'); if (!CONF.clubStrangers || AGE.minor || (!chosen && Math.random() > .5)) { risen(); return closing(id, n); }
    const who = chosen || pick(Object.keys(STRANGERS)), s = saga.crowd(who); if (!s) return; const them = STRANGERS[who].name, [ask, about] = STRANGER_LINES[who];
    const prior=(save.met||{})[who]||0, bond=((save.strangerBonds||{})[who]||{}), known = prior ? (bond.affinity>=12 ? them + ' spots you immediately and smiles; you have become familiar faces. ' : them + ' recognises you from ' + prior + ' earlier meeting' + (prior===1?'':'s') + '. ') : (mine(id) ? name(id) + ' raises an eyebrow, and then a glass. ' : '');
    story.choose(chosen ? them + ' is waiting under the big neon wave, waving with both arms. "You came! Dance?"' : known + them + (prior ? ' holds out a hand: "Once more, for old times?"' : ', a stranger from the floor: "' + ask + '"'), prior ? ['Catch up and dance','Dance with ' + name(id) + ' instead','No, thank you'] : ['One dance', 'Dance with ' + name(id) + ' instead', 'No, thank you'], (i) => {
      if (i === 2) return story.play([['Aiko', 'That is kind of you, but no.'], [them, 'Fair enough. Thank you for saying it nicely. Good night, you two.']]);
      if (i === 1) return saga.evening('clubNight', n, [[name(id), pick(['I was hoping you would say that.', 'Good. I had already told my feet.', 'I would have been very brave about it. But good.'])], ['Aiko', 'I came here with you.'], ['Narrator', 'The slow song lasts exactly long enough.']], () => { trackNightlife('dances'); bonds.small(id, 3, 2, 3); keep(); }, () => {}, { card: 'Low Tide', title: 'One more song' });
      saga.evening('clubStranger', s, [[them, prior ? 'I am glad we ran into each other again. Shall we pick up where the last song left off?' : about], ['Aiko', pick(['Then tonight you are only here to dance.', 'You are doing fine. Left. Your other left.'])], [them, 'I had forgotten that being out could feel like this.']], () => {
        story.choose(them + ' stops, a little out of breath. "I would like to kiss you. It is all right if the answer is no."', ['Kiss ' + them, 'Thank you for the dance', 'Exchange contact details'], (k) => {
          if (k === 1) { story.play([['Aiko', 'Thank you for the dance. That is all it was, and it was lovely.'], [them, 'It really was. Get home safe.']]); trackNightlife('dances', who); met(who,'dance'); if (mine(id)) bonds.small(id, 2, 1, 0); return; }
          if (k === 2) { const all=save.strangerBonds||(save.strangerBonds={}), b=all[who]||(all[who]={affinity:0,meetings:0,contact:false,history:[]}); b.contact=true; story.play([['Aiko', 'Would you like to keep in touch?'], [them, 'I would. Next time, we will not have to pretend we are strangers.']], { done: () => { trackNightlife('dances', who); met(who, 'contact'); say('📱 ' + them + ' is in your contacts: Together, A night out, Meet a familiar face.', 4); } }); return; }
          saga.evening('clubKiss', s, [[them, 'Really? All right. Hello.'], ['Narrator', 'It is quick, and warm, and tastes of oranges. Then the song changes.'], [them, 'Good night, Aiko. That is my best Tuesday in years.']], () => { trackNightlife('kisses', who); met(who, 'kiss'); seen(who, 'kiss', (o) => o === id, true); }, () => {}, { card: 'Low Tide', title: 'A stranger called ' + them });
        });
      }, () => {}, { card: 'Low Tide', title: them });
    });
  }
  const met = (who, kind = 'dance') => {
    const m = save.met || (save.met = {}); m[who] = (m[who] || 0) + 1;
    const all=save.strangerBonds||(save.strangerBonds={}), b=all[who]||(all[who]={affinity:0,meetings:0,contact:false,history:[]});
    b.meetings=(b.meetings||0)+1; b.affinity=Math.min(100,(b.affinity||0)+(kind==='kiss'?7:kind==='contact'?5:3));
    b.lastKind=kind; b.lastDay=day(); b.history=b.history||[]; b.history.unshift({kind,day:b.lastDay}); b.history.length=Math.min(8,b.history.length);
    keep();
  };

  /* ---------- what they are to each other ---------- */
  const hurt = (id) => !!(us[id] && us[id].hurt);
  /* a kiss somebody saw. visible(id): was this person close enough to see it */
  function seen(other, kind, visible, club) {
    if (kind !== 'kiss' || AGE.minor) return; const p = partner();
    for (const id of Object.keys(us)) if (id !== other && us[id].deal === 'open' && id !== p && visible(id)) { of(id).told = other; }
    if (!p || p === other || !open(p) || hurt(p)) return; const saw = visible(p); if (!saw && Math.random() > (club ? .5 : .35)) { of(p).secret = other; keep(); return; }
    of(p).hurt = { by: other, saw, day: day() }; life.remember(p, 'hurt'); bonds.small(p, -10, 0, -4); add(p, -6); say(name(p) + (saw ? ' saw that.' : ' has heard about that kiss.') + ' You should talk.', 4); keep();
  }
  const whoIs = (id) => (STRANGERS[id] ? STRANGERS[id].name : name(id));
  function mend(id, n) {
    const h = of(id).hurt, v = voice(id), over = (memory) => { of(id).hurt = null; life.remember(id, memory); keep(); };
    story.play([[name(id), v.hurt], [name(id), h.saw ? 'It was ' + whoIs(h.by) + '. I was standing right there.' : 'It was ' + whoIs(h.by) + ', if the harbour gossip is right.']], { done: () => story.choose('What do you say?', ['I am sorry. I want it to be only us', 'I would like us both to be free', 'I think we should be friends'], (i) => {
      if (i === 0) return saga.romance('hands', n, [['Aiko', 'I am sorry. I gave you my word, and I was careless with it. It is you I want.'], [name(id), v.mend]], () => { over('mended'); bonds.small(id, 8, 2, 2); add(id, 4); }, () => { over('mended'); bonds.small(id, 4, 1, 0); });
      if (i === 1) return EASY.has(bonds.temper(id)) ? story.play([['Aiko', 'I care about you. I also do not think I can promise to be only yours.'], [name(id), v.open]], { done: () => { over('pact'); save.partner = null; of(id).deal = 'open'; keep(); say('You and ' + name(id) + ' are close, and both free.', 3.5); } })
        : story.play([['Aiko', 'I care about you. I also do not think I can promise to be only yours.'], [name(id), v.open]], { done: () => story.choose(name(id) + ' waits.', ['Then only you. I mean it', 'Then let us be friends'], (k) => (k ? part(id, over) : story.play([['Aiko', 'Then only you. I would rather keep this than anything I would find out there.'], [name(id), v.mend]], { done: () => { over('mended'); bonds.small(id, 4, 2, 0); } }))) });
      part(id, over);
    }) });
  }
  /* saying it before anybody else does */
  function admit(id, n) {
    const by = whoIs(of(id).secret), v = voice(id); of(id).secret = null; story.play([['Aiko', 'I have to tell you something. I kissed ' + by + '. You did not know, and I could not stand that.'], [name(id), v.hurt.split('. ').length > 1 ? 'Thank you for telling me yourself. It stings. It would have stung a great deal more from somebody else.' : v.mend]], { done: () => story.choose(name(id) + ' waits for the rest.', ['It is you I want', 'Just listen'], (i) => saga.romance(i ? 'sit' : 'hug', n, i ? [['Narrator', 'You do not explain. You listen, until everything has been said.'], [name(id), v.mend]] : [['Aiko', 'It is you I want. I should have started with that.'], [name(id), v.mend]], () => { life.remember(id, 'admitted'); bonds.small(id, 3, 2, 0); keep(); }, () => {})) });
  }
  function part(id, over) { story.play([['Aiko', 'You deserve somebody who is sure. I think that makes us friends.'], [name(id), 'It hurts. It will hurt less by spring. Thank you for not leaving me to guess.']], { done: () => { save.partner = null; of(id).deal = null; over('pact'); add(id, -15); } }); }
  /* talking about it, before anything goes wrong */
  function talk(id, n) {
    const o = of(id), v = voice(id), name_ = name(id), opts = [], again = () => talk(id, n);
    const next = TOPICS[o.topics % TOPICS.length]; opts.push([next[0], () => saga.romance('sit', n, [['Aiko', next[0]], [name_, next[1][bonds.temper(id)] || next[1].warm], ['Aiko', next[2]]], () => { o.topics++; reward(id, 'mattered', 3, 6); }, () => {})]);
    if (!partner() && love(id) >= at(60)) {
      opts.push(['Only each other', () => { of(id).deal = null; x.dates().us(id, n); }]);
      if (o.deal !== 'open') opts.push(['Close, and both of us free', () => { if (EASY.has(bonds.temper(id))) return story.play([['Aiko', 'I like this. I like you. I do not want to promise more than I can keep. Could we be close, and both be free?'], [name_, v.open]], { done: () => { o.deal = 'open'; life.remember(id, 'pact'); bonds.small(id, 6, 3, 0); keep(); say('You and ' + name_ + ' are close, and both free.', 3.5); } }); story.play([['Aiko', 'Could we be close, and both be free to see other people?'], [name_, v.open], ['Aiko', 'Thank you for telling me straight.']], { done: () => bonds.small(id, 3, 1, 0) }); }]);
      if (!o.free) opts.push(['No names for it yet', () => story.play([['Aiko', 'I do not know what to call us yet. Is that all right?'], [name_, v.free]], { done: () => { o.free = 1; bonds.small(id, 4, 2, 0); keep(); } })]);
    }
    if (o.secret) opts.unshift(['I have to tell you something', () => admit(id, n)]);
    if (mine(id)) opts.push(['How are we doing?', () => story.play([['Aiko', 'How are we doing, you and I? Honestly.'], [name_, bonds.of(id).trust >= 60 ? 'Honestly? I sleep well. I did not use to.' : 'Good. I think good. I would like more evenings, and fewer monsters.']], { done: () => reward(id, 'mattered', 2, 4) })]);
    opts.push([o.slow ? 'I do not mind if you kiss me first' : 'Can we take things slowly?', () => { o.slow = !o.slow; keep(); story.play(o.slow ? [['Aiko', 'Can we take things slowly? I would like to be the one who leans in first.'], [name_, v.slow]] : [['Aiko', 'You know, I would not mind at all if you kissed me first.'], [name_, pick(['Noted. Underlined, even.', 'I will try to pick my moment.'])]]); }]);
    opts.push(['Never mind', () => {}]); story.choose('You and ' + name_ + (label(id) ? ': ' + label(id) + '.' : '.') + ' What would you like to talk about?', opts.map((a) => a[0]), (i) => opts[i][1]()); return again;
  }
  const label = (id) => (AGE.minor || !open(id) ? '' : hurt(id) ? 'something needs saying' : mine(id) ? 'only each other' : us[id] && us[id].deal === 'open' ? 'close, and both free' : '');
  /* someone with an open agreement heard about it, and says so once, without a grudge */
  function told(id) { const o = us[id]; if (!o || !o.told) return null; const by = whoIs(o.told); o.told = null; keep(); return [[name(id), 'I saw you and ' + by + '. We said that was all right, and it is. Was it a good kiss?'], ['Aiko', 'You are impossible.'], [name(id), 'That is a yes, then.']]; }

  /* the page of things to do together */
  function menu(id, n, back) {
    const again = () => menu(id, n, back), d = x.dates(), opts = [];
    if (hurt(id)) return mend(id, n);
    if (d.on(id)) opts.push(['🌹 Go on a date', () => d.ask(id, n)]);
    opts.push(['🏠 An evening at home', () => home(id, n, again)], ['🪩 A night out', () => out(id, n, again)]);
    if (x.offers().can(id)) opts.push(['✦ Evenings they would pay for', () => x.offers().browse(id, n, again)]);
    opts.push(['💬 Talk about us', () => talk(id, n)]); if (d.on(id) && (mine(id) || (!partner() && love(id) >= at(60)))) opts.push([mine(id) ? '♥ ' + d.label(id) : '♥ Be together', () => d.us(id, n)]);
    opts.push(['Back', back]); story.choose('You and ' + name(id) + (label(id) ? ': ' + label(id) : ''), opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  /* an ending from "the hidden letters" becomes the real agreement */
  function settle(id, kind) { const o = of(id); if (kind === 'slow') { o.slow = true; keep(); return true; } if (!EASY.has(bonds.temper(id))) return false; if (mine(id)) save.partner = null; o.deal = 'open'; life.remember(id, 'pact'); keep(); return true; }
  return { closing, menu, home, out, talk, mend, hurt, seen, told, settle, spend, line: (id, k) => voice(id)[k], deal: label, slow: (id) => !!(us[id] && us[id].slow) };
}
