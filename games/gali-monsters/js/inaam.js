// Awards and daily tasks for the League's second half: city monsters, the story, the insides, the sea, festivals, the season and the Toli.
import { G, H } from './stage.js';
import { ACH } from './quests.js';
import { DEX, ORDER } from './dex.js';
import { mine } from './saath.js';

const S = () => G.S, x = (k) => S().x[k] || {}, CM = ORDER.filter(k => DEX[k].city), SEA = ['motiyaa', 'motirani', 'angleru', 'andhmachh', 'aarimachh', 'shaivaal', 'nilgaaj', 'ratnaakar'].filter(k => DEX[k]), count = (L) => L.filter(k => S().caught[k]).length, n = (k) => x('ev')[k] || 0, c = (k) => x('cnt')[k] || 0;
const A = [
  ['cm6', 'Shehar ke dost', 'Catch 6 city monsters', () => count(CM), 6, [['shahi', 2]]], ['cm18', 'Aadhe shehar', 'Catch 18 city monsters', () => count(CM), 18, [['mahamishri', 2]]], ['cm36', 'Har shehar ka yaar', 'Catch all 36 city monsters', () => count(CM), 36, [['kahani', 3], ['₹', 60000]]],
  ['kbz', 'Jagah sabki hai', 'Finish the League story', () => x('kbz').i >= 12 ? 1 : 0, 1, [['sona', 3]]], ['camp', 'Taale tode', 'Free 10 places from the Kabza gang', () => n('camp'), 10, [['mahamishri', 2]]],
  ['in3', 'Andar ki baat', 'Solve all three places inside the landmarks', () => ['gol', 'gufa', 'khandar'].filter(k => x('andar')[k]?.on || x('andar')[k]?.t).length, 3, [['mahamishri', 2], ['₹', 15000]]], ['s145', 'Ek sau paintaalis', 'Climb every step inside Golghar', () => n('steps145') ? 1 : 0, 1, [['barfi', 5]]],
  ['sea', 'Gota', 'Dive under the sea', () => n('sea') ? 1 : 0, 1, [['jal', 5]]], ['moti', 'Moti ka haar', 'Find 30 pearls', () => n('pearl'), 30, [['₹', 20000], ['jal', 10]]], ['sea8', 'Gehrai ke dost', 'Catch every sea monster, Ratnaakar too', () => count(SEA), SEA.length, [['kahani', 2]]],
  ['ut5', 'Tyohaar ka mausam', 'Be at the festival of 5 cities', () => n('utsav'), 5, [['sona', 1]]], ['kh3', 'Teen sitare', 'Win three stars in 10 festival games', () => c('khel3'), 10, [['shahi', 3]]],
  ['rk1', 'Maidan mein', 'Win a ranked match', () => c('rankwin'), 1, [['peetal', 5]]], ['rk25', 'Pachchees jeet', 'Win 25 ranked matches', () => c('rankwin'), 25, [['mahamishri', 2]]], ['rk4', 'Heere ki chamak', 'Reach the Heera tier in a season', () => mine().top, 1800, [['kahani', 1]]],
  ['tl1', 'Hum paanch', 'Be part of a Toli', () => x('toli').in ? 1 : 0, 1, [['barfi', 5]]], ['tl3', 'Haathi bhi thak gaya', 'Share the prize for 3 weekly giants', () => x('toli').prizes || 0, 3, [['sona', 1]]], ['tlk', 'Mili-juli taakat', 'Do 10,000 damage to weekly giants', () => x('toli').tot || 0, 10000, [['mahamishri', 2]]],
]; for (const [id, name, desc, val, need, rew] of A) ACH.push({ id, name, desc, val, need, rew });
/* quests.js counts how often each thing happened; these two also need to go well */
H.did.push((k, v) => { const q = k === 'khel' && v >= 3 ? 'khel3' : k === 'rank' && v && !S().x.cheat?.used ? 'rankwin' : ''; if (q) { const m = S().x.cnt ||= {}; m[q] = (m[q] || 0) + 1; } });
