/* The living village: a clock with day and night, daily schedules, what companions remember,
   and friendships between them. News only spreads from someone who was close enough to see it. */
import { ROSTER, person } from './party.js';
import { AGE } from './conf.js';

const PLAZA = [[-3, 6], [3, 6], [-5, 2], [5, 2], [-2, 10], [2, 10], [-7, 7], [7, 7]];
const EVENING = [[-18, -14], [-19, -23], [-27, -13], [-15, -20], [18, 14], [20, 10], [15, 19], [12, 22]];
export const PERIODS = [[5, 'Morning'], [11, 'Midday'], [17, 'Evening'], [21, 'Night']];
const CHAT = {
  new: ['Have we really talked before? Sit a minute.', 'Aiko says you are all right. I will judge for myself.'],
  friends: ['Same time tomorrow?', 'You still owe me a rematch.', 'I saved you a seat.', 'Did you eat? Be honest.'],
  close: ['I would trust you with the lighthouse key.', 'You knew I was having a day, did you not?', 'Tell me the thing you are not saying.']
};
const SEEN = { kiss: 'kissing', hug: 'holding', gift: 'giving a present to', hands: 'holding hands with', publicAffection: 'showing affection to', closedance: 'dancing very close with', cuddle: 'curled up with', lapsit: 'sitting on the lap of', blanket: 'sharing a blanket with' };
const KNOWS = { talk: ['Yesterday we talked. I kept thinking about it.', 'You listen properly. I noticed.'], gift: ['I still have what you gave me.', 'Your present is on my shelf.'], hug: ['I have been wanting another of those hugs.'], kiss: ['I cannot look at you without remembering that kiss.'],
  lanternWalk: ['I kept one of the lanterns from our walk. It still lights.'], slowDance: ['I still hum the song from our dance. Off key.'], privateDinner: ['I washed up after our dinner and caught myself smiling at a spoon.'], serenade: ['That song will not leave my head. Neither will you.'],
  stargazing: ['I found our star again last night.'], backhug: ['It was cold this morning. I thought of you.'], shoulderlean: ['I walked past our bench today. It looked lonely.'],
  offer: ['That was coin well spent.'], refused: ['No hard feelings about the other day.'], date: ['I keep going back to our walk.'], story: ['After everything we said, mornings feel different.'], home: ['Your home is warmer than mine.'] };
