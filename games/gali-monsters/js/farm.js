// The terrace farm: eight pots on Dadi's roof. Plant, water, pick, and turn the harvest into matke and medicine.
import * as THREE from 'three';
import { G, H, v3, clamp, toast, sheet, Sound, pickOf, esc, wait } from './stage.js';
import { panel } from './home.js';
import { give, has } from './battle.js';
import { ITEMS, DEX } from './dex.js';
import { POT } from './world.js';

const S = () => G.S, F = () => { const f = (G.S.x.farm ||= { p: Array(8).fill(null), h: 0, n: 0 }); while (f.p.length < 8) f.p.push(null); return f; };
/** seed: name, price, hours to grow, what you pick, leaf, fruit, shape */
export const CROPS = {
  s_sabzi: ['Sabzi ke beej', 40, 14, [['sabzi', 3]], '#3f8b2f', '#e0402a', 'bush'], s_gehu: ['Gehu ke daane', 40, 16, [['aata', 3]], '#b8a84a', '#e8c46a', 'reed'], s_mirch: ['Mirchi ke beej', 60, 18, [['masala', 3]], '#2f7a34', '#d8201c', 'bush'], s_ganna: ['Ganne ki kalam', 60, 20, [['meetha', 3]], '#7ab04a', '#c8d878', 'reed'],
  s_tulsi: ['Tulsi ke beej', 80, 18, [['tulsi', 2]], '#3a7a44', '#8a5ab8', 'bush'], s_genda: ['Gende ke beej', 120, 24, [['sadiphool', 2]], '#3f8b2f', '#ff9a1c', 'flower'], s_nimbu: ['Nimbu ka paudha', 260, 36, [['nimbu', 1], ['tulsi', 1]], '#2f7a34', '#e8e03a', 'tree'],
  s_matka: ['Matka Bel', 320, 40, [['pakka', 4], ['?', 1]], '#4f8a34', '#b5532c', 'vine'], s_raat: ['Raat Rani ki kalam', 420, 48, [['khaasdhoop', 1], ['raat', 2]], '#2a6a5a', '#f4f0ff', 'flower'], s_jaadu: ['Jaadui Beej', 0, 72, [['mishri', 1], ['!', 1]], '#3a8ab8', '#ffe08a', 'tree'],
};
for (const k in CROPS) ITEMS[k] = [CROPS[k][0], k === 's_jaadu' ? 'Nobody sells these. Sky chests, golden circles and giants drop them.' : 'Plant it on the terrace.', CROPS[k][1], 'mat'];
const BENCH = [['pakka', 3, { koyla: 1, sabzi: 1 }], ['raat', 2, { sadiphool: 1, koyla: 1 }], ['jal', 2, { moti: 1 }], ['angaar', 2, { lavastone: 1, masala: 1 }], ['sapna', 2, { sadiphool: 2, doodh: 1 }], ['samay', 2, { retsona: 2 }], ['haldi', 2, { masala: 1, doodh: 1 }], ['kadha', 2, { tulsi: 1, masala: 1, meetha: 1 }], ['sanjeev', 1, { tulsi: 2, sadiphool: 1 }], ['josh', 1, { masala: 2 }], ['phurti', 1, { meetha: 2 }], ['khaasdhoop', 1, { sadiphool: 2, tulsi: 1, masala: 1 }], ['mishri', 1, { meetha: 3, taara: 1 }]];
const AT = Array.from({ length: 8 }, (_, i) => [-12.6 + i * 1.16, -3.75]), BX = [-12.9, -1.3], ROOF = 3.4, on = () => G.on('farm') && S().ch >= 9;
const need = (c) => CROPS[c][2], stage = (q) => clamp(q.g / need(q.c), 0, 1), dry = (q) => F().h > q.w;
const lead = (t) => { const m = S().team[0]; return m && m.hp > 0 && DEX[m.id].types.includes(t); };

// ---------- time on the terrace: the game clock, or real minutes when that clock is stopped
let last = null, slow = 0;
H.tick.push((dt) => {
  const s = S(); if (!s || G.mode === 'title') return; const now = s.day * 24 + s.hour; let d = 0;
  if (s.opts.clock) { if (last !== null) d = clamp(now - last, 0, 30); last = now; } else { last = null; d = G.mode === 'play' ? dt / 42 : 0; }
  if (!s.x.farm) return; const f = F(); f.h += d; slow += d; if (slow < .08) return; const u = slow; slow = 0; const rain = G.W.storm > .35 && !G.W.R.cold;
  for (const q of f.p) if (q) { if (rain) q.w = Math.max(q.w, f.h + 8); q.g = Math.min(need(q.c), q.g + u * (dry(q) ? .25 : 1) * (lead('Patta') ? 1.4 : 1) * (G.rate?.('farm') || 1)); }
  draw();
});

