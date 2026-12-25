/* "More intimate moments": small romantic scenes, talks and one longer story, for adult players only. Every character is an adult, every
   scene stops at kissing and holding, and either person can say no or stop. It uses the real affection, trust and agreements
   (bonds.js, together.js), so what happens here is remembered everywhere else. */
import { AGE, CONF } from './conf.js';
import { person } from './party.js';
import { STRANGERS } from './rooms.js';
import { OUTFITS } from './shop.js';

const pick = (a) => a[Math.floor(Math.random() * a.length)];
/* what each kind of person answers; whoever is missing speaks like "warm" */
const YES = {
  sit: { shy: 'You can. I was hoping you would ask. I moved over ten minutes ago.', reserved: 'There is room. There was always room.', warm: 'Of course. Come here, you look cold.', playful: 'Only if you share the good half of the bench.', bold: 'Closer than that. There.' },
  lap: { shy: 'On my... yes. Yes, of course. I will just sit very, very still.', reserved: 'There is a whole bench. ...No, stay. This is better.', warm: 'Come here, then. You weigh nothing, and I have been cold all day.', playful: 'This seat is taken? It is now. By you. Excellent.', bold: 'I was wondering when you would stop pretending to look for a chair.' },
  neck: { shy: 'Yes. Slowly, please. I am ticklish and I would like to stay dignified.', reserved: 'Yes. A gentle one.', warm: 'Yes, love. You never have to be nervous with me.', playful: 'Yes, but if I laugh, that is a compliment.', bold: 'Yes. Take your time.' },
  long: { shy: 'Yes. Please do not ask me anything afterwards. I will not have any words.', reserved: 'Yes. We can take our time.', warm: 'You may. I have nowhere better to be, ever.', playful: 'A little longer? How much longer? Never mind. Yes.', bold: 'I thought you would never ask.' },
  blanket: { shy: 'Is it all right if I hide my hands in it too? They are freezing.', reserved: 'You bring a blanket everywhere. I have stopped finding it strange.', warm: 'Only if you take the bigger half.', playful: 'One blanket. Two of us. This is how wars start.', bold: 'Come on, then. Bring the blanket and stop shivering at me.' },
  spin: { shy: 'I counted the steps last night. In my kitchen. With a broom.', reserved: 'Take my hand. Turn when I lift it.', warm: 'Slowly the first time. We can always do it again.', playful: 'If we fall over, we say it was planned.', bold: 'Hold on. I turn fast.' },
  close: { shy: 'Yes. If I step on you, please pretend it was the music.', reserved: 'Yes, as long as we both like the pace.', warm: 'I would like that. Listen, they are playing the slow one.', playful: 'Closer? Now I have to remember my feet and my face.', bold: 'Now you are talking.' },
  play: { shy: 'I will clap. I am very good at clapping. All right, one move.', reserved: 'I do not do silly dances. This is a serious dance.', warm: 'Oh, I have been saving my best move for years. Stand back.', playful: 'Finally. I have trained for this my whole life.', bold: 'You first. Then watch how it is done.' },
  kiss: { shy: 'Then... let us stay here a little longer. If that is all right.', reserved: 'Stay. Just as we are.', warm: 'Then let us stay here a little longer.', playful: 'Good, because I have lost all feeling in my knees.', bold: 'Then do not go anywhere.' },
  bed: { shy: 'Breakfast. Together. I will make the toast, and you may be honest about it.', reserved: 'Something ordinary. We do not need to make every moment extraordinary.', warm: 'Sleep late. Then market, and those pears you like.', playful: 'Nothing useful. I forbid it.', bold: 'Wake up next to you. The rest we make up as we go.' },
  public: { shy: 'Here? Where people are? ...Yes. All right. Yes.', reserved: 'I do not mind who sees.', warm: 'Not at all. I am happy to be seen with you.', playful: 'Mind? I want to charge for tickets.', bold: 'Let them look.' },
  after: { shy: 'I keep smiling at the kettle. I think it is embarrassed for me. How are you feeling?', reserved: 'I slept well. That is not usual. How are you?', warm: 'Good morning. Eat something first, and then tell me how you are.', playful: 'I had a very good evening and I have told only two people. How are you?', bold: 'I would do all of that again. You?' }
};
/* four questions about the past, answered by each kind of person in their own way */
const PAST = [
  ['What was your first real crush like?', { shy: 'I wrote them a letter. Eleven drafts. Then I posted it into my own drawer, where it still is.', reserved: 'I said nothing for a year. They married a baker. I still buy the bread.', warm: 'I mistook a grand gesture for kindness. Being listened to matters more. I know that now.', playful: 'I fell off a roof trying to impress them. They laughed. I thought: worth it.', bold: 'I told them on the first day. They said no on the first day. Very efficient.' }],
  ['Have you ever kept a relationship secret?', { shy: 'Once. I am so bad at it that everybody knew except the two of us.', reserved: 'Once. It made every ordinary day complicated. I would rather be honest now.', warm: 'Yes, and I hated it. I like to say people\'s names out loud when I am proud of them.', playful: 'For a week. Then I sang about it in the bath, with the window open.', bold: 'Never again. If I am with you, the whole harbour will hear about it.' }],
  ['What did you learn from your hardest goodbye?', { shy: 'That I can survive one. I did not know that before.', reserved: 'That missing someone does not mean it was right. I try to remember both.', warm: 'That you can love a person and still pack them a lunch for the road.', playful: 'That I make jokes when I am sad. So if I am very funny, please check on me.', bold: 'That I leave too fast. I have been practising staying.' }],
  ['What would you want our future to feel like?', { shy: 'Like a room where I do not have to knock.', reserved: 'Safe enough to be honest. That would be plenty.', warm: 'Like a long table and a late lunch.', playful: 'Like the bit just before the punchline. All the time.', bold: 'Like jumping, and knowing exactly who is holding the rope.' }]
];
const DETAIL = ['the way you wear that coat', 'your hair today', 'that look you get when you are thinking', 'the colours you have on'];
const MADE = { sleepwear: 5, midnight: 6, kimono: 7, silkrobe: 8, jumpsuit: 4 };