/* the moments from bonds.js, social.js and together.js */
Object.assign(KNOWS, { homeSlow: ['There is still candle wax on your floor. I am not sorry.', 'I hum that song all day now. People have started asking why I am smiling.'], blanket: ['I kept the blanket. It still smells of that evening.'], neckkiss: ['Right there, just below my ear. I can still feel it.'], deepkiss: ['I have been useless all day. I blame that kiss.', 'I walked into a lamp post this morning, thinking about that kiss.'], admitted: ['You told me yourself. That mattered more than the thing you told me.'], hands: ['I keep looking at my hand. The one you were holding.'], sit: ['I sat on our bench today. I left you some room.'], whisper: ['I have not told anyone what you whispered.'], dance: ['I am still counting to three in my head.'], closedance: ['I think we were the only two people there when we danced.'], cuddle: ['I could go back to that bench right now.'], sidehug: ['My shoulder still feels leaned on. I like it.'], squeezehug: ['You span me round! Or did I spin you? We should check.'], noseboop: ['My nose is still laughing.'], cheek: ['I have not washed this cheek. I am joking. Mostly.'], handkiss: ['I felt like somebody in an old story.'], templekiss: ['That little kiss by my eye. I keep touching the spot.'], forehead: ['Everything was quiet for a second there, was it not?'], softkiss: ['That kiss was very short. I have been thinking about it for very long.'], longkiss: ['I lost track of the time. And of the day. And of my own name.'], wave: ['You waved at me from miles away. I liked that.'], highfive: ['My hand is still tingling from that high five.'], shake: ['We shook on it, remember? I keep my deals.'], selfie: ['I look at that picture of us more than I should admit.'], joke: ['I told your joke to somebody. They did not laugh. We are better than them.'], snack: ['Next time the snacks are on me.'], toast: ['To soup, to luck, to you. I meant that toast.'], game: ['I have been practising. Rock, paper, scissors. You are doomed.'], view: ['I went back to look at that view. It is not the same without somebody to point at things for.'], groove: ['I did the dance again. Alone. In front of a mirror. No regrets.'], special: ['What we made together is on my shelf now.'], homeTea: ['There was still tea in the pot when I left. I thought about going back for it.'], homeCook: ['I can still taste that soup. It was terrible. When are we doing it again?'], homeRead: ['I went back and read the end of our book. I did not tell you. I am telling you now.'], homeDance: ['Your living room is a better dance floor than most dance floors.'], homeStars: ['I found our star from my own window last night.'], homeTalk: ['Thank you for that talk. I slept all night.'], homeGoodnight: ['I said goodnight to you once more on the way home. You could not have heard it.'], homeCoffee: ['No coffee has been right since yours.'], morning: ['I woke up and heard you humming in the kitchen. I want to remember that.'], clubNight: ['My ears are still ringing from Low Tide. Best night in ages.'], rooftop: ['I can still see all those windows, and you in front of them.'], pact: ['What we decided, about us. I think about it, and I am glad.'], mattered: ['I liked that we could say those things out loud.'], mended: ['We are all right again, you and I. That is worth a lot.'], hurt: ['I am still a bit sore about it. Give me time.'], letter: ['I read that letter again last night. I cried a bit less.'], tale: ['You know my story now. Most people only know my name.'] });
Object.assign(KNOWS, { 'lap-sitting-romance': ['I liked how close we sat together.'], 'neck-kiss': ['I still remember that gentle kiss.'], 'blanket-cuddle': ['That shared blanket was warmer than it had any right to be.'], 'playful-dance': ['I have been practising the fishing move. Tell nobody.', 'My sides still hurt from that dance.'], 'close-dance': ['I keep remembering our rhythm.'], 'secret-message': ['I am glad we talked about privacy and trust.'], 'romantic-preferences': ['I have been thinking about what we said we enjoy.'], 'outfit-compliment': ['You noticed what I wore. That meant something.'], 'expressive-romance': ['I remember the smile we shared.'], 'romance-interruption': ['We never did finish that conversation.'], 'morning-after-talk': ['I appreciated how openly we talked the next morning.'], reconciliation: ['I am glad we tried to understand each other.'], 'npc-initiated-romance': ['I am happy I asked you to spend time together.'], 'public-affection': ['I liked that we did not have to hide holding hands.'], 'club-circle-dance': ['The dance circle was a good kind of unexpected.'] });
Object.assign(KNOWS, { helped: ['You helped me when you did not have to. I think about that.', 'I told everyone what you did for me. Everyone.'], 'let-down': ['I waited for you. It is all right. ...It is not all right yet.'] });
Object.assign(KNOWS, {
  'companion-history': ['I told you something about my past. I am glad you listened.'],
  'affair-story-0': ['I remember how we handled that first difficult conversation.'],
  'affair-story-1': ['I am glad we chose honesty when things became complicated.'],
  'affair-story-2': ['I remember the relationship decision we made together.'],
  lapsit: ['My knees went to sleep the last time you sat there. I did not say a word.', 'That bench has been very ordinary without you on my lap.'],
  'rumour-privacy': ['You did not ask, and you did not pass it on. I noticed both.'],
  'rumour-betrayal': ['I am still a little careful about what I tell you. I would like not to be.'],
  'past-work-supported': ['I told you the truth and you stayed for supper. I think about that.'],
  'past-work-judged': ['I still remember what you said about my past. We could talk about it again.'],
  'pillow-talk': ['I liked making tomorrow plans with you before we fell asleep.'],
  'lingering-kiss': ['I remember that long, unhurried kiss.'],
  'partner-spin': ['I still remember practising that turn together.']
});
/* kinds that belong to romance: kept from players under 18 even if an older save holds them */
const PRIVATE = /^(blanket.*|neck.?kiss|deepkiss|admitted|reconciliation|lapsit|(?!let-down).*-.*|kiss|softkiss|longkiss|cheek|handkiss|templekiss|forehead|noseboop|hands|whisper|dance|closedance|cuddle|backhug|shoulderlean|date|offer|refused|lanternWalk|slowDance|privateDinner|serenade|stargazing|home[A-Z]\w*|morning|clubNight|rooftop|pact|mended|hurt|saw)$/;
const pick = (a) => a[Math.floor(Math.random() * a.length)];
/* moments that leave a chill until three better ones have followed */
const COLD = /^(hurt|refused|rumour-betrayal|past-work-judged|let-down)$/;