// ---------- what it looks like
let grp = null; const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .75, ...o }), leafG = new THREE.SphereGeometry(1, 8, 6), stemG = new THREE.CylinderGeometry(.5, .7, 1, 6).translate(0, .5, 0);
const potMat = M('#a8502c'), soil = M('#3a241a'), wetS = M('#1e120c'), discG = new THREE.CylinderGeometry(.37, .37, .05, 16);
function plant(c, k) {
  const g = new THREE.Group(), [, , , , leaf, fruit, kind] = CROPS[c], L = M(leaf), L2 = M(new THREE.Color(leaf).offsetHSL(.02, .05, .08)), R = M(fruit, c === 's_jaadu' || c === 's_raat' ? { emissive: fruit, emissiveIntensity: .7 } : {}), ripe = k > .72, rnd = ((s) => () => (s = (s * 16807) % 2147483647) / 2147483647)(c.charCodeAt(2) * 991 + 7);
  const put = (geo, m, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.rotation.set(rx, ry, rz); q.castShadow = true; g.add(q); return q; };
  if (k < .12) { put(leafG, L, .03, .05, 0, .05, .02, .03, 0, 0, .5); put(leafG, L, -.03, .05, 0, .05, .02, .03, 0, 0, -.5); return g; }
  if (kind === 'reed') { for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .05 + .17 * Math.sqrt(i / 9), h = (.5 + rnd() * .35) * k * 1.25; put(stemG, L, Math.cos(a) * r, 0, Math.sin(a) * r, .022, h, .022, Math.sin(a) * .12, 0, -Math.cos(a) * .12); for (let j = 0; j < 2; j++) put(leafG, L2, Math.cos(a) * (r + .07), h * (.4 + j * .3), Math.sin(a) * (r + .07), .12 * k, .012, .026, 0, -a + j, .5); if (ripe) put(leafG, R, Math.cos(a) * (r + h * .12), h * 1.02, Math.sin(a) * (r + h * .12), .035, .1, .035); } return g; }
  const tall = kind === 'tree' ? .62 : kind === 'vine' ? .95 : .34, h = tall * k; put(stemG, kind === 'tree' ? M('#6a4a30') : L, 0, 0, 0, kind === 'tree' ? .05 : .03, h, kind === 'tree' ? .05 : .03); if (kind === 'vine') for (const x of [-.2, .2]) put(stemG, M('#a8865a'), x, 0, 0, .025, 1.05, .025, 0, 0, -x * .6);
  const n = kind === 'tree' ? 26 : kind === 'vine' ? 20 : 18; for (let i = 0; i < n; i++) { const a = i * 2.4, y = kind === 'vine' ? h * (i / n) : h * .55 + rnd() * h * (kind === 'tree' ? .8 : .7), r = (kind === 'tree' ? .13 + rnd() * .17 : kind === 'vine' ? .1 + rnd() * .12 : .07 + rnd() * .16) * k; put(leafG, i % 3 ? L : L2, Math.cos(a) * r, y, Math.sin(a) * r, .085 * (.5 + k * .6), .016, .05 * (.5 + k * .6), rnd() * .8 - .4, -a, .35 - rnd() * .5); }
  if (ripe) { const m = kind === 'vine' ? 4 : kind === 'flower' ? 6 : 7; for (let i = 0; i < m; i++) { const a = i * 2.1 + .5, r = (kind === 'vine' ? .17 : .17) * k, y = kind === 'flower' ? h * 1.15 + (i % 3) * .06 : kind === 'vine' ? h * (.3 + i * .18) : h * .6 + (i % 3) * h * .22; if (kind === 'flower') { for (let j = 0; j < 7; j++) put(leafG, R, Math.cos(a) * r + Math.cos(j * .9) * .035, y, Math.sin(a) * r + Math.sin(j * .9) * .035, .032, .016, .032); put(leafG, M('#7a3a10'), Math.cos(a) * r, y + .012, Math.sin(a) * r, .018, .014, .018); } else if (kind === 'vine') put(leafG, R, Math.cos(a) * r, y, Math.sin(a) * r, .07, .075, .07); else put(leafG, R, Math.cos(a) * r, y, Math.sin(a) * r, .034, .034 * (c === 's_mirch' ? 2.1 : 1), .034); } }
  return g;
}
let sig = [];
function draw(force) {
  if (!grp) return; F().p.forEach((q, i) => { const k = q ? stage(q) : 0, s = q ? `${q.c}${Math.round(k * 8)}${dry(q) ? 'd' : 'w'}` : '-'; if (!force && sig[i] === s) return; sig[i] = s; const g = grp.children[i], o = g.userData.plant; if (o) { o.removeFromParent(); o.traverse(m => m.isMesh && m.material.dispose()); } g.userData.soil.material = q && !dry(q) ? wetS : soil; if (q) { const p = plant(q.c, k); p.position.y = .27; p.scale.setScalar(1.15); g.add(p); g.userData.plant = p; } else g.userData.plant = null; });
}
H.leave.push(() => { grp?.removeFromParent(); grp = null; });
H.enter.push((id) => {
  if (id !== 'mohalla' || !on()) return; grp = new THREE.Group(); sig = [];
  AT.forEach(([x, z]) => { const g = new THREE.Group(), p = new THREE.Mesh(POT, potMat), d = new THREE.Mesh(discG, soil); p.scale.setScalar(.42); p.castShadow = p.receiveShadow = true; d.position.y = .27; d.scale.setScalar(.44); g.add(p, d); g.userData.soil = d; g.position.set(x, ROOF, z); grp.add(g); });
  const b = new THREE.Group(), w = M('#8a5a34'), bx = (sx, sy, sz, x, y, z, m = w) => { const q = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; b.add(q); }; bx(1.3, .06, .6, 0, .72, 0); for (const x of [-.58, .58]) for (const z of [-.24, .24]) bx(.06, .7, .06, x, .35, z); bx(.34, .2, .24, -.38, .85, 0, M('#c9185b')); bx(.2, .26, .2, .1, .88, .05, M('#1f9a94')); bx(.16, .16, .16, .42, .83, -.05, M('#f2b32a')); b.position.set(BX[0], ROOF, BX[1]); b.rotation.y = Math.PI / 2; grp.add(b); G.W.R.group.add(grp); draw(1);
});

