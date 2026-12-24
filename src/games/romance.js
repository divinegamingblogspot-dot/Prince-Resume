/* Companions you can talk to, flirt with, hug and kiss. Every character here is an adult.
   Affection (0-100) is kept per character; scenes stop at a kiss. */
import { makePerson, give3D, CAST, TALK, clearSpot } from './saga.js';
import { ROSTER, person } from './party.js';
import { createOffers } from './offers.js';
import { ZONES } from './realm.js';
import { FOLKS, FOLK_LINES } from './people.js';
import { createDates } from './dates.js';
import { AGE } from './conf.js';

/* id: [greetings, flirt line, their reply, kiss line, what they say after] */
export const LOVERS = {
  kael: [['I mapped a new trail this morning. Come see it sometime.', 'You look like you have been fighting. Sit, rest.'], 'So, ranger, do you track everyone this closely?', 'Only the ones I would hate to lose.', 'Come here. I have been patient all day.', 'That was worth every ruin I slept in.'],
  rin: [['I patched three scouts before breakfast. Your turn?', 'The bakery saved you a bun. I saved it from me.'], 'You always patch me up so gently.', 'Keep getting hurt and I will run out of excuses to hold your hand.', 'Stop talking, hero.', 'Right. I have forgotten what I was doing.'],
  vex: [['Do not stare. I am guarding, not sulking.', 'Your left side was open yesterday. Fix it.'], 'Admit it. You like having me around.', 'Tolerate. ...Fine. Very much tolerate.', 'If you tell anyone about this, we duel.', '...You may tell one person.'],
  taro: [['I lit every lantern on the east road.', 'Long day. The tea is still warm.'], 'Do you keep a lantern lit just for me?', 'Two, actually. In case one goes out.', 'May I?', 'I will be smiling at lanterns all night.'],
  nila: [['New rhythm! Clap on three.', 'My drum says you need a break.'], 'Play me something slow.', 'Careful. Slow songs make me honest.', 'This one has no drum in it.', 'My heart is keeping terrible time.'],
  bram: [['Fixed your gate. It was not yours. It is now.', 'Eat something. You are all elbows.'], 'Those arms could hold up a whole wall.', 'They would rather hold something that laughs back.', 'Gently, then.', 'Huh. I forgot to be tough.'],
  sora: [['The sea froze for a moment when you walked by.', 'I sharpen the blade so I do not have to use it.'], 'Is it cold up there on your comet?', 'Not lately.', 'Hold still. Some things should not be rushed.', 'Even the frost is blushing.'],
  ashen: [['I burned dinner. Gloriously.', 'Spar with me. Loser cooks.'], 'You run hot, do you know that?', 'Come closer and check.', 'No more teasing.', 'Now that is a fire I will not put out.'],
  lumi: [['I wrote four lines about the dawn. Three are good.', 'The lights in the sky asked about you.'], 'Sing something about me.', 'I already have. I was too shy to perform it.', 'This is the last verse.', 'I shall need a longer song.'],
  orin: [['The harbour is calm. So am I, mostly.', 'Stand behind me if the wind picks up.'], 'Do you ever let your guard down?', 'I am doing it right now.', 'Only if you are certain.', 'I have kept many oaths. This one is new.'],
  marisol: [['The tide is kind tonight. So am I.', 'A captain never admits she was waiting. I was not waiting.'], 'Is there room on your ship for one more?', 'There is room by the wheel. Right beside me.', 'Come here, sailor. That is an order.', 'Best treasure I ever brought aboard.'],
  kazan: [['I moved a boulder for you. You did not ask. Still.', 'Sit. The stone is warm from the sun.'], 'Are you always this solid?', 'Around you, less than I pretend.', 'Tell me if I am too rough.', 'Hm. The mountain moved.'],
  rhea: [['The wind told me you were coming. It gossips.', 'Race you to the ridge?'], 'Would you fly off with me?', 'Only if you hold on tight.', 'Before the wind changes.', 'Now I cannot keep my feet on the ground.'],
  dorian: [['I practised a speech. I forgot it.', 'That coat again? It suits you. The coat I mean. And you.'], 'Say something dashing.', 'You make dashing very difficult.', 'May I? Properly this time.', 'I remember the speech now. It was about you.'],
  mei: [['Tea first, troubles after.', 'I saved you the good cup.'], 'What blend is my favourite?', 'The one you drink slowly, so you stay.', 'You have a little something... there.', 'That was not tea.'],
  suri: [['Shh. Listen to the water with me.', 'I found a shell shaped like a heart. Here.'], 'Do you ever miss the sea when you are here?', 'Less when you are.', 'Close your eyes.', 'I will keep that one in the shell.'],
  zia: [['I overclocked the kettle. Do not ask.', 'Beep. That means hello.'], 'What would you do if I short-circuited your heart?', 'Already happened. Running on backup.', 'Running a very important test.', 'Test passed. Repeat for accuracy?'],
  ...FOLK_LINES
};
const SPOTS = [[-7, 3], [-11, -2], [13, 1], [15, -12], [-6, -13], [6, 13], [-14, 9], [16, 9], [-3, 16], [10, -17], [-17, -8], [4, 19], [-20, 2], [20, -2], [-9, 19], [11, 19], [-19, 15]];
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function createRomance(x) {
  const { scene, hero, save, story, say, keep, saga, party, life } = x;
  const love = save.lovers || (save.lovers = {});
  if (love.kael == null && save.quest >= 9) love.kael = 60;
  const town = {}, last = {};
  const own = (id) => !!party.data.roster[id] && !FOLKS[id];             // someone who can live in the village and visit your home
  const has = (id) => own(id) || !!FOLKS[id] || !!storyNpc(id);
  const add = (id, n) => { love[id] = Math.max(0, Math.min(100, (love[id] || 0) + n)); keep(); say('♥ ' + person(id).name + ' ' + love[id] + '/100' + (n > 0 ? ' (+' + n + ')' : ''), 2.2); };
  const storyNpc = (id) => { const n = saga.npc[id]; return n && n.g.visible && (n.ally || !x.realm() || x.realm().zone() === 'home') ? n : null; };
  /* at your home, or waiting on a date somewhere out in the world */
  const away = (id) => { const zone = x.realm().zone(); if (zone === 'house') return x.home.guest() === id ? x.home.guestSpot() : null; return x.quests.waiting(zone) === id ? [ZONES[zone].x + 3, ZONES[zone].z + 30] : null; };
  const figure = (id) => (own(id) && away(id) ? town[id] : storyNpc(id) || (x.regional && x.regional(id)) || (town[id] && town[id].g.visible ? town[id] : null));

  /* everyone you have recruited waits around the village */
  const offers = createOffers({ save, story, say, saga, party, keep, add, stage: (id) => x.bonds.stage(id), note: (id, kind) => life.remember(id, kind) });
  const dates = createDates({ save, story, say, saga, hero, life, keep, add, bonds: x.bonds, box: x.box, figure: (id) => figure(id), zone: () => x.realm().zone(), arrive: x.arrive, fireworks: x.fireworks });
  const near = (id) => { const n = has(id) && figure(id); return !!n && n.g.position.distanceTo(hero.position) < 6; };
  function tick(dt, t) {
    if (x.peace()) { offers.tick(dt, near); if (!party.active()) { dates.tick(dt, near); if (x.realm().zone() === 'home' && life.hour() > 19 && dates.partner() && near(dates.partner())) dates.lanternNight(); } }
    const zone = x.realm().zone(), here = [];
    Object.keys(LOVERS).forEach((id, i) => {
      if (FOLKS[id]) { if (figure(id)) here.push(id); return; }          // the story and the regions place these people
      if (town[id] && town[id].ally) return;                              // fighting beside Aiko right now
      const there = own(id) ? away(id) : null;
      if (!own(id) || (!there && storyNpc(id))) { if (town[id]) town[id].g.visible = false; if (has(id)) here.push(id); return; }
      let n = town[id];
      if (!n) { n = town[id] = makePerson(ROSTER[id].look || CAST[id]); n.g.position.set(SPOTS[i][0], 0, SPOTS[i][1]); clearSpot(x.solids, ...SPOTS[i]); n.name = person(id).name; scene.add(n.g); give3D(n, id, x.load3d); }
      n.g.visible = !party.active() && (zone === 'home' || !!there); here.push(id);
      if (!n.g.visible) return;
      if (n.pose !== 'idle') { if (n.m) n.m.step(dt, 'Idle'); return; }
      const p = n.g.position, goal = there || life.spot(i, SPOTS[i]), gx = goal[0] - p.x, gz = goal[1] - p.z, left = Math.hypot(gx, gz), d = p.distanceTo(hero.position);
      /* jumps between places far apart, otherwise walks there unless you are talking */
      if (left > 60 || (there && left > .1)) p.set(goal[0], 0, goal[1]);
      else if (left > .4 && d > 3.5 && !story.busy()) { const go = Math.min(left, dt * 1.5); p.x += gx / left * go; p.z += gz / left * go; n.g.rotation.y = Math.atan2(gx, gz); if (n.m) n.m.step(dt, 'Walk'); return; }
      if (d < 7) { const a = Math.atan2(hero.position.x - p.x, hero.position.z - p.z); n.g.rotation.y += Math.atan2(Math.sin(a - n.g.rotation.y), Math.cos(a - n.g.rotation.y)) * Math.min(1, dt * 4); }
      if (n.m) n.m.step(dt, d < 3.5 && Math.sin(t * .7 + i) > .6 ? 'Wave_Hello' : 'Idle');
    });
    if (!party.active()) life.tick(dt, here, figure);
    if (x.peace()) { x.bonds.tick(dt, here.filter(has), figure); }
  }

  function scenes(id, n, kind, lines) { saga.romance(kind, n, lines, () => { add(id, kind === 'kiss' ? 6 : 4); life.remember(id, kind); life.witnessed(id, kind, figure); }); }
  function menu(id, n) {
    const [hello, flirt, reply] = LOVERS[id] || FOLKS[id].lines, name = person(id).name, v = love[id] || 0, hearts = '♥'.repeat(Math.round(v / 20)) + '♡'.repeat(5 - Math.round(v / 20));
    const opts = [['Talk', () => { const memory = life.recall(id), own_ = saga.small(id); life.remember(id, 'talk'); story.play(own_ || [[name, memory || pick(hello)], ['Aiko', pick(['I like hearing that.', 'Tell me more later.', 'You always make me smile.'])]], { scene: true, done: () => {} }); if (!last[id] || Date.now() - last[id] > 20000) { last[id] = Date.now(); add(id, 4); x.bonds.small(id, 2, 3, 0); } }],
      ['Flirt', () => story.choose('How do you flirt with ' + name + '?', ['Bold', 'Sweet', 'Playful'], (i) => { const line = [flirt, 'I was hoping I would find you here.', 'Bet you cannot go a whole minute without smiling at me.'][i]; story.play([['Aiko', line], [name, i === 0 ? reply : i === 1 ? 'Then I am glad I stayed.' : 'Unfair. You know I will lose.']]); if (!last['f' + id] || Date.now() - last['f' + id] > 20000) { last['f' + id] = Date.now(); add(id, 8); x.bonds.small(id, 1, 1, 3); } })],
      ['Gift ✦50', () => { if (party.data.dust < 50) return say('You need 50 Stardust for a gift.', 2); party.data.dust -= 50; add(id, 12); life.remember(id, 'gift'); life.witnessed(id, 'gift', figure); x.bonds.small(id, 4, 2, 1); story.play([[name, 'For me? I will keep it close.']]); }],
    ];
    const free = x.bonds.allowed(id);
    /* A relationship is defined by both people: these choices are remembered and can be revisited. */
    const agreements = save.relationshipAgreements || (save.relationshipAgreements = {});
    const agreement = agreements[id] || 'unspoken';
    if (v >= 35 && free) opts.push(['Relationship agreement · ' + agreement, () => story.choose(
      'What kind of relationship feels right to both of you?',
      ['Exclusive', 'Open, with honesty', 'Not ready to decide'],
      (i) => {
        const next = ['exclusive', 'open', 'undecided'][i];
        agreements[id] = next;
        life.remember(id, 'relationship-' + next);
        story.play([[name, next === 'exclusive' ? 'Then it is just us. I want that because we both chose it.' : next === 'open' ? 'Honesty first. We talk before anything changes, and either of us can say no.' : 'No pressure. We can talk again when we know what we want.'], ['Aiko', 'Agreed. No assumptions, no pressure, and either of us can change our mind.']], { done: keep });
      }
    )]);
    if (v >= 75 && free) opts.push(['Stay the night · non-graphic', () => story.choose(
      'The evening is quiet. Would you both like to stay together until morning?',
      ['Yes, together', 'Not tonight'],
      (i) => {
        if (!i) {
          life.remember(id, 'overnight-declined');
          return story.play([[name, 'Of course. I am happy just being here with you.']]);
        }
        life.remember(id, 'overnight-together');
        saga.romance('cuddle', n, [[name, 'Are you sure? We can stop or change our minds at any time.'], ['Aiko', 'Yes. Let us leave the rest private.']], () => {
          story.play([['Narrator', 'The room grows quiet. The scene fades out, leaving the details private.'], ['Narrator', 'Morning light slips through the curtains. You wake rested, close, and smiling.'], [name, 'Good morning. I was hoping you would still be here.'], ['Aiko', 'I would not have wanted to be anywhere else.']], { scene: true, done: () => { add(id, 5); life.remember(id, 'morning-after'); life.witnessed(id, 'morning-after', figure); } });
        }, () => { life.remember(id, 'overnight-stopped'); say('Scene stopped. Nothing is lost, and no explanation is needed.', 2.5); });
      }
    )]);
    if (!free) opts.splice(1, 1); else opts.splice(2, 0, ['Interact ♥', () => x.bonds.wheel(id, figure)]);
    if (free && dates.on(id)) { opts.splice(3, 0, ['Go on a date', () => dates.ask(id, n)]); if (dates.partner() === id || (!dates.partner() && (love[id] || 0) >= 60)) opts.splice(4, 0, [dates.label(id) || 'Be together ♥', () => dates.us(id, n)]); }
    if (free && offers.can(id)) opts.splice(3, 0, ['Kiss and date offers ✦', () => offers.browse(id, n, () => menu(id, n))]);
    if (x.home.inside() && x.home.guest() === id && free) {
      const homeScene = (kind, key, lines, gain = 3, room = 'living') => { const spot = x.home.sceneSpot(room); n.g.position.set(spot[0], 0, spot[1]); saga.romance(kind, n, lines, () => { add(id, gain); life.remember(id, key); }); };
      opts.push(['Make tea together · kitchen', () => homeScene('sit', 'home-tea', [[name, 'I made your favourite tea. Want to sit with me?'], ['Aiko', 'Definitely. Tell me how your day went.']], 3, 'kitchen')]);
      opts.push(['Cook dinner together · kitchen', () => homeScene('hands', 'home-cooking', [[name, 'I will chop the vegetables if you handle the seasoning.'], ['Aiko', 'Deal. But you are doing the washing up.']], 3, 'kitchen')]);
      opts.push(['Read together · living room', () => homeScene('shoulderlean', 'home-reading', [['Narrator', 'You settle side by side with a book, trading pages and quiet smiles.'], [name, 'This is a lovely way to spend an evening.']], 3, 'living')]);
      opts.push(['Slow dance · living room', () => homeScene('dance', 'home-dance', [[name, 'No audience, no performance. Just one dance?'], ['Aiko', 'Just one? We will see.']], 4, 'living')]);
      opts.push(['Stargaze · balcony', () => homeScene('cuddle', 'home-stargazing', [['Narrator', 'You step onto the balcony and watch the stars emerge above the village.'], [name, 'I could stay here listening to you all night.'], ['Aiko', 'Then let us enjoy the quiet.']], 4, 'balcony')]);
      opts.push(['Talk on the bed · bedroom', () => homeScene('whisper', 'home-bedroom-talk', [[name, 'Can we put the day behind us for a while?'], ['Aiko', 'Of course. We can talk, or just sit quietly.']], 3, 'bedroom')]);
      opts.push(['Goodnight embrace · bedroom', () => homeScene('hug', 'home-goodnight', [[name, 'Would a goodnight cuddle be okay?'], ['Aiko', 'Yes. Just a little longer.']], 4, 'bedroom')]);
      opts.push(['Morning coffee · kitchen', () => homeScene('hands', 'home-morning-coffee', [[name, 'I started the coffee. There is a cup waiting for you.'], ['Aiko', 'You are making it difficult to leave home.']], 3, 'kitchen')]);
    }
    /* Mature story paths are available only after the game's adult-age check. They stay non-graphic and consent-led. */
    if (!AGE.minor && v >= 45) {
      const drama = save.relationshipDrama || (save.relationshipDrama = {});
      const state = drama[id] || (drama[id] = { jealousy: 0, trust: 0, secrets: [] });
      opts.push(['Nightlife & private dates · 18+', () => story.choose(
        'The Neon Harbor is alive tonight. What would you both enjoy?',
        ['Go dancing at the club', 'Attend a private rooftop party', 'Take a quiet late-night hotel stay', 'Maybe another evening'],
        (choice) => {
          if (choice === 3) return story.play([[name, 'No rush. We can make plans when it feels right.']]);
          const scenes = [
            [[name, 'One song, then another. I like seeing you let your guard down.'], ['Aiko', 'Tonight can be about having fun together.']],
            [[name, 'There are people here from every corner of the harbour. Stay close if you want, or mingle.'], ['Aiko', 'Let us keep checking in with each other.']],
            [[name, 'A quiet room, a locked door, and no expectations. Are you comfortable?'], ['Aiko', 'Yes. We can keep the rest of tonight private.']]
          ];
          life.remember(id, choice === 0 ? 'nightlife-club' : choice === 1 ? 'nightlife-party' : 'private-evening');
          if (choice === 0) return story.choose(
            'The dance floor is crowded. How would you like to enjoy the music?',
            ['Dance closely with your partner', 'Dance with an adult stranger who asks politely', 'Mingle and keep things friendly'],
            (danceChoice) => {
              if (danceChoice === 0) {
                const lines = [[name, 'Would you like to dance close? I will keep my hands at your waist only if that feels comfortable.'], ['Aiko', 'Yes. Stay with the rhythm, and we can pause whenever we want.'], ['Narrator', 'You dance close together, hands resting respectfully at the waist. The movement stays playful and non-graphic.']];
                return saga.romance('waistdance', n, lines, () => { add(id, 4); life.remember(id, exclusive ? 'club-stranger-dance-infidelity' : open ? 'club-stranger-dance-open' : 'club-close-dance'); life.remember(id, 'nightlife-club'); state.trust = Math.min(100, state.trust + 2); keep(); }, () => { life.remember(id, 'club-dance-stopped'); say('You step apart. The music keeps playing, and there is no pressure.', 2.5); });
              }
              if (danceChoice === 1) return story.choose(
                'An adult stranger introduces himself, asks whether you would like to dance, and waits for your answer.',
                ['Accept a close dance', 'Accept a friendly dance', 'Decline politely'],
                (strangerChoice) => {
                  if (strangerChoice === 2) { life.remember(id, 'club-stranger-declined'); return story.play([[name, 'No worries. Enjoy your night.'], ['Narrator', 'The stranger smiles and gives you space.']]); }
                  const close = strangerChoice === 0;
                  const openAgreement = agreement === 'open';
                  const infidelity = agreement === 'exclusive';
                  return story.choose(
                    close ? 'The stranger asks before placing his hands at your waist. What are your boundaries?' : 'The stranger keeps a respectful distance. How do you want to handle the moment?',
                    ['Keep it to dancing', 'Allow a brief consensual kiss', 'Stop and return to your partner'],
                    (boundary) => {
                      if (boundary === 2) { life.remember(id, 'club-stranger-stopped'); return story.play([[name, 'Of course. Thanks for being clear.'], ['Narrator', 'You return to your partner.']]); }
                      if (boundary === 1) return story.choose(
                        'The stranger asks clearly, and waits. Do you want to share a brief kiss?',
                        ['Yes, I want to', 'No, keep dancing'],
                        (kiss) => {
                          if (!kiss) { life.remember(id, 'club-stranger-kiss-declined'); return story.play([[name, 'Absolutely. We can just dance.']]); }
                          const kind = openAgreement ? 'club-stranger-kiss-open' : infidelity ? 'club-stranger-kiss-infidelity' : 'club-stranger-kiss-undecided';
                          life.remember(id, kind);
                          if (openAgreement) { state.trust = Math.min(100, state.trust + 2); story.play([[name, 'That was exciting, but let us talk openly about it together.'], ['Narrator', 'You chose a brief, mutual kiss. Your open agreement makes honesty and check-ins important.']]); }
                          else if (infidelity) { state.trust = Math.max(0, state.trust - 14); state.jealousy = Math.min(100, state.jealousy + 16); story.play([[name, 'I thought we agreed to be exclusive. We need to talk about what happened.'], ['Narrator', 'The kiss was a breach of your exclusive agreement. Trust falls and jealousy rises.']]); }
                          else { state.trust = Math.max(0, state.trust - 4); state.jealousy = Math.min(100, state.jealousy + 5); story.play([[name, 'We had not decided what our boundaries were. We should talk before this happens again.'], ['Narrator', 'The moment leaves your relationship agreement unresolved.']]); }
                          keep();
                        }
                      );
                      const kind = openAgreement ? 'club-stranger-dance-open' : infidelity ? 'club-stranger-dance-infidelity' : 'club-stranger-dance-undecided';
                      life.remember(id, kind);
                      if (infidelity) { state.trust = Math.max(0, state.trust - 6); state.jealousy = Math.min(100, state.jealousy + 8); }
                      else if (openAgreement) state.trust = Math.min(100, state.trust + 1);
                      keep();
                      story.play([[name, openAgreement ? 'Thanks for being open with me. Let us check in after the song.' : infidelity ? 'I saw the dance. We need to talk about what our exclusivity means.' : 'I think we should decide our boundaries together.'], ['Narrator', 'The dance ends. Everyone had the chance to say yes, no, or stop.']]);
                    }
                  );
                }
              );
              story.play([[name, 'Let us enjoy the music and keep the night easy.'], ['Narrator', 'You mingle, listen to the music, and enjoy the club without pressure.']], { done: () => life.remember(id, 'nightlife-club') });
            }
          );
          if (choice === 2) return story.choose('You both agree to spend the night together. How should the scene end?', ['Fade out and continue in the morning', 'Just talk and sleep', 'Change our minds'], (end) => {
            if (end === 2) { life.remember(id, 'private-evening-stopped'); return story.play([[name, 'Of course. Thank you for telling me.']]); }
            story.play(end === 0 ? [...scenes[2], ['Narrator', 'The lights dim and the evening fades to black. The details remain private.'], ['Narrator', 'Morning arrives. You wake rested, with the previous evening kept between you.']] : [...scenes[2], ['Narrator', 'You talk late into the night, then fall asleep side by side.']], { scene: true, done: () => { add(id, 5); life.remember(id, 'morning-after'); state.trust = Math.min(100, state.trust + 3); keep(); } });
          });
          story.play(scenes[choice], { done: () => { add(id, 3); state.trust = Math.min(100, state.trust + 1); keep(); } });
        }
      )]);
      opts.push(['Club floor · close dance & meet strangers', () => story.choose(
        'The club is crowded with adult guests. How do you spend the night?',
        ['Dance closely with a willing adult stranger', 'Flirt and see whether they are interested', 'Ask before sharing a mutual kiss', 'Keep the night focused on your partner'],
        (choice) => {
          if (choice === 3) return story.play([[name, 'I like that. Tonight is ours.']], { done: () => { state.trust = Math.min(100, state.trust + 2); keep(); } });
          const open = agreement === 'open', exclusive = agreement === 'exclusive';
          if (choice === 0) {
            story.choose('A stranger smiles and asks whether you would like to dance close. What do you do?', ['Agree, and check that they are comfortable too', 'Keep a little distance', 'Decline'], (answer) => {
              if (answer !== 0) return story.play([[name, answer === 1 ? 'You can enjoy the music without getting closer.' : 'No problem. We can do something else.']]);
              life.remember(id, 'club-close-dance');
              story.play([['Narrator', 'The stranger agrees. You share a close, rhythmic dance, keeping the movement comfortable and checking in with each other.'], [name, open ? 'Thanks for being open with me about it.' : 'We should talk honestly about what this means for our agreement.']], { done: () => {
                if (open) state.trust = Math.min(100, state.trust + 2);
                else if (exclusive) { state.trust = Math.max(0, state.trust - 7); state.jealousy = Math.min(100, state.jealousy + 8); }
                keep();
              } });
            });
          } else if (choice === 1) {
            story.choose('The stranger seems interested. How do you proceed?', ['Ask if they would like to flirt', 'Check in with my partner first', 'Leave it there'], (answer) => {
              if (answer === 2) return story.play([[name, 'That is completely fine.']]);
              if (answer === 1) return story.play([['Aiko', 'Are we both still comfortable with our agreement?'], [name, open ? 'Yes. Let us keep communicating.' : 'I appreciate you asking. We need to talk before crossing that line.']] );
              life.remember(id, 'club-stranger-flirt');
              if (exclusive) { state.trust = Math.max(0, state.trust - 4); state.jealousy = Math.min(100, state.jealousy + 4); }
              keep();
              story.play([['Stranger', 'I would like that. Let us keep it light and respectful.'], [name, open ? 'Thanks for being honest with me.' : 'I wish you had talked to me first.']]);
            });
          } else {
            story.choose('The stranger asks whether a kiss would be welcome. What is your answer?', ['Yes, if we both still want it', 'Not tonight', 'Ask my partner first'], (answer) => {
              if (answer !== 0) return story.play([[name, answer === 1 ? 'No pressure. We can just dance.' : 'I appreciate you checking with me. Let us talk first.']]);
              story.choose('The stranger confirms they are comfortable. Do you still want to?', ['Yes', 'Change my mind'], (yes) => {
                if (yes) {
                  life.remember(id, exclusive ? 'club-stranger-kiss-infidelity' : open ? 'club-stranger-kiss-open' : 'club-stranger-kiss-undecided');
                  story.play([['Narrator', 'You share a brief, mutual kiss. The scene stays non-graphic and ends there.'], [name, open ? 'Thank you for being honest and keeping our agreement.' : exclusive ? 'That crossed the boundary we agreed on. We need to talk.' : 'We had not decided what this means. Let us talk about our boundaries.']], { done: () => {
                    if (open) state.trust = Math.min(100, state.trust + 2);
                    else if (exclusive) { state.trust = Math.max(0, state.trust - 14); state.jealousy = Math.min(100, state.jealousy + 16); }
                    keep();
                  } });
                } else story.play([[name, 'Changing your mind is always okay.']]);
              });
            });
          }
        }
      )]);
      opts.push(['Talk about adult boundaries & desires', () => story.choose(
        'What matters most when a relationship becomes more serious?',
        ['Clear boundaries and enthusiastic consent', 'Honesty about attraction to other people', 'Privacy and taking things slowly'],
        (choice) => {
          const topics = [
            'I want us to be able to say yes, no, or not now without fear. Consent should never be assumed.',
            'Attraction can happen. What matters is honesty, the agreements we make, and not hiding choices that affect each other.',
            'I do not owe anyone details before I am ready. Let us build trust at our own pace.'
          ];
          life.remember(id, 'adult-boundaries-' + choice, topics[choice]);
          state.trust = Math.min(100, state.trust + 4); keep();
          story.play([[name, topics[choice]], ['Aiko', 'Agreed. We can revisit our boundaries whenever either of us needs to.']]);
        }
      )]);
      opts.push(['Secrets, rumours & difficult pasts', () => story.choose(
        'A rumour about adult work has reached the village. How do you respond?',
        ['Ask privately and listen without judgement', 'Respect their privacy; do not pry', 'Spread the rumour'],
        (choice) => {
          if (choice === 2) { state.trust = Math.max(0, state.trust - 12); state.jealousy = Math.min(100, state.jealousy + 5); life.remember(id, 'rumour-betrayal'); keep(); return story.play([[name, 'You turned something personal into gossip. I need some space.']]); }
          if (choice === 1) { state.trust = Math.min(100, state.trust + 2); life.remember(id, 'rumour-privacy'); return story.play([[name, 'Thank you for not treating gossip as your business. If I ever want to talk, I will.']]); }
          story.choose('They explain that they once faced financial pressure and did adult-oriented work. They do not owe you details. How do you respond?', ['Thank them for trusting me', 'Ask what support they want', 'Judge them for their past'], (reply) => {
            if (reply === 2) { state.trust = Math.max(0, state.trust - 15); life.remember(id, 'past-work-judged'); }
            else { state.trust = Math.min(100, state.trust + 7); life.remember(id, 'past-work-supported'); }
            keep();
            story.play([[name, reply === 2 ? 'I hoped you would see me as a person, not a rumour. I need time.' : reply === 0 ? 'Thank you. I wanted to be heard, not judged.' : 'I appreciate you asking instead of deciding for me.']], { done: () => {} });
          });
        }
      )]);
      if (agreement === 'open' || agreement === 'exclusive') opts.push(['Jealousy & trust · relationship choices', () => story.choose(
        'Someone at the party has been openly flirting with you. What do you do?',
        ['Set a clear boundary and tell your partner', 'Discuss whether your agreement still works', 'Hide the interaction'],
        (choice) => {
          if (choice === 0) { state.trust = Math.min(100, state.trust + 5); state.jealousy = Math.max(0, state.jealousy - 4); life.remember(id, 'jealousy-reassured'); }
          if (choice === 1) { state.trust = Math.min(100, state.trust + 3); life.remember(id, 'agreement-revisited'); }
          if (choice === 2) { state.trust = Math.max(0, state.trust - 10); state.jealousy = Math.min(100, state.jealousy + 12); life.remember(id, 'jealousy-secret'); }
          keep();
          const response = choice === 0 ? 'Thank you for being upfront. That makes me feel respected.' : choice === 1 ? 'Our agreement should work for both of us. Let us talk it through.' : 'I found out you hid it. The secrecy hurts more than the flirting.';
          story.play([[name, response], ['Narrator', 'Trust ' + state.trust + '/100 · Jealousy ' + state.jealousy + '/100.']]);
        }
      )]);
    }
    if ((offers.can(id))) opts.push(['Companion bookings', () => offers.bookings(id, n, () => menu(id, n))]);
    if (offers.hasHistory(id)) opts.push(['Paid-date history', () => offers.history(id)]);
    if (free && own(id) && x.quests.has(id)) opts.push([x.quests.label(id), () => x.quests.run(id, n)]);
    if (id !== 'pia') opts.push(['Spar ⚔', () => party.enter('spar', { rival: id })]);
    if (own(id)) opts.push(['Chat', () => x.chat.open(id)]);
    const job = x.jobs && x.jobs().wants(id); if (job) opts.unshift(['▸ ' + job, () => x.jobs().talk(id)]);
    if (id === 'mira') opts.unshift(['Ask for advice', () => saga.ask()]);
    story.choose(name + '  ' + hearts + '  ' + v + '/100', opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  function interact() {
    if (story.busy() || party.active()) return false;
    const id = closest(); if (!id) return false; const n = figure(id);
    if (!(own(id) && away(id)) && saga.wants(id)) return false;          // the story speaks first
    if (x.jobs && x.jobs().ready(id)) return x.jobs().talk(id);
    if (!offers.take(id, n, () => menu(id, n))) menu(id, n);
    return true;
  }
  /* whoever you are standing nearest to */
  const closest = () => { let best = null, d = TALK; for (const id of KNOWN) { const n = has(id) && figure(id), r = n ? n.g.position.distanceTo(hero.position) : 99; if (r <= d) { d = r; best = id; } } return best; };
  /* everyone here right now, for the name tags and the map */
  const KNOWN = [...Object.keys(LOVERS), 'pia'];
  const folk = () => KNOWN.filter((id) => has(id) && figure(id) && figure(id).g.visible).map((id) => ({ id, name: person(id).name, p: figure(id).g.position }));
  const hint = () => { const id = !party.active() && closest(); return id ? 'Talk to ' + person(id).name : null; };
  const open = (id) => { const n = has(id) && figure(id); if (n) menu(id, n); };
  return { dates, hint, tick, folk, interact, love, add, open, figure, friends: () => Object.keys(LOVERS).filter(own), met: () => Object.keys(LOVERS).filter((id) => own(id) || (FOLKS[id] && love[id] > 0)) };
}