const LABEL = { 'lap-sitting-romance': 'we sat close together', 'playful-dance': 'the silly dance', 'secret-message': 'we talked about privacy', 'romantic-preferences': 'we shared our preferences', 'outfit-compliment': 'you complimented my outfit', 'expressive-romance': 'we shared a tender moment', 'romance-interruption': 'our moment was interrupted', 'morning-after-talk': 'we talked the next morning', reconciliation: 'we tried to make things right', 'npc-initiated-romance': 'I invited you to spend time together', 'public-affection': 'we held hands in public', 'club-circle-dance': 'we danced in a circle', homeSlow: 'a slow dance by candlelight', blanket: 'one blanket, two people', neckkiss: 'a kiss on the neck', deepkiss: 'that kiss', admitted: 'you told me the truth', 'neck-kiss': 'a kiss on the neck', 'blanket-cuddle': 'one blanket, two people', 'close-dance': 'we danced close', talk: 'we talked', gift: 'you gave me a present', hug: 'we hugged', kiss: 'we kissed', offer: 'you took my offer', lanternWalk: 'we walked by lantern light', slowDance: 'we danced under the lanterns', privateDinner: 'we had dinner for two', serenade: 'I played you a song', stargazing: 'we watched the stars', backhug: 'I held you under the lanterns', shoulderlean: 'you leaned on my shoulder', refused: 'you turned down my offer', date: 'our walk', story: 'our story', home: 'I visited your home', saw: 'I saw or heard something', hands: 'we held hands', sit: 'we sat together', whisper: 'you whispered something', dance: 'we danced', closedance: 'we danced close', cuddle: 'we cuddled up', sidehug: 'a side hug', squeezehug: 'a spinning hug', noseboop: 'our noses met', cheek: 'a kiss on the cheek', handkiss: 'a kiss on the hand', templekiss: 'a kiss by the eye', forehead: 'a kiss on the forehead', softkiss: 'a quick kiss', longkiss: 'a long kiss', wave: 'we waved', highfive: 'a high five', shake: 'we shook hands', selfie: 'we took a picture', joke: 'we told jokes', snack: 'we shared a snack', toast: 'we raised a cup', game: 'rock, paper, scissors', view: 'we looked at the view', groove: 'a very silly dance', special: 'our own thing', homeTea: 'tea at your home', homeCook: 'we cooked', homeRead: 'we read on the sofa', homeDance: 'we danced in your living room', homeStars: 'stars from your balcony', homeTalk: 'a late talk', homeGoodnight: 'a long goodnight', homeCoffee: 'morning coffee', morning: 'a slow morning', clubNight: 'a night at Low Tide', rooftop: 'the rooftop party', pact: 'we talked about us', mattered: 'we talked about what matters', mended: 'we made up', hurt: 'you hurt me', letter: 'you brought me a letter', tale: 'you heard my story' };
Object.assign(LABEL, { helped: 'you did me a favour', 'let-down': 'you let me down' });
Object.assign(LABEL, {
  'companion-history': 'we shared stories from the past',
  'affair-story-0': 'we talked about an unexpected flirtation',
  'affair-story-1': 'we talked honestly about a secret',
  'affair-story-2': 'we decided what our relationship should be',
  lapsit: 'you sat on my lap',
  'rumour-privacy': 'you stood by me over a rumour',
  'rumour-betrayal': 'you passed on a rumour about me',
  'past-work-supported': 'you listened when I told you about my past',
  'past-work-judged': 'you judged my past',
  'pillow-talk': 'we made tomorrow plans together',
  'lingering-kiss': 'we shared a lingering kiss',
  'partner-spin': 'we practised a dance turn together'
});


