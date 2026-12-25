/* Garron's old forge: five weapons that no wish can give, and tempering, which makes any weapon stronger step by step. */
import * as THREE from 'three';
import { add, bake, glow, light, el, btn, box, seeded } from './kit.js';
import { ITEMS } from './data.js';
import { WEAPONS } from '../arms.js';
import { art, img } from '../art.js';
import { clearSpot } from '../saga.js';

/* what each one takes: ore, trophies, essence, dust and plants from the regions */
export const RECIPES = { skyglass: [10, 2, 300, 600, { skyegg: 3, starsalt: 4 }], emberjaw: [12, 3, 400, 700, { firebean: 4, ashroot: 3 }], tidefork: [10, 2, 300, 600, { salt: 4, lime: 3 }], mothwing: [14, 4, 500, 900, { lotus: 4, starsalt: 3 }], rootsong: [12, 3, 400, 800, { songcap: 4, honey: 3 }] };
export const temperCost = (n) => ({ ore: 2 + n * 2, essence: 60 + n * 60, dust: 60 + n * 40 });
export function createForge(x) {
  const { scene, hero, solids, d, say, sfx, keep, tally, cloud, vfx, places, party, story, buzz, move } = x; let g = null, at = null, fire = null, tab = 'make';
  d.ore = d.ore || 0;
  function build() {
    const p = places.spot('home', seeded('garron forge'), 18, 32, 3.4); at = { x: p[0], z: p[1] }; g = new THREE.Group(); const st = '#7d7886', dk = '#4a4658';
    add(g, 'box', st, [2.6, 2.2, 1.8], [0, 1.1, -1.4]); add(g, 'box', dk, [2.9, .3, 2.1], [0, 2.3, -1.4]); add(g, 'taper', st, [1.5, 2.6, 1.3], [0, 3.6, -1.5]); add(g, 'box', '#1d1622', [1.3, 1.1, .5], [0, .95, -.62]); fire = add(g, 'cone', glow('#ff8a2a', 2.6), [1, .9, .5], [0, .8, -.5]); for (let i = 0; i < 6; i++) add(g, 'rock', glow('#ff5a1f', 1.6), .28, [(i - 2.5) * .19, .46, -.42]);
    add(g, 'box', '#6b4428', [.8, .6, .7], [1.7, .3, .5]); add(g, 'box', '#3a3a48', [1.3, .3, .5], [1.7, .78, .5]); add(g, 'cone', '#3a3a48', [.4, .7, .4], [2.5, .8, .5], [0, 0, -1.571]); add(g, 'box', '#8a5a32', [.08, .08, .8], [1.5, 1, .5], [0, .6, 0]); add(g, 'box', '#4a4658', [.3, .26, .2], [1.7, 1.02, .8], [0, .6, 0]);
    add(g, 'cyl', '#6b4428', [.9, .9, .9], [-1.9, .45, .4]); add(g, 'disc', light('#6ecbff', .8, 1), .4, [-1.9, .92, .4], [-Math.PI / 2, 0, 0]); for (const s of [-1, 1]) add(g, 'box', '#6b4428', [.18, 3, .18], [s * 2.9, 1.5, .9]); add(g, 'box', '#a5472f', [6.4, .14, 3.6], [0, 3.05, -.2], [.14, 0, 0]);
    bake(g, [fire]); g.position.set(at.x, 0, at.z); g.rotation.y = Math.atan2(-at.x, -at.z); scene.add(g); clearSpot(solids, at.x, at.z); const c = Math.cos(g.rotation.y), q = Math.sin(g.rotation.y); solids.push({ x: at.x - q * 1.4, z: at.z - c * 1.4, r: 1.5, h: 3 });
  }
  const near = () => at && g.visible && Math.hypot(hero.position.x - at.x, hero.position.z - at.z) < 4.2, w = () => party().data;
  function strike(text) { move('heavy1', 1); for (const t of [0, 260, 520]) setTimeout(() => { sfx('clink'); if (!at) return; cloud.emit(at.x + Math.cos(g.rotation.y) * 1.7, 1, at.z - Math.sin(g.rotation.y) * 1.7, { n: 22, color: '#ffb347', speed: 4, up: 4, size: .14, life: .5 }); }, t); setTimeout(() => { sfx('burst'); say(text, 3); }, 800); if (buzz) buzz(60); }
  const need = (icon, name, have, n) => el('span', have >= n ? 'ok' : '', icon + ' ' + name + ' ' + Math.min(have, 9999) + '/' + n);
  function page(b, again) {
    const p = w(), sub = box('q-sub'); for (const [k, n] of [['make', 'Forge'], ['temper', 'Temper']]) sub.append(btn(tab === k ? 'on' : '', n, () => { tab = k; again(); })); b.append(sub, box('px-chips', el('span', '', '💎 Ore ' + d.ore), el('span', '', '🏵️ ' + (p.trophies || 0)), el('span', '', '💠 ' + p.essence), el('span', '', '✦ ' + p.dust)), el('p', 'px-note', tab === 'make' ? 'Weapons that no wish can give. Break bright ore in any region with a skill or a strong blow; three pieces wait in each region every day.' : 'Every step adds 1.5% attack to that weapon, up to ten steps.'));
    if (tab === 'make') for (const [id, [ore, tro, ess, dust, items]] of Object.entries(RECIPES)) { const wp = WEAPONS[id], n = p.weapons[id] || 0, can = d.ore >= ore && (p.trophies || 0) >= tro && p.essence >= ess && p.dust >= dust && Object.entries(items).every(([k, q]) => (d.items[k] || 0) >= q) && n < 5; const go = btn(can ? 'pull' : '', n >= 5 ? 'Best rank' : n ? 'Forge again' : 'Forge', () => { d.ore -= ore; p.trophies -= tro; p.essence -= ess; p.dust -= dust; for (const [k, q] of Object.entries(items)) d.items[k] -= q; p.weapons[id] = n + 1; tally('forged'); strike(n ? wp.name + ' is now rank ' + (n + 1) + '.' : wp.name + ' is yours! Give it to someone in Menu, Weapons.'); if (!n) setTimeout(() => story.banner('Forged', wp.name), 900); keep(); again(); }); go.disabled = !can;
      b.append(box('px-line px-arm', img(art('arm-' + id), 'q-arm', wp.name), box('px-text', el('strong', '', wp.name + (n ? ' · rank ' + n : '')), el('span', '', '★'.repeat(wp.rare) + ' · +' + Math.round(wp.atk * 100) + '% attack · ' + wp.text), box('px-need', need('💎', 'Ore', d.ore, ore), need('🏵️', 'Trophies', p.trophies || 0, tro), need('💠', 'Essence', p.essence, ess), need('✦', 'Dust', p.dust, dust), ...Object.entries(items).map(([k, q]) => need(ITEMS[k][1], ITEMS[k][0], d.items[k] || 0, q)))), box('px-acts', go))); }
    else { const t = p.temper || (p.temper = {}); for (const id of Object.keys(p.weapons).filter((k) => WEAPONS[k]).sort((a, c) => WEAPONS[c].rare - WEAPONS[a].rare)) { const n = t[id] || 0, c = temperCost(n), can = n < 10 && d.ore >= c.ore && p.essence >= c.essence && p.dust >= c.dust, go = btn(can ? 'pull' : '', n >= 10 ? 'Finished' : 'Temper', () => { d.ore -= c.ore; p.essence -= c.essence; p.dust -= c.dust; t[id] = n + 1; tally('forged'); strike(WEAPONS[id].name + ' +' + (n + 1)); party().refresh(); keep(); again(); }); go.disabled = !can;
      b.append(box('px-line px-arm', img(art('arm-' + id), 'q-arm', WEAPONS[id].name), box('px-text', el('strong', '', WEAPONS[id].name + (n ? ' +' + n : '')), el('span', '', n >= 10 ? 'As good as it gets' : 'Next: +' + ((n + 1) * 1.5).toFixed(1) + '% attack in all'), n < 10 ? box('px-need', need('💎', 'Ore', d.ore, c.ore), need('💠', 'Essence', p.essence, c.essence), need('✦', 'Dust', p.dust, c.dust)) : null), box('px-acts', go))); } }
  }
  return { build, page, near, mark: () => at && ({ x: at.x, z: at.z, icon: '⚒️', name: 'Forge' }), ore(n) { d.ore += n; }, tick(dt, t, zone) { if (!g) return; g.visible = zone === 'home'; if (!g.visible) return; fire.scale.y = .9 + Math.sin(t * 14) * .18; if (Math.random() < dt * 3 && Math.hypot(hero.position.x - at.x, hero.position.z - at.z) < 24) cloud.emit(at.x, 5, at.z, { n: 1, color: '#ffb36b', speed: .4, up: 1.6, grav: -.6, size: .2, life: 1.6 }); } };
}
