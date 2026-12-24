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
const SEEN = { kiss: 'kissing', hug: 'holding', gift: 'giving a present to', publicAffection: 'showing affection to', closeDance: 'dancing closely with' };
const KNOWS = { talk: ['Yesterday we talked. I kept thinking about it.', 'You listen properly. I noticed.'], gift: ['I still have what you gave me.', 'Your present is on my shelf.'], hug: ['I have been wanting another of those hugs.'], kiss: ['I cannot look at you without remembering that kiss.'],
  lanternWalk: ['I kept one of the lanterns from our walk. It still lights.'], slowDance: ['I still hum the song from our dance. Off key.'], privateDinner: ['I washed up after our dinner and caught myself smiling at a spoon.'], serenade: ['That song will not leave my head. Neither will you.'],
  stargazing: ['I found our star again last night.'], backhug: ['It was cold this morning. I thought of you.'], shoulderlean: ['I walked past our bench today. It looked lonely.'],
  'lap-sitting-romance': ['I liked how close we sat together.'], 'neck-kiss': ['I still remember that gentle kiss.'], 'blanket-cuddle': ['That shared blanket was warmer than it had any right to be.'],
  'lap-dance-scene': ['I hope we dance like that again.'], 'close-dance': ['I keep remembering our rhythm.'], 'secret-message': ['I am glad we talked about privacy and trust.'], 'romantic-preferences': ['I have been thinking about what we said we enjoy.'],
  'outfit-compliment': ['You noticed what I wore. That meant something.'], 'expressive-romance': ['I remember the smile we shared.'], 'romance-interruption': ['We never did finish that conversation.'], 'morning-after-talk': ['I appreciated how openly we talked the next morning.'],
  reconciliation: ['I am glad we tried to understand each other.'], 'npc-initiated-romance': ['I am happy I asked you to spend time together.'], 'public-affection': ['I liked that we did not have to hide holding hands.'],
  offer: ['That was coin well spent.'], refused: ['No hard feelings about the other day.'], date: ['I keep going back to our walk.'], story: ['After everything we said, mornings feel different.'], home: ['Your home is warmer than mine.'] };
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
    const m = (l.mem[id] || [])[0]; if (!m || Math.random() < .35) return null;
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
      lines.push({ name: person(id).name, love: (save.lovers || {})[id] || 0, friends: friends.map(([o, v]) => person(o).name + ' ' + v).join(', '), memories: (l.mem[id] || []).slice(0, 4).map((m) => 'Day ' + m.day + ': ' + ({ talk: 'we talked', gift: 'you gave me a present', hug: 'we hugged', kiss: 'we kissed', offer: 'you took my offer', lanternWalk: 'we walked by lantern light', slowDance: 'we danced under the lanterns', privateDinner: 'we had dinner for two', serenade: 'I played you a song', stargazing: 'we watched the stars', backhug: 'I held you under the lanterns', shoulderlean: 'we shared the garden bench', 'lap-sitting-romance': 'we sat close together', 'neck-kiss': 'we shared a tender neck-side kiss', 'blanket-cuddle': 'we cuddled beneath a blanket', 'lap-dance-scene': 'we shared a playful dance', 'close-dance': 'we danced closely', 'secret-message': 'we discussed a private message', 'romantic-preferences': 'we discussed romantic preferences', 'outfit-compliment': 'I complimented their outfit', 'expressive-romance': 'we shared an expressive romantic moment', 'romance-interruption': 'our moment was interrupted', 'morning-after-talk': 'we talked the next morning', reconciliation: 'we reconciled', 'npc-initiated-romance': 'they planned a surprise', 'public-affection': 'we showed affection in public', refused: 'you turned down my offer', date: 'our walk', story: 'our story', home: 'I visited your home', saw: 'I saw or heard something' }[m.kind] || m.kind)) });
    }
    return lines;
  }
  return { tick, spot, period, clock, remember, witnessed, recall, journal, bond,
    hour: () => l.hour, setHour: (h) => { l.hour = h; }, sleep: () => { if (l.hour >= 7) l.day++; l.hour = 7; keep(); } };
}
/* how bright the world is at a given hour: 1 by day, low at night */
export const daylight = (h) => Math.max(0, Math.min(1, Math.min((h - 5) / 2.5, (20.5 - h) / 2.5)));
