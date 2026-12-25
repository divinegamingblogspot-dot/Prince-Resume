/* Three short stories for the festival clothes: Diwali, Holi and New Year. They can be played on any day; around the real date
   the game mentions them, and wearing the matching outfit adds a present. */
import * as THREE from 'three';
import { add, glow, light, rnd } from './kit.js';

/* month (1-12), day, for the next years; New Year repeats */
const DATES = { diwali: ['2026-11-08', '2027-10-29', '2028-10-17'], holi: ['2027-03-22', '2028-03-11'], newyear: ['2026-12-31', '2027-12-31', '2028-12-31'] };
export const FESTIVALS = {
  diwali: { name: 'A Row of Small Lamps', of: 'Diwali', icon: '🪔', wear: ['diwali', 'saree', 'kurti', 'lehenga'], text: 'Light the diyas around the green before the sky goes dark.' },
  holi: { name: 'Nobody Stays Clean', of: 'Holi', icon: '🎨', wear: ['holi', 'kurti'], text: 'Colour on everyone. Start with the ones who are dressed in white.' },
  newyear: { name: 'Ten Seconds Early', of: 'New Year', icon: '🎆', wear: ['newyear', 'gown', 'party'], text: 'Ren\'s clock is wrong, and midnight will not wait.' }
};
export const inSeason = (id, now = Date.now()) => DATES[id].some((d) => Math.abs(now - new Date(d + 'T18:00:00').getTime()) < 5 * 864e5);

