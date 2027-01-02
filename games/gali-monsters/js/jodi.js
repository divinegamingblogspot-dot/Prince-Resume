// Jodi Akhada: a ladder of eight pairs, two against two, and then pairs without end.
import { G, H, v3, toast, say, ask, scene, pickOf, Sound, sheet, wait } from './stage.js';
import { NPCS, N } from './story.js';
import { battle, alive, give, kinds } from './battle.js';
import { DEX, ORDER, formAt, make, jodiName } from './dex.js';
import { L } from './lands.js';

const S = () => G.S, X = () => G.S.x, top = () => Math.max(1, ...S().team.map(m => m.lv));
/** name, the four they bring, least level, what they say, what you win */
const PAIRS = [
  ['Golu aur Molu', ['chaiku', 'mirchu', 'kabutu', 'matkoo'], 14, L('Hum do hain. Khaana ek plate. Gussa bhi ek.', 'There are two of us. One plate. One temper.'), [['₹', 800], ['barfi', 2]]],
  ['Seeta aur Geeta', ['baadalu', 'bijlu', 'titihari', 'taarkauwa'], 20, L('Ek paani daalegi, ek bijli. Samajh gaye?', 'One pours the water, one brings the current. Understood?'), [['₹', 1200], ['peetal', 3]]],
  ['Lohar Brothers', ['raakhu', 'pankhu', 'kabaadbot', 'raakhpankh'], 26, L('Bhatti garam hai. Loha bhi.', 'The furnace is hot. So is the iron.'), [['₹', 1800], ['suraj', 1]]],
  ['Jai aur Veeru', ['baghraja', 'shikrabaaz', 'bhaalupati', 'ajdahaar'], 32, L('Yeh dosti todni hai toh pehle hum dono ko harao.', 'Want to break this friendship? Beat us both first.'), [['₹', 2400], ['dosti', 1]]],
  ['Raat Rani Sisters', ['chamkaal', 'ulloostaad', 'chandratori', 'indradhanu'], 38, L('Aankhein band karo. Ab sapna shuru.', 'Close your eyes. The dream starts now.'), [['₹', 3000], ['chaand', 1], ['raat', 5]]],
  ['Himalay Jodi', ['himtendua', 'dhundhraj', 'yakraj', 'kohraa'], 44, L('Upar se aaye hain. Thand saath laaye hain.', 'We came down from above. We brought the cold.'), [['₹', 4000], ['shahi', 2]]],
  ['Naag-Nagin', ['ajdahaadhish', 'naagmanik', 'gaganpatang', 'naagmanik'], 50, L('Been mat bajaana. Hum khud naachte hain.', 'No need for the flute. We dance on our own.'), [['₹', 5500], ['mahamishri', 1]]],
  ['Ustad Jugalbandi', ['garjanveer', 'whaleshwar', 'gajadhiraj', 'dhundhraj'], 58, L('Yeh aakhri seedhi hai. Iske upar sirf taaliyan hain.', 'This is the last step. Above it there is only applause.'), [['₹', 9000], ['kahani', 2], ['sona', 1]]],
];
const RANK = ['Akela', 'Naya Jodidaar', 'Jodidaar', 'Pakka Jodidaar', 'Jodi Number 4', 'Jodi Number 3', 'Jodi Number 2', 'Jodi Number 1', 'Jugalbandi Ustad'];
const pay = (R) => { for (const [k, n] of R) k === '₹' ? S().money += n : give(k, n); };
async function ladder() {
  let go = 0; const at = X().jodi || 0;
  await scene('jugal', async () => {
    await say('jugal', at ? L(`Aa gaye, ${RANK[Math.min(at, 8)]}? Jodi taiyaar hai?`, `Back again, ${RANK[Math.min(at, 8)]}? Is your pair ready?`) : L('Yeh Jodi Akhada hai. Yahan akela koi nahi ladta. Do tumhare, do hamare.', 'This is the Jodi Akhada. Nobody fights alone here. Two of yours, two of ours.'));
    if (!at) await say('jugal', L('Dono saath tike rahe toh Jodi bharti hai. Do bindi bhar jaayein, phir dono ek saath waar karte hain.', 'While both stay standing, the Jodi meter fills. At two dots, both strike as one.'));
    if (S().badges.length < 1) return say('jugal', L('Pehle ek billa le aao.', 'Win your first billa, then come.')); if (alive().length < 2) return say('jugal', L('Do taiyaar monster chahiye.', 'You need two monsters that can stand.'));
    const k = await ask([at < 8 ? `${PAIRS[at][0]} se ladna hai` : 'Nayi jodi bulao', 'Jodi ka matlab samjhao', 'Baad mein']); if (k === 0) go = 1; if (k === 1) { const [a, b] = alive(), nm = jodiName(DEX[a.id].type, DEX[b.id].type); await say('jugal', L(`Har do type ka apna naam hai. Tumhare aage ke do milkar banaate hain: ${nm}.`, `Every two types have a name together. Your first two make: ${nm}.`)); }
  });
  if (!go) return; const lvl = (l) => Math.min(95, Math.max(l, top() - 3)); let foes, title, prize;
  if (at < 8) { const [n, ids, l, hi, rew] = PAIRS[at]; await scene('jugal', () => say('jugal', hi, { name: n })); foes = ids.map((id, i) => { const q = lvl(l + (i > 1 ? 1 : 0)); return make(formAt(id, q), q); }); title = n; prize = rew; }
  else { const P = ORDER.filter(k => DEX[k].final && !DEX[k].leg && !DEX[k].fest && !DEX[k].animal), q = lvl(60) + Math.min(5, (X().jodiX || 0) >> 1); foes = Array.from({ length: 4 }, () => make(pickOf(P), Math.min(100, q))); title = `Jodi ${(X().jodiX || 0) + 1}`; prize = [['₹', 3000 + (X().jodiX || 0) * 300], ['peetal', 2]]; }
  const r = await battle({ foes, duo: 1, trainer: 1, title, noRun: 1, smart: Math.min(1, .55 + at * .06), maha: at >= 6 ? 1 : 0, at: v3(-20, 0, 1.2) });
  if (r !== 'win') return; pay(prize); if (at < 8) { X().jodi = at + 1; Sound.play('quest'); toast(`${RANK[at + 1]}! ${at + 1} of 8 pairs beaten`, 4); G.did('jodi', at + 1); } else { X().jodiX = (X().jodiX || 0) + 1; toast(`${X().jodiX} pairs beyond the ladder`, 3); } G.hud(); G.save();
}
NPCS.push(N('jugal', 'bhaiya|{"top":"#c9185b","bottom":"#f0eee8"}', 'Jugal Ustad', 'bazaar', [-20.6, 0, 4.6], 2.3, () => G.on('jodi') ? ladder() : scene('jugal', () => say('jugal', L('Aaj akhada band hai.', 'The akhada is closed today.'))), { reach: 2.2 }));
export { PAIRS, RANK };