// ---------- what you can do there
const splash = (i) => { const [x, z] = AT[i]; G.fx.burst(v3(x, ROOF + .9, z), 16, ['#7ad0ff', '#cfeeff'], .8, { life: .6, size: .04, g: -6 }); };
function water(i) { const f = F(), all = lead('Paani') ? f.p.map((q, j) => q && dry(q) ? j : -1).filter(j => j >= 0) : [i]; G.hero.want = { point: 1 }; setTimeout(() => G.hero.want = {}, 700); Sound.play('splash'); for (const j of all) { f.p[j].w = f.h + 24; splash(j); } draw(1); if (all.length > 1) toast(`${DEX[S().team[0].id].name} watered ${all.length} pots`); G.save(); }
const MATKE = ['tez', 'jaal', 'angaar', 'bhaari', 'samay', 'sapna', 'dohra', 'kismat'];
function pick(i) { const f = F(), q = f.p[i], got = CROPS[q.c][3].map(([k, n]) => k === '?' ? [pickOf(MATKE), 2] : k === '!' ? [Math.random() < .25 ? 'kahani' : Math.random() < .5 ? 'shahi' : 'mahamishri', 1] : [k, n + (Math.random() < .25 ? 1 : 0)]); for (const [k, n] of got) give(k, n); f.p[i] = null; f.n++; const [x, z] = AT[i]; G.fx.burst(v3(x, ROOF + .7, z), 26, [CROPS[q.c][5], '#fff', '#ffe08a'], 1.6, { life: .8, size: .06, add: .6 }); Sound.play('catch'); toast(got.map(([k, n]) => `${n} ${ITEMS[k][0]}`).join(', '), 3); draw(1); G.did('farm', f.n); G.hud(); G.save(); }
async function sow(i) { const own = Object.keys(CROPS).filter(c => has(c)), m0 = G.mode; if (!own.length) { toast('No seeds yet. The box beside the stairs sells them', 3); return box(); } G.halt(); G.mode = 'menu'; const k = await sheet('What will you plant?', own.map(c => ({ t: CROPS[c][0], s: `${CROPS[c][2]} game hours. Gives ${CROPS[c][3].map(([q, n]) => q === '?' ? 'a special matka' : q === '!' ? 'something rare' : `${n} ${ITEMS[q][0]}`).join(' and ')}`, r: '×' + has(c), dot: CROPS[c][5] })), { close: 'Not now' }); G.mode = m0; if (k < 0) return; give(own[k], -1); F().p[i] = { c: own[k], g: 0, w: F().h }; Sound.play('clay'); draw(1); toast(`${CROPS[own[k]][0]} planted. Now water it`); G.save(); }
/** seeds on one side, the bench on the other */
export const box = () => panel('farm', 'Terrace box', (el) => {
  const draw2 = () => { const s = S(), f = F(); el.innerHTML = `<p class="money">₹${s.money.toLocaleString('en-IN')}</p><h3 class="sec">Seeds from Sharma ji</h3><div class="items">${Object.keys(CROPS).filter(c => CROPS[c][1]).map(c => `<button data-b="${c}" ${s.money < CROPS[c][1] ? 'disabled' : ''}><b>${CROPS[c][0]}</b><em>₹${CROPS[c][1]}</em><small>You have ${has(c)}. Ready in ${CROPS[c][2]} game hours (about ${Math.round(CROPS[c][2] * .7)} minutes of play)</small></button>`).join('')}</div><h3 class="sec">Make something</h3><div class="items">${BENCH.map(([o, n, N], i) => `<button data-m="${i}" ${Object.entries(N).every(([k, q]) => has(k) >= q) ? '' : 'disabled'}><b>${ITEMS[o][0]}${n > 1 ? ' ×' + n : ''}</b><em>Make</em><small>${Object.entries(N).map(([k, q]) => `${ITEMS[k][0]} ${has(k)}/${q}`).join(', ')}</small></button>`).join('')}</div><p>Harvests so far: ${f.n}. Water lasts one day, and rain waters for free. A Paani leader waters every pot at once, and a Patta leader makes plants grow faster.</p>`;
    el.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const c = b.dataset.b; if (s.money < CROPS[c][1]) return; s.money -= CROPS[c][1]; give(c, 1); Sound.play('ui'); draw2(); }); el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const [o, n, N] = BENCH[b.dataset.m]; if (!Object.entries(N).every(([k, q]) => has(k) >= q)) return; for (const k in N) give(k, -N[k]); give(o, n); Sound.play('catch'); toast(`${ITEMS[o][0]}${n > 1 ? ' ×' + n : ''}`); G.did('craft', o); draw2(); }); };
  draw2(); });
