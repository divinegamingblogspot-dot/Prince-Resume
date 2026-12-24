/* The living village: a clock with day and night, daily schedules, what companions remember,
   and friendships between them. News only spreads from someone who was close enough to see it. */
import { ROSTER, person } from './party.js';

const PLAZA = [[-3, 6], [3, 6], [-5, 2], [5, 2], [-2, 10], [2, 10], [-7, 7], [7, 7]];
const EVENING = [[-18, -14], [-19, -23], [-27, -13], [-15, -20], [18, 14], [20, 10], [15, 19], [12, 22]];
export const PERIODS = [[5, 'Morning'], [11, 'Midday'], [17, 'Evening'], [21, 'Night']];
const CHAT = {
  new: ['Have we really talked before? Sit a minute.', 'Aiko says you are all right. I will judge for myself.'],
  friends: ['Same time tomorrow?', 'You still owe me a rematch.', 'I saved you a seat.', 'Did you eat? Be honest.'],
  close: ['I would trust you with the lighthouse key.', 'You knew I was having a day, did you not?', 'Tell me the thing you are not saying.']
};
const SEEN = { kiss: 'kissing', hug: 'holding', gift: 'giving a present to' };
const KNOWS = { talk: ['Yesterday we talked. I kept thinking about it.', 'You listen properly. I noticed.'], gift: ['I still have what you gave me.', 'Your present is on my shelf.'], hug: ['I have been wanting another of those hugs.'], kiss: ['I cannot look at you without remembering that kiss.'], backhug: ['I remember how safe that back hug felt.'], shoulderlean: ['I liked leaning on your shoulder. We should do that again.'], cuddle: ['I remember how peaceful that cuddle was.'], dance: ['I keep humming the tune we danced to.'], slowdance: ['I keep humming the tune we danced to.'], noseboop: ['I still laugh when I remember our little nose touch.'], templekiss: ['That gentle kiss at my temple stayed with me.'], softkiss: ['I remember that soft kiss. It made me smile.'], longkiss: ['I have not forgotten that lingering kiss.'], squeezehug: ['I could use another of those long hugs.'],
  offer: ['That was coin well spent.'], refused: ['No hard feelings about the other day.'], date: ['I keep going back to our walk.'], story: ['After everything we said, mornings feel different.'], home: ['Your home is warmer than mine.'], 'home-tea': ['I remember the tea we shared at home.'], 'home-cooking': ['Cooking together was fun. I am still waiting for you to wash the dishes.'], 'home-reading': ['I liked reading beside you. The quiet felt easy.'], 'home-dance': ['I keep humming the song we danced to at home.'], 'home-stargazing': ['I remember the stars from your balcony.'], 'home-bedroom-talk': ['I am glad we made time to talk in private.'], 'home-goodnight': ['I remember that goodnight embrace.'], 'home-morning-coffee': ['I should make coffee for you again.'], 'nightlife-club': ['I still remember dancing with you at the Neon Harbor.'], 'nightlife-party': ['That rooftop party was a lot more fun because we went together.'], 'private-evening': ['I liked having a quiet evening with you, without any expectations.'], 'morning-after': ['I woke up remembering how peaceful that morning felt.'], 'adult-boundaries-0': ['I appreciate that we can talk about boundaries without pressure.'], 'adult-boundaries-1': ['I value the honesty we promised each other.'], 'adult-boundaries-2': ['Thank you for letting things move at a pace that feels right.'], 'rumour-privacy': ['Thank you for respecting my privacy.'], 'past-work-supported': ['I remember that you listened without judging me.'], 'past-work-judged': ['I have not forgotten how you reacted when I trusted you.'], 'jealousy-reassured': ['You were honest with me. That matters.'], 'agreement-revisited': ['I am glad we can revisit our relationship agreement.'], 'jealousy-secret': ['We still need to talk about the secret you kept.'], 'club-close-dance': ['I remember how we found the rhythm together on the dance floor.'], 'club-stranger-dance-open': ['I appreciate that we checked in after the dance.'], 'club-stranger-dance-infidelity': ['I saw you dancing closely with someone else. We need to talk.'], 'club-stranger-dance-undecided': ['That dance made me realise we should talk about our boundaries.'], 'club-stranger-kiss-open': ['Thank you for being open about the kiss. Let us keep checking in.'], 'club-stranger-kiss-infidelity': ['I have not forgotten the kiss. It broke the agreement we made.'], 'club-stranger-kiss-undecided': ['We still need to decide what our boundaries are.'], 'club-stranger-declined': ['I noticed you were clear about what you wanted at the club.'], 'club-stranger-stopped': ['I am glad you felt comfortable stopping when you wanted.'] };
