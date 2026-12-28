/* Story for the six 3D worlds: an opening scene, chapters with goals, and an ending.
   One shared tale: the Static is swallowing every signal on the island, and Aiko carries the last Spark. */
const M = 'Elder Mira', A = 'Aiko', R = 'Radio', N = 'Narrator';

export const STORIES = {
  quest: { title: 'The Silent Island', open: [[N, 'One night every signal on Marketerr Island went quiet.'], [M, 'The Static did this. It feeds on anything that tries to be heard.'], [A, 'Then we make some noise. Where do I start?'], [M, 'The slimes are what it leaves behind. Come and talk to me.']],
    chapters: []  },
  dungeon: { title: 'Beneath the Tower', open: [[N, 'Under the old tower, the Static is rebuilding itself floor by floor.'], [A, 'It hid down here? Cosy. Let us ruin it.'], [R, 'Aiko, every fifth floor holds a Heart. Break them.']],
    chapters: [
      ['The Upper Halls', 'Reach floor 3', (s) => s.floor >= 3, [[R, 'Signal is fading. You are deeper than any of us have been.']]],
      ['The First Heart', 'Break the boss on floor 5', (s) => s.floor >= 6, [[A, 'One Heart down. It screamed in dial-up.'], [R, 'There is another one below.']]],
      ['Into the Deep', 'Clear floor 10', (s) => s.floor >= 11, [[N, 'The second Heart shattered and the tower above lit up for the first time in years.']]]],
    end: 'The Hearts are broken. Go as deep as you dare.' },
  survival: { title: 'The Long Night', open: [[N, 'Your boat broke on an island the maps forgot.'], [A, 'No signal. No bed. Plenty of trees.'], [R, '...if anyone hears this... light the old beacon... survive three nights...'], [A, 'Three nights. Better start chopping.']],
    chapters: [
      ['Gather', 'Collect 15 wood', (s) => s.woodTotal >= 15, [[A, 'Enough to build something. The sun will not wait.']]],
      ['First Dawn', 'Survive the first night', (s) => s.nights >= 1, [[R, 'You are still there? Good. They hate the firelight.']]],
      ['Rescue Flare', 'Survive three nights', (s) => s.nights >= 3, [[N, 'The beacon caught. Far across the water, a ship turned toward you.']]]],
    end: 'Rescue is coming. Keep surviving for score.' },
  drive: { title: 'The Last Courier', open: [[N, 'The city network is down. Messages now travel by car.'], [R, 'Courier, the hospital, the school and the radio tower are waiting on you.'], [A, 'Then nobody waits long. Light up the drop.']],
    chapters: [
      ['Urgent Parcel', 'Make 1 delivery', (s) => s.drops >= 1, [[R, 'Hospital says thank you. The next one is bigger.']]],
      ['Night Shift', 'Make 5 deliveries', (s) => s.drops >= 5, [[R, 'Whole districts are coming back online behind you.']]],
      ['City Reconnected', 'Make 10 deliveries', (s) => s.drops >= 10, [[N, 'Window by window the city woke up, following a pink car through the rain.']]]],
    end: 'The city is online. Drive on for the record.' },
  arena: { title: 'The Proving Ring', open: [[N, 'The Static built copies of every fighter it ever saw.'], [R, 'Welcome to the Ring! Tonight: one challenger, endless rivals!'], [A, 'Endless? Fine. I have all evening.']],
    chapters: [
      ['Qualifier', 'Win 2 rounds', (s) => s.round >= 3, [[R, 'The crowd has a new favourite!']]],
      ['Elements', 'Win 4 rounds', (s) => s.round >= 5, [[A, 'Fire and ice together. They never learn.']]],
      ['Champion', 'Win 7 rounds', (s) => s.round >= 8, [[N, 'The copies stopped, bowed, and faded. The Ring had a champion.']]]],
    end: 'Champion of the Ring.' },
  city: { title: 'Lights Back On', open: [[N, 'marketerr City runs on stars: small signals that carry good work.'], [A, 'The storm scattered twenty of them. I will bring them home.'], [R, 'Each building does a different job. Drop by and have a look.']],
    chapters: [
      ['Street Lamps', 'Collect 5 stars', (s) => s.stars >= 5, [[R, 'The avenue lamps are back.']]],
      ['Half the Sky', 'Collect 12 stars', (s) => s.stars >= 12, [[A, 'The fountain is running. Listen to that.']]],
      ['Festival', 'Collect all 20 stars', (s) => s.stars >= 20, [[N, 'The whole town came out. Nothing was silent any more.']]]],
    end: 'The city is shining.' }
};

import { tr, hers, WOMEN } from './plus/lang.js';
const AUTO = [['Auto: on', 1], ['Auto: fast', .45], ['Auto: off', 0]]; let auto = 0; try { auto = Math.max(0, Math.min(2, Number(localStorage.getItem('mk:w3:auto')) || 0)); } catch (e) { /* private mode */ }
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