H.acts.push((t) => { if (!grp || S().region !== 'mohalla') return; const f = F(); AT.forEach(([x, z], i) => { const q = f.p[i], p = v3(x, ROOF, z); if (!q) return t(p, 1.25, 'Plant something', () => sow(i), .4); const k = stage(q), n = CROPS[q.c][0].split(' ')[0]; if (k >= 1) t(p, 1.25, `Pick the ${n}`, () => pick(i), -.6); else if (dry(q)) t(p, 1.25, `Water the ${n}`, () => water(i), -.2); else t(p, 1, `${n}: ${Math.round(k * 100)}% grown`, () => toast(`About ${Math.max(1, Math.round((need(q.c) - q.g) * .7))} more minutes`), .6); }); t(v3(BX[0], ROOF, BX[1]), 1.5, 'Open the terrace box', box, -.3); });
(G.apps ||= {}).farm = async () => { if (!on()) return toast('The terrace is closed right now'); const f = F(), r = f.p.filter(q => q && stage(q) >= 1).length, d = f.p.filter(q => q && stage(q) < 1 && dry(q)).length, m0 = G.mode; G.mode = 'menu'; const k = await sheet('Terrace farm', [{ t: 'Go to the terrace', s: 'Dadi’s roof, next to the stairs', dot: '#3f8b2f' }, { t: 'Open the terrace box', s: 'Seeds, and the bench', dot: '#c9185b' }], { note: `${f.p.filter(Boolean).length} of 8 pots planted. ${r} ready to pick, ${d} thirsty.`, close: 'Back' }); G.mode = m0 === 'menu' ? 'play' : m0; if (k === 1) return box(); if (k === 0) { if (G.ride) return toast('Get off first'); await G.goTo('mohalla', [-10.6, ROOF, -2.3], Math.PI, { quiet: 1 }); } };
G.farmOf = F;
const css = document.createElement('style'); css.textContent = '.a-farm{background:#3f8b2f}.a-fly{background:#3a8ad8}.a-raid{background:#7a1420}.farm .items{margin-bottom:6px}'; document.head.append(css);