const pick = (a) => a[Math.floor(Math.random() * a.length)];

export function createLife(x) {
  const { save, say, keep, story, hero } = x;
  const l = save.life || (save.life = { hour: 9, day: 1, mem: {}, bond: {} });
  let chatIn = 12, kept = 0;
  const period = () => (l.hour >= 21 || l.hour < 5 ? 3 : l.hour >= 17 ? 2 : l.hour >= 11 ? 1 : 0);
  const clock = () => 'Day ' + l.day + ' · ' + String(Math.floor(l.hour)).padStart(2, '0') + ':' + String(Math.floor((l.hour % 1) * 60)).padStart(2, '0') + ' ' + PERIODS[period()][1];
  /* where a companion wants to be now; base is their own corner of the village */
  function spot(i, base) { const p = period(); return p === 1 ? PLAZA[(i + l.day) % PLAZA.length].map((v, k) => v + (k === 0 ? (Math.floor(i / 8) * 1.6) : Math.floor(i / 8) * 2.2)) : p === 2 ? EVENING[(i + l.day) % EVENING.length].map((v, k) => v + (k === 1 ? Math.floor(i / 8) * 2 : 0)) : base; }

  function remember(id, kind, text) {
    const m = l.mem[id] || (l.mem[id] = []);
    if (m[0] && m[0].kind === kind && m[0].day === l.day) return;
    m.unshift({ kind, day: l.day, text: text || '' }); m.length = Math.min(m.length, 12); keep();
  }
  /* something visible happened: friends standing nearby notice it */
  function witnessed(id, kind, figures) {
    if (!SEEN[kind]) return; const me = figures(id); if (!me) return;
    for (const other in ROSTER) { if (other === id) continue; const n = figures(other); if (n && n.g.position.distanceTo(me.g.position) < 12) remember(other, 'saw', 'I saw you ' + SEEN[kind] + ' ' + person(id).name + '. I am saying nothing. Loudly.'); }
  }
  /* a greeting that refers to the newest thing they remember */
  function recall(id) {
    const memories = l.mem[id] || [], m = memories.find((entry) => entry.kind !== 'talk') || memories[0]; if (!m || Math.random() < .35) return null;
    if (m.kind === 'saw') return m.text;
    return KNOWS[m.kind] ? pick(KNOWS[m.kind]) : null;
  }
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
    chatIn -= dt; if (chatIn <= 0) { chatIn = 14; if (!story.busy()) socialise(ids, figures); }
  }
  function journal(ids) {
    const lines = [];
    for (const id of ids) {
      const friends = ids.filter((o) => o !== id).map((o) => [o, bond(id, o)]).sort((a, b) => b[1] - a[1]).slice(0, 2);
      lines.push({ name: person(id).name, love: (save.lovers || {})[id] || 0, friends: friends.map(([o, v]) => person(o).name + ' ' + v).join(', '), memories: (l.mem[id] || []).slice(0, 4).map((m) => 'Day ' + m.day + ': ' + ({ talk: 'we talked', gift: 'you gave me a present', hug: 'we hugged', kiss: 'we kissed', offer: 'you took my offer', refused: 'you turned down my offer', date: 'our walk', story: 'our story', home: 'I visited your home', saw: 'I saw or heard something' }[m.kind] || m.kind)) });
    }
    return lines;
  }
  return { tick, spot, period, clock, remember, witnessed, recall, journal, bond,
    hour: () => l.hour, setHour: (h) => { l.hour = h; }, sleep: () => { if (l.hour >= 7) l.day++; l.hour = 7; keep(); } };
}
/* how bright the world is at a given hour: 1 by day, low at night */
export const daylight = (h) => Math.max(0, Math.min(1, Math.min((h - 5) / 2.5, (20.5 - h) / 2.5)));