export function createStory(mode, box, stat, onChapter) {
  const S = STORIES[mode];
  const top = el('div', 'w3-bar-a'), bot = el('div', 'w3-bar-b'), talk = el('div', 'w3-talk'), who = el('b'), line = el('p'), next = el('button', 'w3-next', 'Next ▸'), skip = el('button', 'w3-skip', 'Skip story'), pace = el('button', 'w3-auto', AUTO[auto][0]), track = el('div', 'w3-track'), card = el('div', 'w3-card');
  next.type = skip.type = pace.type = 'button'; pace.title = 'How the story moves on by itself'; pace.onclick = () => { auto = (auto + 1) % 3; pace.textContent = AUTO[auto][0]; hold = 0; try { localStorage.setItem('mk:w3:auto', String(auto)); } catch (e) { /* private mode */ } }; talk.append(who, line, next, pace); box.append(top, bot, talk, skip, track, card);
  const picks = el('div', 'w3-picks'); talk.insertBefore(picks, next);
  const shoutBox = el('div', 'w3-shout'); let shoutT = 0; box.append(shoutBox);
  /* one line spoken in the middle of a fight */
  function shout(name, text) { text = tr(text); shoutBox.replaceChildren(el('b', '', name), el('span', '', text)); shoutBox.classList.add('on'); shoutT = 2.8; box.dispatchEvent(new CustomEvent('w3shout', { detail: [name, text] })); }
  let cine = true, queue = S.open.slice(), shown = 0, words = [], spans = [], hold = 0, cardT = 0, ch = -1, t = 0, done = false, after = null, choosing = false;
  function setCine(v) { cine = v; box.classList.toggle('w3-cine', v); }
  function show() {
    picks.replaceChildren(); choosing = false;
    let q = queue.shift();
    if (!q) {
      talk.style.display = 'none'; const fn = after; after = null;
      if (cine) { setCine(false); if (!fn) banner('Story', S.title); }
      if (fn) fn(); return;
    }
    if (q[1] && tr(q[1]) !== q[1]) { q = q.slice(); q[1] = WOMEN.has(q[0]) ? hers(tr(q[1])) : tr(q[1]); }
    who.textContent = q[0]; talk.dataset.who = q[0]; box.dispatchEvent(new CustomEvent('w3line', { detail: q })); words = q[1].split(' '); shown = 0; hold = 0; next.style.display = ''; pace.style.display = cine ? '' : 'none'; talk.style.display = '';
    spans = words.map((w, i) => { const s = el('span', 'on', w + ' '); s.style.animationDelay = i * 55 + 'ms'; return s; }); shown = spans.length; line.replaceChildren(...spans);
  }
  /* lines: [[speaker, text]]; scene pauses the world with the cinematic bars */
  function play(lines, o = {}) { queue = lines.slice(); after = o.done || null; if (o.scene) setCine(true); show(); }
  function choose(question, options, cb) {
    queue = []; after = null; setCine(true); choosing = true; who.textContent = 'Your choice'; talk.dataset.who = 'choice'; line.textContent = tr(question); spans = []; next.style.display = pace.style.display = 'none'; talk.style.display = '';
    picks.replaceChildren(...options.map((label, i) => { const b = el('button', 'w3-pick', label); b.type = 'button'; b.onclick = () => { choosing = false; picks.replaceChildren(); talk.style.display = 'none'; setCine(false); cb(i); }; return b; }));
  }
  function banner(small, big) { card.replaceChildren(el('small', '', small), el('strong', '', big)); card.classList.remove('on'); void card.offsetWidth; card.classList.add('on'); cardT = 3.2; }
  function advance() { if (!choosing) show(); }
  next.onclick = advance;
  skip.onclick = () => { if (choosing) return; queue = []; show(); };
  box.classList.add('w3-cine'); show();
  return {
    cine: () => cine,
    time: () => t,
    advance, play, choose, banner, shout,
    abort() { queue = []; after = null; choosing = false; picks.replaceChildren(); talk.style.display = 'none'; setCine(false); },
    objective: (x) => { if (track.textContent !== x) track.textContent = x; },
    busy: () => talk.style.display !== 'none',
    step(dt) {
      t += dt; if (shoutT > 0) { shoutT -= dt; if (shoutT <= 0) shoutBox.classList.remove('on'); }
      if (talk.style.display !== 'none' && !choosing) {
        const k = cine ? AUTO[auto][1] : 1; hold += dt; if (k && hold > ((cine ? 4.5 : 3.8) + spans.length * .055) * k) show();
      }
      if (cardT > 0) { cardT -= dt; if (cardT <= 0) card.classList.remove('on'); }
      if (cine || done || !stat) return;
      const s = stat();
      let i = 0; while (i < S.chapters.length && S.chapters[i][2](s)) i++;
      if (ch === -1) { ch = i; if (i < S.chapters.length) banner('Chapter ' + (i + 1), S.chapters[i][0]); }
      else if (i > ch) {
        queue = S.chapters[i - 1][3].slice(); show(); ch = i;
        if (i < S.chapters.length) banner('Chapter ' + (i + 1), S.chapters[i][0]); else banner('The End', S.end);
        if (onChapter) onChapter(i);
      }
      if (i >= S.chapters.length) { done = true; track.textContent = '★ ' + S.end; } else track.textContent = 'Chapter ' + (i + 1) + ' · ' + S.chapters[i][1];
    }
  };
}
