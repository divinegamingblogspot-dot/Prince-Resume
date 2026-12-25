/* Companions you can talk to, flirt with, hug and kiss. Every character here is an adult.
   Affection (0-100) is kept per character; scenes stop at a kiss. */
import { makePerson, give3D, CAST, TALK, clearSpot } from './saga.js';
import { ROSTER, person } from './party.js';
import { CONF } from './conf.js';
import { OUTFITS } from './shop.js';
import { createOffers } from './offers.js';
import { ZONES } from './realm.js';
import { FOLKS, FOLK_LINES } from './people.js';
import { createDates } from './dates.js';
import { createSocial } from './social.js';
import { createTogether } from './together.js';
import { createTales } from './tales.js';
import { createIntimacy } from './intimacy.js';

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
  const town = {}, last = {}, inviteCooldown = {}; let inviteTimer = 36;
  const own = (id) => !!party.data.roster[id] && !FOLKS[id];             // someone who can live in the village and visit your home
  const has = (id) => own(id) || !!FOLKS[id] || !!storyNpc(id);
  const add = (id, n) => { if (n > 0) n = Math.round(n * CONF.romanceGain); love[id] = Math.max(0, Math.min(100, (love[id] || 0) + n)); keep(); say((x.bonds.allowed(id) ? '♥ ' : '★ ') + person(id).name + ' ' + love[id] + '/100' + (n > 0 ? ' (+' + n + ')' : ''), 2.2); };
  const storyNpc = (id) => { const n = saga.npc[id]; return n && n.g.visible && (n.ally || !x.realm() || x.realm().zone() === 'home') ? n : null; };
  /* at your home, or waiting on a date somewhere out in the world */
  const away = (id) => { const zone = x.realm().zone(); if (zone === 'house') return x.home.guest() === id ? x.home.guestSpot() : null; return x.quests.waiting(zone) === id ? [ZONES[zone].x + 3, ZONES[zone].z + 30] : null; };
  const figure = (id) => (own(id) && away(id) ? town[id] : storyNpc(id) || (x.regional && x.regional(id)) || (town[id] && town[id].g.visible ? town[id] : null));

  /* everyone you have recruited waits around the village */
  const offers = createOffers({ save, story, say, saga, party, keep, add, temper: (id) => x.bonds.temper(id), zone: () => x.realm().zone(), day: () => Number(life.clock().split(' ')[1]) || 1, journal: () => party.show('life'), stage: (id) => x.bonds.stage(id), note: (id, kind) => life.remember(id, kind), closing: (id, n) => together.closing(id, n) });
  const dates = createDates({ save, story, say, saga, hero, life, keep, add, bonds: x.bonds, box: x.box, figure: (id) => figure(id), zone: () => x.realm().zone(), arrive: x.arrive, fireworks: x.fireworks });
  const shared = { save, story, say, saga, party, life, bonds: x.bonds, keep, add, audio: x.audio, gone: x.gone, heal: x.heal, temper: (id) => x.bonds.temper(id), small: (...a) => x.bonds.small(...a), sfx: (k) => x.audio.sfx(k) };
  shared.wear = x.wear; shared.wearing = x.wearing; const social = createSocial(shared), tales = createTales(shared), together = createTogether({ ...shared, dates: () => dates, offers: () => offers });
  const intimacy = createIntimacy({ save, story, saga, life, keep, wearing: x.wearing, wear: x.wear, figure: (id) => figure(id) });
  const near = (id) => { const n = has(id) && figure(id); return !!n && n.g.position.distanceTo(hero.position) < 6; };
  function tick(dt, t) {
    const calm = x.peace() && !saga.staging();   // nobody interrupts a scene
    if (calm) { offers.tick(dt, near); if (!party.active()) { dates.tick(dt, near); if (x.realm().zone() === 'home' && life.hour() > 19 && dates.partner() && near(dates.partner())) dates.lanternNight(); } }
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
    if (calm) {
      x.bonds.tick(dt, here.filter(has), figure);
      inviteTimer -= dt;
      if (inviteTimer <= 0 && !party.active() && !story.busy()) {
        inviteTimer = 38 + Math.random() * 34;
        const candidates = here.filter((id) => x.bonds.allowed(id) && (love[id] || 0) >= 70 && near(id) && (inviteCooldown[id] || 0) < Date.now());
        if (candidates.length) {
          const id = pick(candidates), name = person(id).name, n = figure(id);
          inviteCooldown[id] = Date.now() + 120000;
          story.choose(name + ' catches your eye and asks, “Would you like a little time together?”', ['Yes, let us', 'Maybe later'], (choice) => {
            if (choice) { story.play([[name, 'Of course. Another time, then.']], { scene: true }); return; }
            story.choose('What would feel nice?', ['A quiet cuddle', 'A close slow dance', 'Just talk for a while'], (kind) => {
              if (kind === 0) return saga.romance('cuddle', n, [[name, 'Come here, if you would like.'], ['Aiko', 'I would.']], () => { life.remember(id, 'npc-initiated-romance'); x.bonds.small(id, 2, 2, 1); keep(); }, () => {});
              if (kind === 1) return saga.romance('waist', n, [[name, 'May I ask you for this dance?'], ['Aiko', 'Yes. Let us take it slowly.']], () => { life.remember(id, 'npc-initiated-romance'); x.bonds.small(id, 2, 1, 2); keep(); }, () => {});
              story.play([[name, 'I wanted to hear how your day went.'], ['Aiko', 'Then sit with me. We have time.']], { scene: true, done: () => { life.remember(id, 'npc-initiated-romance'); keep(); } });
            });
          });
        }
      }
    }
  }

  /* what you can do with somebody. At most eight things at a time: whatever cannot wait comes first, the rest is grouped */
  const TALKED = { shy: ['Thank you for stopping. Most people wave.', 'I had something clever to say. It has gone.'], reserved: ['All quiet. I like all quiet.', 'You walk louder when you are tired. Sit down a moment.'], warm: ['There you are. I was hoping I would see you today.', 'Have you eaten? Do not lie to me.'], playful: ['Quick, look busy! Oh, it is only you. Carry on.', 'I have a question. No, I have forgotten it. Hello, though!'], bold: ['Good timing. I was about to be bored.', 'You have mud on your face. It suits you.'] };
  function menu(id, n) {
    const L = LOVERS[id] || FOLKS[id].lines, [hello, flirt, reply] = L, name = person(id).name, v = love[id] || 0, free = x.bonds.allowed(id), full = Math.round(v / 20), hearts = (free ? '♥' : '★').repeat(full) + (free ? '♡' : '☆').repeat(5 - full), again = () => menu(id, n), opts = [], more = [], recent = (k) => { if (last[k + id] && Date.now() - last[k + id] < 12000) return true; last[k + id] = Date.now(); return false; };
    const job = x.jobs && x.jobs().wants(id), tale = tales.label(id); if (job) opts.push(['▸ ' + job, () => x.jobs().talk(id)]);
    if (free && together.hurt(id)) opts.push(['▸ We need to talk', () => together.mend(id, n)]); if (free && offers.due(id)) opts.push(['▸ Our plan for today', () => offers.keepPlan(id, n)]);
    opts.push(['Talk', () => { const memory = life.recall(id), own_ = saga.small(id), said = free && together.told(id); life.remember(id, 'talk'); const worn = free && x.wearing && OUTFITS[x.wearing()] ? OUTFITS[x.wearing()][0].toLowerCase() : '', praise = worn && !own_ && !said && Math.random() < .22 ? [[name, pick(['That ' + worn + '. You did that on purpose.', 'I had a whole sentence ready. Then I saw the ' + worn + '.', 'The ' + worn + ' suits you. I have been trying to say that for five minutes.'])], ['Aiko', pick(['I was hoping you would notice.', 'You may look a little longer, then.'])]] : null; story.play(own_ || said || praise || [[name, memory || pick(id === 'pia' || Math.random() < .6 ? hello : TALKED[x.bonds.temper(id)] || hello)], ['Aiko', pick(['I like hearing that.', 'Tell me more later.', 'You always make me smile.', 'I will remember you said that.'])]], { scene: true, done: () => {} }); if (!recent('t')) { add(id, 4); x.bonds.small(id, 2, 3, 0); } }]);
    if (free) opts.push(['Flirt', () => story.choose('How do you flirt with ' + name + '?', ['Bold', 'Sweet', 'Playful'], (i) => { const line = [flirt, 'I was hoping I would find you here.', 'Bet you cannot go a whole minute without smiling at me.'][i]; story.play([['Aiko', line], [name, i === 0 ? reply : i === 1 ? 'Then I am glad I stayed.' : 'Unfair. You know I will lose.']], { scene: true, done: () => {} }); if (!recent('f')) { add(id, 8); x.bonds.small(id, 1, 1, 3); } })]);
    opts.push(['Interact ' + (free ? '♥' : '★'), () => x.bonds.wheel(id, figure)]);
    if (free) opts.push(['Together ▸', () => together.menu(id, n, again)]);
    if (free && intimacy.options(id, n).length) opts.push(['More intimate moments ▸', () => { const choices = intimacy.options(id, n); story.choose('Choose a consensual, non-graphic romantic moment.', [...choices.map((o) => o[0]), 'Back'], (i) => { if (choices[i]) choices[i][1](); else again(); }); }]);
    if (tale) opts.push([tale, () => tales.run(id, n)]); if (free && own(id) && x.quests.has(id)) opts.push(['📖 ' + x.quests.label(id), () => x.quests.run(id, n)]);
    more.push(['Gift ✦50', () => { if (party.data.dust < 50) return say('You need 50 Stardust for a gift.', 2); party.data.dust -= 50; add(id, 12); life.remember(id, 'gift'); if (free) life.witnessed(id, 'gift', figure); x.bonds.small(id, 4, 2, 1); story.play([[name, pick(['For me? I will keep it close.', 'You did not have to. I am very glad you did.', 'I am going to put this where I can see it from bed.'])]]); }]);
    if (own(id)) more.push(['Chat', () => x.chat.open(id)]); if (id !== 'pia') more.push(['Spar ⚔', () => party.enter('spar', { rival: id })]); if (id === 'mira') opts.unshift(['Ask for advice', () => saga.ask()]);
    if (opts.length + more.length <= 7) opts.push(...more); else opts.push(['More ▸', () => story.choose(name, [...more.map((o) => o[0]), 'Back'], (i) => (more[i] ? more[i][1]() : again()))]);
    opts.push(['Goodbye', () => {}]); const deal = free && together.deal(id);
    story.choose(name + '  ' + hearts + '  ' + v + '/100' + (deal ? '  ·  ' + deal : ''), opts.map((o) => o[0]), (i) => opts[i][1]());
  }
  function interact() {
    if (story.busy() || party.active()) return false;
    const id = closest(); if (!id) return false; const n = figure(id), far = (q) => q.g.position.distanceTo(hero.position);
    /* someone the story is waiting for comes before a neighbour who happens to stand a little closer */
    const w = saga.wanted(), m = w && w !== id && x.realm().zone() === 'home' && figure(w); if (m && far(m) < Math.min(TALK, far(n) + 1.2)) return false;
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
  return { evenings: offers.list, plans: offers.plans, tales: tales.progress, social: () => social, together: () => together, dates, hint, tick, folk, interact, love, add, open, figure, friends: () => Object.keys(LOVERS).filter(own), met: () => Object.keys(LOVERS).filter((id) => own(id) || (FOLKS[id] && love[id] > 0)) };
}