export function createFestivals(x) {
  const { scene, hero, save, d, story, say, sfx, vfx, cloud, reward, keep, tally } = x; let run = null, props = [];
  const S = () => x.saga(), talk = (lines, done) => story.play(lines, { scene: true, done: done || (() => {}) }), dist = (p) => Math.hypot(p.x - hero.position.x, p.z - hero.position.z), done = d.fest || (d.fest = {});
  /* only people Aiko has already met */
  const friends = () => ['mira', 'rin'].concat(save.quest >= 9 ? ['kael'] : [], save.quest >= 11 ? ['caspian'] : [], save.quest >= 13 ? ['isolde'] : [], save.quest >= 17 ? ['nyx'] : [], save.quest >= 18 ? ['ren'] : [], save.quest >= 24 ? ['neve'] : []);
  const has = (id) => friends().includes(id), pos = (id) => { const n = S().npc[id]; return n && n.g.visible ? n.g.position : null; };
  const evening = (h) => { const now = x.life().hour(); if (now > 4.5 && now < h) x.life().setHour(h); };
  function gather(r = 4.6) { const l = friends(); l.forEach((id, i) => { const a = i / l.length * 6.283 + .5; S().place(id, Math.sin(a) * r, 9.5 + Math.cos(a) * r * .8, a + Math.PI); }); }
  function end(id, lines) { talk(lines, () => { const f = FESTIVALS[id], dressed = f.wear.includes(x.wearing()), year = new Date().getFullYear(), first = done[id] !== year; done[id] = year; run = null; tally('festivals'); story.banner(f.of, f.name); reward(first ? { dust: 300 + (dressed ? 150 : 0), books: 10, trophies: 1 } : { dust: 30 }, first && dressed ? 'Dressed for ' + f.of : f.of); S().home(); keep(); }); }
  const clear = () => { for (const p of props) scene.remove(p); props = []; run = null; };

  const START = {
    diwali() {
      evening(18.8); run = { id: 'diwali', n: 0, goal: () => 'Light the diyas ' + run.n + '/9', mark: () => (run.n < 9 ? run.list.find((o) => !o.on).g.position : null) }; run.list = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283 + .2, g = new THREE.Group(); add(g, 'ball', '#b5522c', [.5, .22, .42], [0, .1, 0]); add(g, 'cone', '#b5522c', [.2, .24, .2], [0, .13, .24], [Math.PI / 2, 0, 0]); add(g, 'disc', glow('#ffcf6a', .3), .16, [0, .2, 0], [-Math.PI / 2, 0, 0]); const flame = add(g, 'cone', glow('#ffb347', 3), [.12, .34, .12], [0, .38, .14]); flame.visible = false; for (let k = 0; k < 6; k++) add(g, 'disc', glow(['#ff5d8f', '#ffd166', '#6ecbff', '#8ce99a', '#c58bff', '#ff8a3a'][k], .5), .14, [Math.sin(k * 1.047) * .5, .03, Math.cos(k * 1.047) * .5], [-Math.PI / 2, 0, 0]); g.position.set(Math.sin(a) * 10.6, .02, Math.cos(a) * 10.6); scene.add(g); props.push(g); run.list.push({ g, flame, on: false }); }
      talk([['Rin', 'You are just in time. Nine lamps, one for each house, and I have run out of hands.'], ['Aiko', 'What are they for?'], ['Rin', 'So the good things can find the door. My mother said you light them in a row, because one lamp is only a lamp, but a row is an invitation.'], ['Aiko', 'Then let us invite everybody.']]);
    },
    holi() {
      { const h = x.life().hour(); if (h > 16 || h < 7) x.life().setHour(10); } const l = friends().filter((id) => id !== 'rin').slice(0, 6); run = { id: 'holi', n: 0, left: l, goal: () => 'Throw colour: ' + run.left.length + ' still clean', mark: () => (run.left[0] ? pos(run.left[0]) : null) }; S().home();
      talk([['Rin', 'Rule one: nobody stays clean. Rule two: ask first, throw second, laugh third.'], ['Aiko', 'What if they are carrying a very old book?'], ['Rin', 'Then you wait until they put it down. We are not monsters.'], ['Narrator', 'She hands you a bag of pink powder. Your thumb is already pink.']]);
    },
    newyear() {
      evening(22.6); const l = friends().filter((id) => id !== 'mira').slice(0, 3); run = { id: 'newyear', n: 0, all: l.length, left: l, goal: () => (run.left.length ? 'Collect the wishes ' + run.n + '/' + run.all : 'Bring the wishes to the fountain'), mark: () => (run.left[0] ? pos(run.left[0]) : { x: 0, z: 9.5 }) }; S().home();
      talk([['Elder Mira', 'The clock in the tower is ten seconds early. It has been ten seconds early for forty years.'], ['Aiko', 'Has nobody fixed it?'], ['Elder Mira', 'My husband set it. He liked to be the first person in the world to say it. Go and fetch the wishes, dear. They go in the fountain at midnight.']]);
    }
  };
  const HOLI = { mira: ['I am a hundred and four. Do you know how many of these I have won?', 'Green. My colour. You remembered.'], kael: ['I saw you coming from the gate. I let you.', 'Fair warning: I have a bucket.'], caspian: ['Not the book! ...All right. All right! The book is safe. Proceed.', 'It is in my ears. How is it in my ears?'], isolde: ['A soldier does not flinch.', '...That was cold. I did not flinch.'], nyx: ['I wear black for a reason.', 'I wore black for a reason. Now I look like a sunrise. Disgusting. Do it again.'], ren: ['Mind the instrument! Good. Now: do your worst.', 'I believe the note you are looking for is "splat".'], neve: ['In the snow we only have white!', 'I am going to keep this dress forever.'] };
  const WISH = { rin: 'A year with fewer bandages. And a cat that stays.', kael: 'That the gate stays open. That I am standing at it.', caspian: 'Time to read. Failing that, somebody to read to.', isolde: 'A quiet year. If it cannot be quiet, let it be fair.', nyx: 'I wrote it in the dark on purpose. You cannot read it, can you? Good.', ren: 'One new song that nobody has to be sad to sing.', neve: 'Snow. Just one time. A small one.' };
  const COLOR = ['#ff4f9a', '#ffd23f', '#3fd07f', '#4aa8ff', '#b06bff', '#ff8a3a'], splash = (p, c, n = 34) => { cloud.emit(p.x, 1.3, p.z, { n, color: c, speed: 3.4, up: 3, grav: 2, size: .42, life: 1, bright: 1.1 }); for (let i = 0; i < 5; i++) vfx.puff(p.x + rnd(-.4, .4), 1.2, p.z + rnd(-.4, .4), c, rnd(.9, 1.5), 1.2, .5); };
  function use() {
    if (!run || story.busy()) return false; const id = (run.left || []).find((k) => pos(k) && dist(pos(k)) < 3); if (!id) return false;
    if (run.id === 'holi') { const c = COLOR[run.n % 6], p = pos(id), [a, b] = HOLI[id]; run.left.splice(run.left.indexOf(id), 1); run.n++; x.move('give', .6); sfx('pop'); talk([[x.nameOf(id), a]], () => { splash(p, c); sfx('kick'); talk([[x.nameOf(id), b]], () => { if (run && !run.left.length) { gather(); talk([['Rin', 'Aiko. Turn around.'], ['Aiko', 'Why is everyone holding a bag?']], () => { for (let i = 0; i < 6; i++) setTimeout(() => { if (!x.gone()) splash(hero.position, COLOR[i], 30); }, i * 170); sfx('burst'); end('holi', [['Narrator', 'For a moment you cannot see the village at all. Only pink, and yellow, and somebody laughing who might be you.'], ['Aiko', 'Is it in my teeth?'], ['Rin', 'It is very much in your teeth.'], ['Elder Mira', 'There are sweets on the long table and a bucket by the door. In that order, please.']]); }); } }); }); return true; }
    if (run.id === 'newyear') { run.left.splice(run.left.indexOf(id), 1); run.n++; x.move('give', .8); sfx('chime'); talk([['Aiko', 'Wishes, please. The fountain closes at midnight.'], [x.nameOf(id), '"' + WISH[id] + '"'], ['Aiko', 'Folded and safe.']]); return true; }
    return false;
  }
  const hint = () => { if (!run) return null; const id = (run.left || []).find((k) => pos(k) && dist(pos(k)) < 3); return id ? (run.id === 'holi' ? 'Throw colour at ' + x.nameOf(id) : 'Ask ' + x.nameOf(id) + ' for a wish') : null; };
  function tick(dt, t) {
    if (!run) return; if (x.away()) { clear(); return say('The festival will wait for you in the village.', 3); } if (story.busy()) return;
    if (run.id === 'diwali') { for (const o of run.list) { if (o.on) o.flame.scale.y = .34 + Math.sin(t * 14 + o.g.position.x) * .05; else if (dist(o.g.position) < 1.5) { o.on = true; o.flame.visible = true; run.n++; sfx('chime'); cloud.emit(o.g.position.x, .5, o.g.position.z, { n: 16, color: '#ffc66a', speed: 1.4, up: 3, size: .2 }); if (run.n >= 9) { gather(); x.fireworks(12); end('diwali', [['Narrator', 'Nine small flames, and then windows, and then the lamps on the boats, until the whole island looks like something spilled out of the sky.'], ['Elder Mira', 'We did not light them for years. There did not seem to be anyone to show the way.'], ['Rin', 'And now look. The good things have found the door. They are eating all the sweets.'], ['Aiko', 'Happy Diwali, everybody.']]); } } } }
    else if (run.id === 'newyear' && !run.left.length && dist({ x: 0, z: 9.5 }) < 3.6) { run.left = []; const r = run; run = { ...r, goal: () => '', mark: () => null, id: 'wait' }; gather(); talk([['Ren', 'The tower says midnight.'], ['Aiko', 'And it is wrong?'], ['Ren', 'By ten seconds.']], () => story.choose('The bell is already ringing.', ['Shout it now, ten seconds early', 'Wait ten seconds with everyone'], (i) => { x.fireworks(14); end('newyear', i ? [['Narrator', 'Ten seconds is a long time when a whole village is holding its breath. Somebody giggles at four.'], ['Everyone', 'Happy New Year!'], ['Elder Mira', 'He would have been so cross. And then he would have laughed.']] : [['Aiko', 'HAPPY NEW YEAR!'], ['Elder Mira', 'First in the world. That is how you do it.'], ['Narrator', 'Ten seconds later everybody does it again, properly. It turns out twice is better.']]); })); }
  }
  return { start(id) { if (run || story.busy()) return false; if (x.away()) { say('Festival stories begin in the village.', 3); return false; } clear(); START[id](); return true; }, use, hint, tick, on: () => !!run, goal: () => (run ? run.goal() : ''), mark: () => (run ? run.mark() : null), stop: clear, done: (id) => done[id] === new Date().getFullYear() };
}