export function createLife(x) {
  const { save, say, keep, story, hero } = x;
  const l = save.life || (save.life = { hour: 9, day: 1, mem: {}, bond: {} });
  let chatIn = 12, kept = 0;
  const period = () => (l.hour >= 21 || l.hour < 5 ? 3 : l.hour >= 17 ? 2 : l.hour >= 11 ? 1 : 0);
  const clock = () => 'Day ' + l.day + ' · ' + String(Math.floor(l.hour)).padStart(2, '0') + ':' + String(Math.floor((l.hour % 1) * 60)).padStart(2, '0') + ' ' + PERIODS[period()][1];
  /* where a companion wants to be now; base is their own corner of the village */
  function spot(i, base) { const p = period(); return p === 1 ? PLAZA[(i + l.day) % PLAZA.length].map((v, k) => v + (k === 0 ? (Math.floor(i / 8) * 1.6) : Math.floor(i / 8) * 2.2)) : p === 2 ? EVENING[(i + l.day) % EVENING.length].map((v, k) => v + (k === 1 ? Math.floor(i / 8) * 2 : 0)) : base; }

  /* the long memory: every moment as [day, hour, what, who, with whom]. The short list above is what somebody talks about today; this one is never emptied, only thinned out */
  const log = l.log || (l.log = Object.entries(l.mem).flatMap(([id, m]) => m.map((e) => [e.day, 12, e.kind, id])).sort((a, b) => a[0] - b[0]));
  function note(kind, id, other) { const last = log[log.length - 1]; if (last && last[0] === l.day && last[2] === kind && last[3] === id && last[4] === other) return; log.push(other ? [l.day, Math.round(l.hour * 10) / 10, kind, id, other] : [l.day, Math.round(l.hour * 10) / 10, kind, id]); if (log.length > 420) { let k = 0; for (let i = 0; i < log.length - 200 && k < 60; i++) if (log[i][2] === 'talk') { log.splice(i--, 1); k++; } if (!k) log.splice(0, 40); } }
  const past = (id, kind) => log.filter((e) => e[3] === id && (!kind || e[2] === kind));
  /* how close somebody is to Aiko: not a score, but what the two have been through. Different kinds of moments count, and so do the days they lie apart */
  function closeness(id) {
    const all = past(id), good = all.filter((e) => !COLD.test(e[2])), kinds = new Set(good.map((e) => e[2])), days = new Set(good.map((e) => e[0])).size, bad = all.filter((e) => COLD.test(e[2])).slice(-1)[0], since = bad ? good.filter((e) => e[0] > bad[0] || e[0] === bad[0] && e[1] > bad[1]).length : 9, cold = !!bad && since < 3;
    let n = 0; for (const [k, d] of [[1, 1], [3, 2], [6, 4], [9, 7]]) if (kinds.size >= k && days >= d) n++; /* people from the story have been through a lot with her already */ if (x.known) n = Math.max(n, x.known(id)); return { stage: Math.max(0, n - (cold ? 1 : 0)), kinds: kinds.size, days, cold, first: all[0] ? all[0][0] : l.day, last: good.length ? good[good.length - 1][0] : 0 };
  }
  function remember(id, kind, text) {
    note(kind, id);
    const m = l.mem[id] || (l.mem[id] = []);
    if (m[0] && m[0].kind === kind && m[0].day === l.day) return;
    m.unshift({ kind, day: l.day, text: text || '' }); m.length = Math.min(m.length, 16); keep();
  }
  /* something visible happened: friends standing nearby notice it */
  function witnessed(id, kind, figures) {
    if (!SEEN[kind]) return; const me = figures(id); if (!me) return; if (x.seen) x.seen(id, kind, (other) => { const n = figures(other); return !!n && n.g.position.distanceTo(me.g.position) < 12; });
    for (const other in ROSTER) { if (other === id) continue; const n = figures(other); if (n && n.g.position.distanceTo(me.g.position) < 12) remember(other, 'saw', 'I saw you ' + SEEN[kind] + ' ' + person(id).name + '. I am saying nothing. Loudly.'); }
  }
  /* a greeting that refers to the newest thing they remember */
  const known = (id) => (l.mem[id] || []).filter((m) => m && (KNOWS[m.kind] || m.kind === 'saw') && !(AGE.minor && PRIVATE.test(m.kind)));
  /* sure: always say something if there is anything to say */
  function recall(id, sure) {
    const all = known(id), m = all.find((e) => e.kind !== 'talk') || all[0]; if (!m || (!sure && Math.random() < .35)) return null;
    return m.kind === 'saw' ? m.text : pick(KNOWS[m.kind]);
  }
  /* has this already happened today? */
  const knows = (id, kind) => (l.mem[id] || []).some((m) => m.kind === kind && m.day === l.day);
  const bond = (a, b) => { const k = [a, b].sort().join('|'); return l.bond[k] == null ? (l.bond[k] = (a.charCodeAt(0) * 7 + b.charCodeAt(0) * 13) % 40) : l.bond[k]; };
  function socialise(ids, figures) {
    for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) {
      const a = figures(ids[i]), b = figures(ids[j]); if (!a || !b || a.g.position.distanceTo(b.g.position) > 4 || a.g.position.distanceTo(hero.position) > 10 || Math.random() < .5) continue;
      const A = ids[i], B = ids[j], k = [A, B].sort().join('|'), v = Math.min(100, bond(A, B) + 3); l.bond[k] = v;
      const gossip = (l.mem[A] || []).find((m) => m.kind === 'saw');
      say(person(A).name + ' to ' + person(B).name + ': "' + (gossip && v > 30 ? 'You will not believe what I saw.' : pick(CHAT[v < 25 ? 'new' : v < 60 ? 'friends' : 'close'])) + '"', 3.5);
      if (gossip && v > 30) remember(B, 'saw', 'A little bird told me about you. The bird is ' + person(A).name + '.');
      return;
    }
  }
  function tick(dt, ids, figures) {
    l.hour += dt / 45; if (l.hour >= 24) { l.hour -= 24; l.day++; }
    kept += dt; if (kept > 30) { kept = 0; keep(); }
    chatIn -= dt; if (chatIn <= 0) { chatIn = 14; if (!story.busy() && !x.minds) socialise(ids, figures); }
  }
  function journal(ids) {
    const lines = [];
    for (const id of ids) {
      const friends = ids.filter((o) => o !== id).map((o) => [o, bond(id, o)]).sort((a, b) => b[1] - a[1]).slice(0, 2);
      lines.push({ name: person(id).name, love: (save.lovers || {})[id] || 0, friends: friends.map(([o, v]) => person(o).name + ' ' + v).join(', '), memories: (l.mem[id] || []).filter((m) => LABEL[m.kind] && !(AGE.minor && PRIVATE.test(m.kind))).slice(0, 4).map((m) => 'Day ' + m.day + ': ' + (LABEL[m.kind] || m.kind)) });
    }
    return lines;
  }
  return { note, past, closeness, log, bonds: l.bond, state: l, befriend(a, b, n) { const k = [a, b].sort().join('|'); l.bond[k] = Math.max(0, Math.min(100, bond(a, b) + n)); return l.bond[k]; }, tick, spot, period, clock, remember, witnessed, recall, knows, known, journal, bond,
    hour: () => l.hour, setHour: (h) => { l.hour = h; }, sleep: () => { if (l.hour >= 7) l.day++; l.hour = 7; keep(); } };
}
/* how bright the world is at a given hour: 1 by day, low at night */
export const daylight = (h) => Math.max(0, Math.min(1, Math.min((h - 5) / 2.5, (20.5 - h) / 2.5)));