export function createIntimacy(x) {
  const { save, story, say, saga, life, bonds, keep, add, wearing, wear, figure } = x, together = x.together, love = (id) => (save.lovers || {})[id] || 0;
  const bag = (key, id) => { const all = save[key] || (save[key] = {}); return all[id] || (all[id] = {}); }, prefs = (id) => (save.romancePreferences || {})[id] || {};
  const at = (n) => Math.round(n * CONF.romanceNeed), voice = (id, k) => YES[k][bonds.temper(id)] || YES[k].warm, partner = (id) => save.partner === id;
  const agreement = (id) => (partner(id) ? 'exclusive' : ((save.us || {})[id] || {}).deal === 'open' ? 'open' : 'undecided');
  /* the first time each day brings you closer; more of the same is only for pleasure */
  function note(id, key, gain) { const first = !life.knows(id, key), [l, t, f, s] = gain || [2, 2, 2, 1]; life.remember(id, key); if (first) { add(id, l); bonds.small(id, t, f, s); } keep(); }
  function play(id, n, kind, lines, key, gain, seen, then) {
    if (AGE.minor || !n || !n.g || !n.g.visible) return;
    saga.romance(kind, n, lines, () => { note(id, key, gain); if (seen) life.witnessed(id, seen, figure); if (then) then(); }, () => say('You stop there. ' + person(id).name + ' does not mind at all.', 3));
  }
  const talk = (id, lines, key, gain, then) => story.play(lines, { scene: true, done: () => { note(id, key, gain || [1, 2, 2, 0]); if (then) then(); } });
  /* somebody else who really is close by, to walk in at the wrong moment */
  const passer = (id, n) => { const near = Object.keys(save.lovers || {}).filter((o) => o !== id && bonds.allowed(o)).map((o) => [o, figure(o)]).filter(([, f]) => f && f.g.visible && f.g.position.distanceTo(n.g.position) < 25); return near.length ? pick(near)[0] : null; };

  /* the pages: [what it is called, [[label, what it takes: a wheel action or an affection number, what happens]]] */
  function pages(id, n) {
    const name = person(id).name;
    return [
      ['💗 Close moments', [
        ['A lingering, unhurried kiss', 'longkiss', () => play(id, n, bonds.ready(id, 'deepkiss') ? 'deepkiss' : 'longkiss', [['Aiko', 'May I kiss you for a little longer?'], [name, voice(id, 'long')], ['Narrator', 'You share a lingering kiss, pause to smile, and stay close.']], 'lingering-kiss', [4, 2, 1, 4], 'kiss')],
        ['A more expressive romantic moment', 'kiss', () => play(id, n, 'kiss', [['Narrator', 'A warm smile, a soft breath, and a pause that says most of it.'], ['Aiko', 'I like being this close to you.'], [name, voice(id, 'kiss')]], 'expressive-romance', [4, 2, 1, 3], 'kiss')],
        ['Tender neck-side kiss', 'neckkiss', () => play(id, n, 'neck', [['Aiko', 'Would a kiss here be all right?'], [name, voice(id, 'neck')], ['Narrator', 'A brief, affectionate kiss just below the ear. Then you both pause, and smile.']], 'neck-kiss', [3, 2, 1, 3])],
        ['Sit close together', 'sit', () => play(id, n, 'lapSit', [['Aiko', 'May I sit close?'], [name, voice(id, 'sit')], ['Narrator', 'You settle beside each other and share a quiet moment.']], 'lap-sitting-romance', [3, 3, 2, 1], 'cuddle')],
        ['Sit on their lap', 'lapsit', () => play(id, n, 'onLap', [['Aiko', 'Is this seat taken?'], [name, voice(id, 'lap')], ['Narrator', 'She sits across their knees, one arm around their shoulders, and the evening gets a good deal warmer.']], 'lapsit', [4, 3, 3, 2], 'lapsit')],
        ['Cuddle under a blanket', 'blanket', () => play(id, n, 'blanket', [['Aiko', 'There is room under the blanket. Want to share?'], [name, voice(id, 'blanket')], ['Narrator', 'You sit under one blanket, warm and in no hurry.']], 'blanket-cuddle', [3, 3, 2, 1], 'blanket')],
        ['Pillow-talk & tomorrow plans', 55, () => saga.evening('homeTalk', n, [['Narrator', 'You settle against the pillows, and the room goes quiet around you.'], ['Aiko', 'What is one thing you want us to do tomorrow?'], [name, voice(id, 'bed')], ['Aiko', pick(['Then that is the plan. I will put it in the journal.', 'Deal. No monsters before lunch.'])]], () => note(id, 'pillow-talk', [3, 4, 3, 1]), () => {}, { card: 'At home with ' + name, title: 'Tomorrow' })]
      ]],
      ['💃 Dances & surprises', [
        ['Practise a partner spin', 'dance', () => play(id, n, 'partnerSpin', [['Aiko', 'Show me that turn again?'], [name, voice(id, 'spin')], ['Narrator', 'One hand goes up, she turns underneath it, and nobody falls over. You do it again, laughing.']], 'partner-spin', [3, 2, 2, 2], 'closedance')],
        ['Close rhythmic dance', 'closedance', () => play(id, n, 'closeDance', [['Aiko', 'Shall we dance a little closer?'], [name, voice(id, 'close')], ['Narrator', 'You find the same rhythm without looking for it.']], 'close-dance', [4, 2, 2, 3], 'closedance')],
        ['A playful dance, just for two', 'closedance', () => play(id, n, 'playDance', [['Aiko', 'I have been working on a very silly dance. You are the only audience I trust.'], [name, voice(id, 'play')], ['Narrator', 'There is pointing. There is a fishing rod that is not there. By the end you are both laughing too hard to stand up straight.']], 'playful-dance', [4, 2, 3, 2])],
        ['Slow dance, then onto their lap', 'lapsit', () => play(id, n, 'waist', [['Aiko', 'One slow song. The whole song. No escaping early.'], [name, voice(id, 'close')], ['Aiko', 'My feet have given up. Sit down, I have an idea.']], 'close-dance', [3, 2, 2, 2], 'closedance', () => play(id, n, 'onLap', [[name, voice(id, 'lap')], ['Aiko', 'Best seat on the island.'], ['Narrator', 'The music goes on without them.']], 'lapsit', [3, 3, 2, 2], 'lapsit'))],
        ['Let them plan a surprise', 45, () => surprise(id, n)]
      ]],
      ['💬 Talk it through', [
        ['Talk about romantic preferences', 25, () => ask(id, 'What would you like to discuss?', [
          ['Favourite affectionate gestures', 'What little gestures make you feel loved?', { shy: 'When you stand on the windy side.', reserved: 'A hand on my back when the room is loud.', warm: 'Thoughtful touches, and time that is not in a hurry.', playful: 'When you steal my hat. It means you were near my hat.', bold: 'When you pull me in by the collar.' }],
          ['Romantic daydreams', 'What would your perfect romantic evening look like?', { shy: 'Rain outside, a lamp, and both of us reading different books.', reserved: 'Somewhere quiet, with no pressure and a good view of the door.', warm: 'I cook. You taste. We never get to the table.', playful: 'We get lost on purpose and find a place with terrible music.', bold: 'A rooftop, a storm coming, and you.' }],
          ['Personal boundaries', 'What boundaries help you feel safe?', { shy: 'Ask first. I will almost always say yes, but let me say it.', reserved: 'If I step back, let me. I always come back.', warm: 'Honesty, patience, and being able to say no without a long face.', playful: 'If I stop joking, stop. That is my no.', bold: 'Say it straight. No hints, no tests.' }]
        ], 'romantic-preferences')],
        ['Build our relationship profile', 30, () => profile(id)],
        ['A story from their past', 30, () => past(id)],
        ['Secret messages & hidden flirting', 40, () => messages(id)],
        ['A rumour in the village', 40, () => rumour(id, n)],
        ['Apologise & reconcile', 0, () => sorry(id, n)]
      ]],
      ['🌅 Little everyday scenes', [
        ['Choose sleepwear together', 40, () => sleepwear(id)],
        ['React to their outfit', 15, () => { const w = wearing && wearing(), mine = w && OUTFITS[w] ? OUTFITS[w][0].toLowerCase() : null, playful = prefs(id).affection === 'playful'; talk(id, [['Aiko', 'I have been meaning to say: ' + pick(DETAIL) + '. It suits you. You look wonderful.'], [name, playful ? 'You are trying to make me blush. It is working.' : 'You noticed. I hoped you might.'], ...(mine ? [[name, 'And that ' + mine + ' did not go unnoticed either.']] : [])], 'outfit-compliment'); }],
        ['Show affection in public', 25, () => { const shy = prefs(id).privacy; play(id, n, 'hands', [['Aiko', 'Would you mind if I held your hand here?'], [name, shy ? 'We said we would keep things to ourselves. ...A hand is all right. A hand is lovely, in fact.' : voice(id, 'public')], ['Narrator', 'Somebody across the square notices, and pretends very badly that they did not.']], 'public-affection', [2, 3, 2, 1], 'publicAffection'); }],
        ['Unexpected interruption', 35, () => { const who = passer(id, n), them = who ? person(who).name : 'A neighbour'; talk(id, [['Narrator', 'You are just about to say something important when somebody comes round the corner.'], [them, pick(['Oh! I was never here. You never saw me. Carry on.', 'Has either of you seen a ladder? No? I will come back. In an hour. Or tomorrow.', 'Am I interrupting? I am interrupting. I am leaving. I am still talking.'])], [name, 'We can continue later. I would rather not rush this.'], ['Aiko', 'Of course. We will find another moment.']], 'romance-interruption'); }],
        ['Morning-after conversation', 60, () => { const stayed = (((save.us || {})[id] || {}).nights || 0) > 0; talk(id, [['Narrator', stayed ? 'Morning light reaches the kitchen. There are two cups on the table.' : 'The morning after a long evening together. The village is only just waking up.'], [name, voice(id, 'after')], ['Aiko', 'Good. Really good. And I am glad we can talk about it like this.']], 'morning-after-talk', [2, 4, 3, 1]); }]
      ]],
      ['📜 A story: the hidden letters', [['', 45, () => affair(id, n)]]]
    ];
  }

  /* ask one of a few questions, answered in their own voice */
  function ask(id, question, list, key) { story.choose(question, [...list.map((q) => q[0]), 'Back'], (i) => { const q = list[i]; if (q) talk(id, [['Aiko', q[1]], [person(id).name, q[2][bonds.temper(id)] || q[2].warm], ['Aiko', pick(['I will remember that.', 'Thank you for telling me.', 'Good. Now I know.'])]], key); }); }
  /* what the two of you have agreed you like. It changes what they suggest and how they answer */
  function profile(id) {
    const p = prefs(id), name = person(id).name, now = [p.affection, p.dates && p.dates + ' dates', p.askFirst && 'always asks first', p.privacy && 'keeps it private'].filter(Boolean).join(' · ');
    const list = [['affection', 'gentle', 'Gentle and reassuring affection', 'I like knowing you will be gentle and patient.'], ['affection', 'playful', 'Playful and spontaneous affection', 'I like when we can laugh and surprise each other.'], ['dates', 'quiet', 'Quiet and private dates', 'A quiet evening together is my favourite.'], ['dates', 'social', 'Lively and social dates', 'I love going out and meeting people with you.'], ['askFirst', true, 'Always ask before a new kind of touch', 'I will always check in. Your comfort matters.'], ['privacy', true, 'Keep private moments private', 'I will respect what we choose to keep between us.']];
    const on = (o) => p[o[0]] === o[1];
    story.choose((now ? 'You and ' + name + ' so far: ' + now + '. ' : '') + 'What makes this relationship feel right to you?', [...list.map((o) => o[2] + (on(o) ? ' ✔' : '')), 'Back'], (i) => {
      const o = list[i]; if (!o) return; const mine = bag('romancePreferences', id), off = on(o) && o[1] === true; if (off) delete mine[o[0]]; else mine[o[0]] = o[1]; mine.updated = Date.now(); keep();
      talk(id, off ? [['Aiko', 'We do not need that rule any more, do you think?'], [name, 'No. I think we are past that. Thank you for asking, though.']] : [['Aiko', 'I want us to understand what feels good for both of us.'], [name, o[3]]], 'romantic-preferences');
    });
  }
  function past(id) {
    const h = bag('companionHistories', id), name = person(id).name, next = h.chapter || 0, tell = (i) => talk(id, [['Aiko', PAST[i][0]], [name, PAST[i][1][bonds.temper(id)] || PAST[i][1].warm], ['Aiko', pick(['Thank you for telling me that.', 'I like knowing where you have been.', 'I am glad you ended up here.'])]], 'companion-history', [3, 4, 4, 1], () => { if (i === next) { h.chapter = next + 1; keep(); if (h.chapter === PAST.length) say(name + ' has told you everything they wanted to tell. Ask again any time.', 4); } });
    if (next < PAST.length) return tell(next);
    story.choose(name + ' leans back. "Which one do you want to hear again?"', [...PAST.map((p) => p[0]), 'Back'], (i) => { if (PAST[i]) tell(i); });
  }
  /* somebody is talking about a job they once had. It is about privacy and not judging; nobody owes anybody the details */
  function rumour(id, n) {
    const d = bag('relationshipDrama', id), name = person(id).name, small = (t) => bonds.small(id, t, 2, 0);
    if (d.rumour === 'told') return play(id, n, 'sit', [[name, 'People have found something new to talk about. A goat, I believe.'], ['Aiko', 'And you? Are you all right with it now?'], [name, 'I am. You asked me, not the village. That was the whole difference.']], 'past-work-supported', [1, 2, 2, 0]);
    story.play([['Narrator', 'Two people at the well stop talking when Aiko comes closer. She has heard enough: it is about ' + name + ', and work ' + name + ' once did in the late-night clubs across the harbour.']], { done: () => story.choose('It is about ' + name + '\'s past. What do you do?', ['Ask privately and listen without judgement', 'Respect their privacy and say nothing', 'Tell the well to mind its own bucket', 'Pass the rumour on'], (i) => {
      if (i === 3) { small(-12); return talk(id, [[name, 'You turned something personal into gossip. I heard it from the baker.'], ['Aiko', 'That was wrong of me. I am sorry.'], [name, 'I need some space. Not for ever. Today.']], 'rumour-betrayal', [0, 0, 0, 0]); }
      if (i === 2) return talk(id, [['Aiko', 'If you want to know something about ' + name + ', ask ' + name + '. If you do not dare to, it is not your business.'], [name, 'I was behind the bread stall. I heard all of that. Thank you.']], 'rumour-privacy', [3, 5, 2, 1]);
      if (i === 1) return talk(id, [[name, 'You heard. I can see that you heard. And you have not asked.'], ['Aiko', 'It is yours to tell. Or not.'], [name, 'Then one day I will. Thank you for not making it today.']], 'rumour-privacy', [2, 4, 2, 0]);
      saga.romance('sit', n, [['Aiko', 'I heard something at the well. I would rather ask you than guess. And you do not have to answer.'], [name, 'It is true. We were in debt, and dancing for strangers paid better than fishing nets. I was grown, I chose it, and I stopped when I wanted to.'], [name, 'I am not ashamed of it. I am only tired of other people telling it.']], () => story.choose(name + ' looks at you, and waits.', ['Thank them for trusting you', 'Ask what would help', 'Say you wish it were not true'], (k) => {
        small([7, 7, -12][k]); if (k < 2) { d.rumour = 'told'; keep(); }
        talk(id, [[['Aiko', 'Thank you for telling me. It does not change who I see when I look at you.'], [name, 'I wanted to be heard, not judged. That is exactly what this was.']], [['Aiko', 'What would help? Do you want me to say something, or nothing at all?'], [name, 'Nothing at all. Only walk through the market with me tomorrow, as always.']], [['Aiko', 'I wish it were not true.'], [name, 'I hoped you would see me, not a rumour. Give me a little time.']]][k], k === 2 ? 'past-work-judged' : 'past-work-supported', [k === 2 ? 0 : 3, 0, 2, 0]);
      }), () => say('You let it rest. ' + name + ' nods.', 3));
    }) });
  }
  function messages(id) {
    const name = person(id).name, deal = agreement(id);
    story.choose('A private message lights up ' + name + '\'s phone.', ['Read it together', 'Ask who sent it', 'Respect their privacy', 'Admit you hid a flirtatious message of your own'], (i) => {
      bag('relationshipDrama', id).secretMessageChoice = ['shared', 'asked', 'respected', 'admitted'][i]; const hurt = i === 3 && deal === 'exclusive'; if (hurt) bonds.small(id, -8, 0, -2);
      const lines = [[['Aiko', 'Can we read it together?'], [name, 'It is my sister, asking whether you are real. I will send her a picture.']], [['Aiko', 'Who sent this message?'], [name, 'Somebody I used to know. I told them about you. That is the reply. See for yourself.']], [['Aiko', 'Your phone. I did not look.'], [name, 'I know. I saw you not looking. I appreciate that.']],
        [['Aiko', 'I should tell you honestly: somebody sent me something flirtatious, and I hid it.'], [name, deal === 'exclusive' ? 'I am hurt that you hid it after we agreed it was only us. I am also glad I heard it from you.' : deal === 'open' ? 'Thank you for being honest. Our one rule is that we tell each other. You just did.' : 'Thank you for telling me. Perhaps it is time we said what we both expect.']]][i];
      talk(id, lines, 'secret-message', hurt ? [0, 0, 1, 0] : [1, 3, 2, 0], i === 3 && deal === 'undecided' ? () => together.talk(id, figure(id)) : null);
    });
  }
  function sorry(id, n) {
    const name = person(id).name; if (together.hurt(id)) return together.mend(id, n);
    story.choose('How will you try to repair things with ' + name + '?', ['Offer a sincere apology', 'Listen without defending yourself', 'Agree on clearer boundaries'], (i) => {
      const d = bag('relationshipDrama', id), low = bonds.of(id).trust < 40; d.reconciliation = ['apology', 'listening', 'boundaries'][i];
      play(id, n, i === 1 ? 'sit' : 'hands', [['Aiko', ['I am sorry. I should have been more thoughtful.', 'I want to hear how this felt for you. I will not interrupt.', 'Let us agree on boundaries we both understand.'][i]], [name, ['Thank you for saying that.', 'That is what I needed most.', 'We can work on this together.'][i]]], 'reconciliation', low ? [2, 7, 2, 0] : [1, 3, 2, 0]);
    });
  }
  function sleepwear(id) {
    const name = person(id).name, has = (k) => (save.outfits || {})[k] || (save.level || 1) >= OUTFITS[k][1], looks = Object.keys(MADE).filter((k) => OUTFITS[k]);
    story.choose('Pick a comfortable evening look together.', [...looks.map((k) => (has(k) ? '' : '🔒 ') + OUTFITS[k][0] + (wearing && wearing() === k ? ' ✔' : '')), 'Keep what I am wearing'], (i) => {
      const k = looks[i], own = k && has(k); if (own && wear) wear(k);
      setTimeout(() => !(own && story.busy()) && talk(id, [['Aiko', !k ? 'Let us stay as we are.' : own ? 'The ' + OUTFITS[k][0].toLowerCase() + '. Cosy. What do you think?' : 'I would love the ' + OUTFITS[k][0].toLowerCase() + '. It is in the wardrobe shop, or free at level ' + OUTFITS[k][1] + '.'], [name, own ? { shy: 'I think you look like the end of a very good day.', reserved: 'It suits you. So does being at home.', warm: 'Oh, that is lovely. Come and sit down.', playful: 'Now I feel overdressed, and I am wearing one sock.', bold: 'That one. Definitely that one.' }[bonds.temper(id)] || 'That suits you.' : 'Wear whatever makes you comfortable.']], 'sleepwear-choice'), own ? 900 : 0);
    });
  }
  /* they choose, from what you both like and what they are ready for: a real evening, not just a promise of one */
  function surprise(id, n) {
    const name = person(id).name, social = prefs(id).dates === 'social', done = life.knows(id, 'npc-initiated-romance'), v = love(id), can = [['homeStars', 45], ['homeDance', 40], ['rooftop', 20], ['clubNight', 25]].filter(([k, need]) => v >= at(need) && (social ? /roof|club/.test(k) : prefs(id).dates === 'quiet' ? /home/.test(k) : true)).map((c) => c[0]);
    if (done) return story.play([[name, 'Two surprises in one day? Then it is only a schedule. Ask me tomorrow.']]);
    story.play([[name, { shy: 'I planned something. It is small. It has a list. Will you come?', reserved: 'Get your coat. I will explain on the way. Or not.', warm: 'I planned a little surprise for us. No pressure. Your favourite drink is already in the basket.', playful: 'Close your eyes. No, do not, there are stairs. Just follow me.', bold: 'Tonight is mine. I have planned all of it. Say yes.' }[bonds.temper(id)] || 'I planned a little surprise for us.'], ['Aiko', 'You thought of this yourself? Yes. Lead the way.']], { done: () => {
      note(id, 'npc-initiated-romance', [3, 3, 2, 2]); const k = can.length ? pick(can) : null; if (k) together.spend(k, id, n); else play(id, n, 'waltz', [['Narrator', 'It is a lantern, a borrowed music box, and one slow dance.'], ['Aiko', 'It is perfect.']], 'dance', [2, 2, 1, 2]);
    } });
  }
  /* the longer story: somebody writes to Aiko in secret. Three evenings, real consequences, and an ending that stays */
  function affair(id, n) {
    const a = bag('affairStories', id), name = person(id).name, stage = a.stage || 0; a.choices = a.choices || [];
    if (!a.who) { const met = Object.keys(save.met || {}).filter((k) => STRANGERS[k]); a.who = pick(met.length ? met : Object.keys(STRANGERS)); }
    const them = STRANGERS[a.who].name, small = (t, s) => bonds.small(id, t, 1, s || 0);
    if (stage >= 3) return story.choose('The letters from ' + them + ': ' + { recommitted: 'you told ' + name + ' the truth and chose each other.', open: 'you told ' + name + ' the truth and agreed that you are both free.', apart: 'you decided to take things slowly for a while.', honest: 'it ended with an honest talk.' }[a.ending || 'honest'], ['Talk about us', 'Tell the story again from the start', 'Back'], (i) => { if (i === 0) together.talk(id, n); if (i === 1) { save.affairStories[id] = { stage: 0, choices: [], who: a.who }; keep(); affair(id, n); } });
    const done = (key) => { a.stage = stage + 1; note(id, key, [0, 0, 2, 0]); if (a.stage < 3) say('📜 The hidden letters: part ' + a.stage + ' of 3. The next part is waiting.', 4); };
    if (stage === 0) return story.play([['Narrator', 'There is a letter under the door of Aiko\'s house. Good paper. The ink smells of the harbour.'], [them, '"I keep thinking about the night boat, and about you. Meet me at the lighthouse? Nobody has to know."']], { done: () => story.choose('It is signed: ' + them + '. What do you do?', ['Tell ' + name, 'Reply with a clear boundary', 'Hide the letter'], (c) => {
      a.choices.push(c); a.hidden = c === 2; small([4, 2, 0][c]);
      story.play([[['Aiko', 'Somebody has written to me. I wanted you to hear it from me.'], [name, 'Thank you for trusting me with that. Let us decide together what is all right.']], [['Aiko', '"' + them + ', that was a lovely letter. The answer is no, and there is a person who should have been in your last sentence."'], ['Narrator', 'She posts it before she can make it any politer.']], [['Aiko', 'It is nothing. It is only a letter.'], ['Narrator', 'She puts it in the drawer, under the tea towels, where nobody hides things that are nothing.']]][c], { done: () => done('affair-story-0') });
    }) });
    if (stage === 1) return story.play([['Narrator', 'A second letter arrives. This time ' + name + ' is the one who picks it up from the mat.'], [name, a.hidden ? '"Thank you for not telling anyone about the first one." The first one, Aiko?' : 'It is from ' + them + ' again. Do you want to open it, or shall we make a boat out of it?']], { done: () => story.choose('How do you answer ' + name + '?', ['Show every letter', 'Explain honestly', 'Say there is nothing to tell'], (c) => {
      a.choices.push(c); small(c === 2 ? -9 : a.hidden ? 2 : 5, c === 2 ? -3 : 0); a.denied = c === 2;
      story.play([[['Aiko', 'Here. All of them. I should not have to be asked.'], [name, a.hidden ? 'That stings. It stings less than guessing would have.' : 'You kept nothing back. I noticed that.']], [['Aiko', 'I liked being written to. That is all it was, and I should have said it out loud.'], [name, 'I need honesty more than a perfect answer. That was honest.']], [['Aiko', 'There is nothing to tell.'], [name, 'Then I will not ask twice. But I did ask once.']]][c], { done: () => done('affair-story-1') });
    }) });
    story.play([['Narrator', 'The third letter is short.'], [them, '"I understand now. I am sorry I asked you to keep a secret. Be happy, Aiko."'], [name, a.denied ? 'So there was something to tell. I would like the truth now, all of it, and then I would like to know what we are.' : 'That is a decent letter. So. It leaves the two of us. What are we, Aiko?']], { done: () => story.choose('What happens next?', ['Only each other', 'Agree that we are both free', 'Take a little time'], (c) => {
      a.choices.push(c); if (a.denied) small(4);
      if (c === 0) { a.ending = 'recommitted'; done('affair-story-2'); return play(id, n, 'hug', [['Aiko', 'I do not want to drift into something we never said. It is you. I choose you.'], [name, 'Then let us choose each other clearly.']], 'reconciliation', [4, 6, 2, 2], 'hug', () => { if (!partner(id) && !save.partner) x.dates().us(id, n); }); }
      if (c === 1) { const yes = together.settle(id, 'open'); a.ending = yes ? 'open' : 'honest'; done('affair-story-2'); return story.play([['Aiko', 'I care about you, and I do not want to promise more than I can keep. Could we both be free, and honest about it?'], [name, together.line(id, 'open')], ...(yes ? [] : [['Aiko', 'Then thank you for telling me straight. I would rather know.']])], { done: () => { small(yes ? 5 : 2); if (yes) say('You and ' + name + ' are close, and both free.', 3.5); } }); }
      a.ending = 'apart'; together.settle(id, 'slow'); done('affair-story-2'); story.play([['Aiko', 'I would like a little time. Not away from you. Only slower.'], [name, together.line(id, 'slow')]], { done: () => small(3) });
    }) });
  }

  /* ---------- the menu: at most eight things at a time ---------- */
  const open = (id, need) => (typeof need === 'number' ? love(id) >= at(need) : bonds.ready(id, need)), lock = (id, need) => (typeof need === 'number' ? '♥' + at(need) : (([l, t]) => '♥' + l + (t && bonds.of(id).trust < t ? ', trust ' + t : ''))(bonds.need(id, need)));
  function menu(id, n, back) {
    if (AGE.minor || !n || !bonds.allowed(id)) return back && back(); const name = person(id).name;
    if (together.hurt(id)) return story.choose(name + ' is still hurt. Nothing else comes first.', ['Apologise & reconcile', 'Back'], (i) => (i ? back() : sorry(id, n)));
    const all = pages(id, n); all[4][0] = '📜 The hidden letters' + (((s) => (s >= 3 ? ' ✔' : s ? ' · part ' + (s + 1) + ' of 3' : ''))(((save.affairStories || {})[id] || {}).stage || 0)) + (open(id, 45) ? '' : ' 🔒 ' + lock(id, 45));
    story.choose('You and ' + name + '. What would feel nice?', [...all.map((p) => p[0]), 'Back'], (i) => {
      const p = all[i]; if (!p) return back(); const blocked = (o) => { say(name + ' needs ' + lock(id, o[1]) + ' for this. Talk, dance and spend time together first.', 3.5); };
      if (i === 4) { const o = p[1][0]; if (open(id, o[1])) return o[2](); blocked(o); return menu(id, n, back); }
      const show = () => story.choose(p[0] + ' with ' + name, [...p[1].map((o) => (open(id, o[1]) ? o[0] : '🔒 ' + o[0] + ' · ' + lock(id, o[1]))), 'Back'], (j) => { const o = p[1][j]; if (!o) return menu(id, n, back); if (open(id, o[1])) return o[2](); blocked(o); show(); }); show();
    });
  }

  /* ---------- they ask first, now and then ---------- */
  const next = {}; let wait = 210, still = 0;
  const ASKS = { shy: 'Um. If you are not busy. I would like to be not busy together.', reserved: 'You have a moment. So do I. That is rare.', warm: 'Come and sit with me a little? The day can spare you.', playful: 'You, me, ten minutes, no plan. Yes?', bold: 'I want you to myself for a bit. May I?' };
  function invite(dt, here, near) {
    /* somebody just asked something else, or a scene has only just ended: leave a little quiet first */
    still = story.busy() ? 0 : still + dt; if (AGE.minor || !CONF.romanceInvites || (wait -= dt) > 0 || still < 45) return; wait = 40; if (story.busy() || (x.occupied && x.occupied())) return;
    const ready = here.filter((id) => bonds.allowed(id) && love(id) >= at(70) && near(id) && (next[id] || 0) < Date.now() && !together.hurt(id) && !together.slow(id)); if (!ready.length) return;
    const id = pick(ready), name = person(id).name, n = figure(id), p = prefs(id); if (!n || !n.g.visible) return; wait = 200 + Math.random() * 160; next[id] = Date.now() + 9e5;
    const list = [['A quiet cuddle', 'cuddle', () => play(id, n, 'cuddle', [[name, 'Come here, if you would like.'], ['Aiko', 'I would.']], 'npc-initiated-romance', [2, 2, 2, 1], 'cuddle')], ['A close slow dance', 'closedance', () => play(id, n, 'waist', [[name, 'May I ask you for this dance?'], ['Aiko', 'Yes. Let us take it slowly.']], 'npc-initiated-romance', [2, 2, 1, 2], 'closedance')], ['Practise that spin', 'dance', () => play(id, n, 'partnerSpin', [[name, 'The turn. One more time. I nearly had it.'], ['Aiko', 'You had it. I was the one who fell over.']], 'npc-initiated-romance', [2, 2, 2, 1], 'closedance')], ['Just talk for a while', 'sit', () => play(id, n, 'sit', [[name, 'I wanted to hear how your day went.'], ['Aiko', 'Then sit with me. We have time.']], 'npc-initiated-romance', [2, 3, 2, 0])]].filter((o) => bonds.ready(id, o[1]));
    if (p.affection === 'playful') list.reverse(); story.choose(name + ' catches your eye. "' + (ASKS[bonds.temper(id)] || ASKS.warm) + '"', [...list.map((o) => o[0]), 'Maybe later'], (i) => { if (list[i]) return list[i][2](); story.play([[name, p.askFirst ? 'Of course. That is why I ask.' : 'Of course. Another time, then.']], { scene: true }); });
  }
  return { menu, invite };
}
