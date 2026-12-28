/* Far-off regions reached by waypoint: cities and wilds with their own world bosses, which return every day;
   daily commissions and the reset clock. */
import * as THREE from 'three';
import { toon, time } from './gfx.js';
import { NOISE } from './realism.js';
import { relieve, PICK, LAY } from './relief.js';
import { glass } from './plus/glass.js';
import { CONF } from './conf.js';
import { event } from './events.js';
import { buildMoon, shapeMoth } from './plus/isles.js';
import { buildReef, shapeInk } from './plus/reef.js';

/* the game day turns over at 4 in the morning, the week on Monday */
export const dayKey = (now = new Date()) => new Date(now - CONF.resetHour * 36e5).toDateString();
export function untilReset(now = new Date()) { const t = new Date(now); t.setHours(CONF.resetHour, 0, 0, 0); if (t <= now) t.setDate(t.getDate() + 1); const m = Math.ceil((t - now) / 6e4); return Math.floor(m / 60) + 'h ' + (m % 60) + 'm'; }

export const ZONES = {
  home: { name: 'Marketerr Village', x: 0, z: 0, text: 'Friends, quests and the lighthouse.' },
  sand: { name: 'Sandhaven City', x: 600, z: 0, ground: '#e2bc74', sky: '#f3b46a', boss: ['Dune Colossus', '#b9772f', 1400], text: 'A walled desert city. World boss: Dune Colossus.' },
  frost: { name: 'Frostpeak Town', x: -600, z: 0, ground: '#dfeaf4', sky: '#9fc4e8', boss: ['Rime Wyrm', '#59a9e0', 1800], text: 'Snow roofs and ice spires. World boss: Rime Wyrm.' },
  neon: { name: 'Neon Harbor', x: 0, z: 600, ground: '#2a2f4a', sky: '#171033', boss: ['Signal Eater', '#ff3d9a', 2200], text: 'A night city of glowing towers. World boss: Signal Eater.' },
  cove: { name: 'Pirate Cove', x: 600, z: 600, ground: '#e8d29a', sky: '#5fb8e8', boss: ['Drowned Admiral', '#2f8f8a', 2400], text: 'A beach, a tall ship and Captain Marisol. World boss: Drowned Admiral.' },
  ember: { name: 'Ember Caldera', x: 0, z: -600, ground: '#3a2320', sky: '#57170f', boss: ['Cinder Tyrant', '#ff5a1f', 2800], text: 'Lava fields. The hardest world boss: Cinder Tyrant.' },
  grove: { name: 'Whisperwood Grove', x: -600, z: 600, ground: '#4f8a4a', sky: '#8fd3a8', boss: ['Thorn Matriarch', '#5a8f2f', 2600], text: 'An old forest of giant trees and lights. World boss: Thorn Matriarch.' },
  skyreach: { name: 'Skyreach Ruins', x: 600, z: -600, ground: '#cfd3e6', sky: '#7aa6ff', boss: ['Storm Regent', '#7c6cff', 3200], text: 'Broken temples above the clouds. World boss: Storm Regent.' },
  moon: { name: 'Moonwell Isles', x: -1200, z: 0, ground: '#8f9cd6', sky: '#2b3a86', boss: ['Tide Moth', '#8fb4ff', 3400], text: 'White houses, blue trees and a well that holds the moon. World boss: Tide Moth.' },
  reef: { name: 'Sunken Archive', x: -1200, z: 600, ground: '#cdbf95', sky: '#1f7f93', boss: ['Inkwell Leviathan', '#4b3f9a', 3800], text: 'A town of shells under a dome of air, where every answer is read once. World boss: Inkwell Leviathan.' },
  house: { name: 'Your home', x: -600, z: -600, sky: '#9fd3ff', ground: '#b98a5a', text: 'Living room, bedroom and balcony. Decorate it and invite a friend.', boss: null, house: true }
};
const TASKS = [['kills', 'Defeat 12 enemies', 12], ['chests', 'Open 2 loot chests', 2], ['boss', 'Beat a world boss', 1], ['burst', 'Use a burst 2 times', 2], ['love', 'Spend time with a companion', 1]];

/* one wall pattern for each town, painted in the shader: courses of brick, planks or panels, and windows with somebody at home */
const WALL = {
  sand: 'vec2 c = vec2(u * 1.1 + step(1., mod(v * 2.2, 2.)) * .5, v * 2.2); float g = min(min(fract(c.x), 1. - fract(c.x)), min(fract(c.y), 1. - fract(c.y))); diffuseColor.rgb *= (.88 + mkH(floor(c)) * .2) * mix(.74, 1., smoothstep(.0, .09, g)) * (.9 + mkF(vec2(u, v) * 3.) * .2);',
  frost: 'float b = fract(v * 2.6); diffuseColor.rgb *= (.84 + mkH(vec2(floor(v * 2.6), 3.)) * .22) * mix(.62, 1., smoothstep(0., .1, b)) * (.86 + mkN(vec2(u * 1.4, v * 22.)) * .26); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.93, .97, 1.), smoothstep(.55, .0, v + mkF(vec2(u * 1.6, 2.)) * .5 - .25) * .9);',
  neon: 'vec2 c = vec2(u * .8, v * .8); float g = min(min(fract(c.x), 1. - fract(c.x)), min(fract(c.y), 1. - fract(c.y))); diffuseColor.rgb *= (.8 + mkH(floor(c)) * .5) * mix(.45, 1., smoothstep(.0, .05, g)); mkGlow += vec3(.1, .5, .7) * smoothstep(.03, 0., g) * .25;',
  ember: 'float cr = abs(mkF(vec2(u, v) * .9) - .5); diffuseColor.rgb *= .7 + mkF(vec2(u, v) * 2.4) * .7; mkGlow += vec3(1.6, .42, .08) * smoothstep(.035, 0., cr) * (.55 + .35 * sin(mkT * 1.4 + u + v));',
  grove: 'diffuseColor.rgb *= .62 + mkN(vec2(u * 7., v * .8 + mkN(vec2(u * 3., v)) * 2.)) * .7; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.28, .5, .22), smoothstep(.55, .7, mkF(vec2(u, v) * 1.1)) * .7);',
  skyreach: 'vec2 c = vec2(u * .7 + step(1., mod(v * 1.4, 2.)) * .5, v * 1.4); float g = min(min(fract(c.x), 1. - fract(c.x)), min(fract(c.y), 1. - fract(c.y))); diffuseColor.rgb *= (.9 + mkH(floor(c)) * .14) * mix(.72, 1., smoothstep(.0, .05, g)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .55, .4), smoothstep(.56, .7, mkF(vec2(u, v) * .8)) * .5);'
};
const PANE = { sand: ['1.9', '1.7', 'vec3(1.5, .95, .4)', '.55'], frost: ['1.7', '1.7', 'vec3(1.7, 1.05, .45)', '.7'], neon: ['1.1', '1.15', 'vec3(.6, 1.5, 1.9)', '.6'], ember: ['2.1', '1.9', 'vec3(1.9, .7, .2)', '.45'] };
/* the ground of each region. l: metres from the middle of the region, tx: the picture from relief.js (height, slopes, shade), when there is one */
const SOFT = `vec4 rx = vec4(.6, .5, .5, .5); if (mkTexOn > .5) { ${PICK.turf} rx = tx; ${LAY('turf', '1.')} } float lit = (.5 + rx.a) * (1. - .45 * rlS);`;
const SLABS = `vec4 rx = vec4(.9, .5, .5, .5), cell; float joint = 1.; { ${PICK.stone.replace('vec4 cell =', 'cell =')} if (mkTexOn > .5) { rx = tx; joint = smoothstep(.22, .55, tx.r); ${LAY('stone', '1.')} } else { vec2 f = cell.zw; joint = smoothstep(.01, .05, min(min(f.x, 1. - f.x), min(f.y, 1. - f.y))); } } float lit = (.42 + rx.a * 1.08) * (1. - .5 * rlS);`;
const FLOOR = {
  sand: SOFT + 'float n = mkF(p * .12); diffuseColor.rgb *= (.86 + n * .26) * lit; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.55, .4, .22) * lit, smoothstep(4.6, 3.2, abs(l.x)) * smoothstep(.42, .62, mkF(p * .8)) * .35);',
  frost: SOFT + 'float n = mkF(p * .09), m = mkF(p * .5); diffuseColor.rgb *= mix(vec3(.7, .82, .96), vec3(1.), smoothstep(.3, .62, n)) * (.93 + m * .12) * mix(1., lit, .85); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .62, .74), smoothstep(3.8, 2.4, abs(l.x) + m * 1.4) * .4); vec3 v3 = normalize(cameraPosition - mkW); mkGlow += vec3(.9, 1., 1.2) * step(.9965, mkH(floor(p * 9.) + floor(v3.xz * 7.))) * .9;',
  neon: SLABS + 'float wet = smoothstep(.46, .6, mkF(p * .16 + 3.)); diffuseColor.rgb *= (.75 + mkH(cell.xy) * .3) * mix(.45, 1., joint) * lit * mix(1., .6, wet); vec2 d = normalize(cameraPosition.xz - mkW.xz), s = vec2(dot(p, vec2(-d.y, d.x)), dot(p, d)); float st = mkN(vec2(s.x * 1.7, s.y * .16) + mkN(p * 3. + mkT * .4) * .25 + rlG * .6); mkGlow += wet * (vec3(1., .16, .55) * smoothstep(.62, .9, st) + vec3(.12, .8, 1.) * smoothstep(.38, .1, st)) * .36 * smoothstep(1., 9., length(cameraPosition - mkW));',
  cove: SOFT + 'float n = mkF(p * .14); diffuseColor.rgb *= (.88 + n * .22) * lit; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62, .5, .33) * lit, smoothstep(42., 48., length(l)) * .6); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .94, .88), step(.988, mkH(floor(p * 3.4))) * .8);',
  ember: SOFT + 'float n = mkF(p * .3), cr = abs(mkF(p * .34 + 5.) - .5), low = mkTexOn > .5 ? smoothstep(.42, .2, rx.r) : 0., hot = smoothstep(.022, 0., cr) * smoothstep(.4, .6, mkF(p * .05 + 2.)), vein = low * smoothstep(.5, .7, mkF(p * .11 + 8.)); diffuseColor.rgb *= (.6 + n * .8) * lit; mkGlow += vec3(2.2, .55, .08) * hot * (.65 + .35 * sin(mkT * 1.3 + p.x * .5 + p.y * .4)) + vec3(.7, .12, .02) * smoothstep(.07, 0., cr) * hot * .5 + vec3(1.7, .36, .05) * vein * (.55 + .45 * sin(mkT * .9 + p.x * .7 - p.y * .5));',
  grove: SOFT + `float big = mkF(p * .07), mid = mkF(p * .4 + 9.); diffuseColor.rgb *= mix(vec3(.62, .86, .6), vec3(1.16, 1.08, .8), smoothstep(.3, .7, big)) * (.86 + mid * .26) * lit; float path = rlM.x; if (path > .01) { vec3 way = vec3(.42, .31, .18) * (.8 + mid * .4); if (mkTexOn > .5) { ${PICK.path} way = mix(vec3(.4, .3, .18), vec3(.5, .45, .37), smoothstep(.45, .75, tx.r)) * (.42 + tx.a * 1.05); ${LAY('path', 'path')} } diffuseColor.rgb = mix(diffuseColor.rgb, way, path * .85); }`,
  skyreach: SLABS + 'diffuseColor.rgb *= (.84 + mkH(cell.xy) * .2) * (.92 + mkF(p * 1.6) * .16) * mix(.6, 1., joint) * lit; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.4, .58, .38) * lit, max(smoothstep(.55, .72, mkF(p * .22)) * (1. - joint), smoothstep(.66, .8, mkF(p * .22)) * .5) * .85); mkGlow += vec3(.35, .5, 1.) * smoothstep(.25, .0, abs(length(l) - 11.)) * .5;',
  moon: SOFT + 'float n = mkF(p * .1), m = mkF(p * .45 + 4.); diffuseColor.rgb *= mix(vec3(.74, .8, 1.02), vec3(1.08, 1.04, 1.), smoothstep(.3, .65, n)) * (.92 + m * .14) * lit; vec3 v3 = normalize(cameraPosition - mkW); mkGlow += vec3(.7, .85, 1.3) * step(.9972, mkH(floor(p * 8.) + floor(v3.xz * 6.))) * .8;',
  reef: SOFT + 'float n = mkF(p * .13); diffuseColor.rgb *= (.86 + n * .26) * lit; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.98, .8, .72), step(.99, mkH(floor(p * 3.1) + 2.)) * .8);'
};
export function townFloor(color, id, z, bent) {
  const m = toon({ color, kind: 2 }, false, .03), base = m.onBeforeCompile; if (!FLOOR[id]) return m;
  m.onBeforeCompile = (s) => { base(s); s.uniforms.mkT = time; s.uniforms.mkC = { value: new THREE.Vector2(z.x, z.z) }; s.vertexShader = 'varying vec3 mkW;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n mkW = (modelMatrix * vec4(transformed, 1.)).xyz;'); s.fragmentShader = 'uniform float mkT; uniform vec2 mkC; varying vec3 mkW; vec3 mkGlow = vec3(0.);\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n { vec2 l = rlP - mkC, p = l; ' + FLOOR[id] + ' }').replace('#include <opaque_fragment>', 'outgoingLight += mkGlow;\n#include <opaque_fragment>'); relieve(s, id, bent); };
  m.customProgramCacheKey = () => 'floor' + id + (bent ? 'bent' : ''); return m;
}
function townWall(color, id) {
  const m = toon({ color, kind: { sand: 2, ember: 2, skyreach: 2, frost: 1, grove: 1, neon: 0 }[id] }), base = m.onBeforeCompile; if (!WALL[id]) return m; const p = PANE[id];
  m.onBeforeCompile = (s) => { base(s); s.uniforms.mkT = time; s.vertexShader = 'varying vec3 mkW;\nvarying vec3 mkL;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n mkW = (modelMatrix * vec4(transformed, 1.)).xyz; mkL = normalize(mat3(modelMatrix) * normal);');
    s.fragmentShader = 'uniform float mkT; varying vec3 mkW; varying vec3 mkL; vec3 mkGlow = vec3(0.);\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n if (abs(mkL.y) < .6) { float u = abs(mkL.x) > abs(mkL.z) ? mkW.z : mkW.x, v = mkW.y; ' + WALL[id] + (p ? ` vec2 w = vec2(u / ${p[0]}, (v - .5) / ${p[1]}), wc = floor(w), wf = fract(w) - .5; if (v > 1.1 && mkH(wc + 7.) > .3) { float in_ = step(abs(wf.x), .2) * step(abs(wf.y), .27), rimW = step(abs(wf.x), .26) * step(abs(wf.y), .33) - in_; float who = step(${p[3]}, mkH(wc + floor(mkT / 40. + mkH(wc) * 9.))), bar = step(abs(wf.x), .018) + step(abs(wf.y), .02); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .5, rimW); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.1, .13, .2), in_); mkGlow += in_ * (1. - min(1., bar)) * (${p[2]} * who * (.75 + .25 * mkN(vec2(mkT * 2., wc.x))) + vec3(.06, .1, .16)); }` : '') + ' }').replace('#include <opaque_fragment>', 'outgoingLight += mkGlow;\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'town' + id; return m;
}
export function createRealm(x) {
  const { scene, hero, foes, foe, P, save, story, say, keep, party, damage, burst, solids } = x;
  const d = save.realm || (save.realm = {});
  /* bosses renamed or re-tuned in admin */
  for (const [id, b] of Object.entries(CONF.bosses)) { const z = ZONES[id]; if (!z || !z.boss || !b) continue; const [n, c, h] = z.base || (z.base = z.boss.slice()); z.boss = [String(b.name || n).slice(0, 30), /^#[0-9a-f]{6}$/i.test(b.color || '') ? b.color : c, Math.max(100, Math.min(1e6, Number(b.hp) || h))]; z.text = z.text.replace(n, z.boss[0]); }
  const roll = () => { const key = dayKey(); if (d.day !== key) { const n = new Date(Date.now() - CONF.resetHour * 36e5).getDate(); d.day = key; d.tasks = [0, 1, 2].map((i) => TASKS[(n + i) % TASKS.length][0]); d.count = {}; d.paid = {}; d.beat = {}; keep(); } };
  roll();
  let zone = 'home', boss = null, atk = 0, warn = null, warnT = 0;
  const built = {}, sky = scene.background.clone(), haze = scene.fog.color.clone();
  const mat = (c, glow) => (glow ? new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: glow }) : toon({ color: c }));
  /* ice and sky crystal are real glass */
  const ice = glass('#c9ecff', { thick: .8, rough: .32, dense: .55, inner: .1 }), gem = glass('#9a8cff', { thick: .5, ior: 1.6, inner: .5, dense: .8 });
  const box = new THREE.BoxGeometry(1, 1, 1), cone = new THREE.ConeGeometry(.5, 1, 6), ball = new THREE.SphereGeometry(.5, 20, 14), rock = new THREE.DodecahedronGeometry(.5);
  const put = (parent, geo, material, sx, sy, sz, px, py, pz, ry = 0) => { const m = new THREE.Mesh(geo, material); m.scale.set(sx, sy, sz); m.position.set(px, py, pz); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; parent.add(m); return m; };

  function build(id) {
    if (built[id] || ZONES[id].house) return; const z = ZONES[id], g = built[id] = new THREE.Group(); g.position.set(z.x, 0, z.z); scene.add(g);
    let seed = id.length * 977; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const floor = new THREE.Mesh(new THREE.RingGeometry(.01, 52, 220, 74), townFloor(z.ground, id, z)); floor.rotation.x = -Math.PI / 2; floor.position.y = .01; floor.receiveShadow = true; g.add(floor);
    const made = {}, town = (c) => made[c] || (made[c] = townWall(c, id)), wall = (px, pz, rad) => solids.push({ x: z.x + px, z: z.z + pz, r: rad, h: 8 });
    if (id === 'moon') { buildMoon(g, { wall }); return; } if (id === 'reef') { buildReef(g, { wall }); return; }
    /* two streets of buildings, leaving the boss court to the north clear */
    for (let i = 0; i < 26; i++) {
      const side = i % 2 ? 1 : -1, px = side * (9 + (i % 4 > 1 ? 9 : 0) + r() * 2), pz = 30 - Math.floor(i / 4) * 8 + r() * 2, w = 4 + r() * 2, h = 3 + r() * (id === 'neon' ? 12 : 4);
      if (id === 'cove') { const s2 = side * (12 + r() * 14); put(g, cone, mat('#8a5a32'), .5, 7, .5, s2, 3.5, pz); for (let k = 0; k < 6; k++) { const a = k * 1.047; put(g, box, mat('#3f9e4c'), 3.2, .12, .7, s2 + Math.cos(a) * 1.4, 6.8, pz - Math.sin(a) * 1.4, a).rotation.z = -.25; } if (i % 3 === 0) put(g, box, mat('#a5713f'), 1.2, 1, 1.2, side * 8, .5, pz, r()); wall(s2, pz, .6); continue; }
      const body = { sand: ['#d9a15b', '#c98b4a', '#eccb8e'], frost: ['#7a5a44', '#8d6a4f', '#5f7894'], neon: ['#1b2140', '#232a52', '#151a33'], ember: ['#2a1a18', '#40231d', '#1d1210'], grove: ['#6b4a2f', '#5a3f2a', '#7a5836'], skyreach: ['#e6e2f0', '#c9c4dc', '#f4f0ff'] }[id][i % 3];
      if (id === 'grove') { put(g, box, town(body), w * .3, h + 4, w * .3, px, (h + 4) / 2, pz); for (const [dy, k] of [[h + 4, 1.5], [h + 5.6, 1.1], [h + 6.8, .7]]) put(g, ball, mat(['#3f8f4a', '#2f7a3f', '#5aa84f'][i % 3]), w * k, w * k * .7, w * k, px, dy, pz); put(g, ball, mat('#ffe27a', 2), .25, .25, .25, px + side * -w * .5, 2 + r() * 2, pz); wall(px, pz, w * .25); continue; }
      if (id === 'skyreach') { put(g, box, town(body), w * .9, .5, w * .9, px, .25, pz); for (const s of [-1, 1]) { put(g, box, town(body), .8, h + (i % 3 ? 2 : 0), .8, px + s * w * .32, (h + (i % 3 ? 2 : 0)) / 2, pz); } if (i % 3) put(g, box, town(body), w, .6, 1.1, px, h + 2.2, pz); if (i % 4 === 0) put(g, rock, gem, .9, 1.4, .9, px, h + 4, pz).renderOrder = 2; wall(px, pz, w * .5); continue; }
      put(g, box, town(body), w, h, w, px, h / 2, pz);
      if (id === 'sand') put(g, ball, mat(i % 3 ? '#2f9e8f' : '#ffd166'), w * .7, w * .6, w * .7, px, h, pz);
      if (id === 'frost') put(g, cone, mat('#f4faff'), w * 1.7, 2.4, w * 1.7, px, h + 1.2, pz, Math.PI / 6);
      if (id === 'neon') for (let k = 1; k < h; k += 1.6) put(g, box, mat(['#ff3d9a', '#4ff0ff', '#ffd166'][(i + (k | 0)) % 3], 1.8), w + .08, .18, w + .08, px, k, pz);
      if (id === 'ember') put(g, cone, mat('#ff5a1f', 1.4), 1, 2 + r() * 2, 1, px, h + 1, pz);
      wall(px, pz, w * .62);
    }
    for (let i = 0; i < 40; i++) {
      const a = r() * 6.28, rad = 40 + r() * 10, px = Math.sin(a) * rad, pz = Math.cos(a) * rad, s = 1 + r() * 2.5;
      if (id === 'frost' || id === 'ember') { const c = put(g, cone, id === 'frost' ? ice : mat('#1c1010'), s, s * 3, s, px, s * 1.5, pz); if (id === 'frost') c.renderOrder = 2; }
      else if (id === 'sand') put(g, rock, mat('#b98a4c'), s * 1.6, s, s * 1.6, px, s * .3, pz);
      else put(g, box, mat('#4ff0ff', 1.2), .25, s * 2.5, .25, px, s * 1.25, pz);
      if (id === 'grove' || id === 'skyreach') { const made = g.children[g.children.length - 1]; made.material = mat(id === 'grove' ? '#2f6f38' : '#ffffff'); made.geometry = ball; made.scale.set(s * 2, s * (id === 'grove' ? 2 : .9), s * 2); made.position.y = id === 'grove' ? s * .8 : .1; }
    }
    if (id === 'cove') {                                  // the sea, the pier and the ship
      const sea = new THREE.Mesh(new THREE.RingGeometry(50, 140, 72), new THREE.MeshStandardMaterial({ color: '#1f86b8', roughness: .2, metalness: .5 })); sea.rotation.x = -Math.PI / 2; sea.position.y = .02; g.add(sea);
      const wood = mat('#6b4428'), sail = mat('#f4ead2');
      for (let k = 0; k < 9; k++) put(g, box, wood, 3, .18, 1.5, -26, .15, 8 - k * 1.7);
      const ship = new THREE.Group(); ship.position.set(-34, 0, -12); g.add(ship);
      put(ship, box, wood, 6, 3, 18, 0, 1.2, 0); put(ship, cone, wood, 6, 5, 3, 0, 1.2, 11.5).rotation.x = Math.PI / 2; put(ship, box, wood, 6.4, 2, 5, 0, 3.6, -6.5);
      for (const [pz, h] of [[4, 13], [-3, 16]]) { put(ship, box, wood, .4, h, .4, 0, h / 2 + 2, pz); put(ship, box, sail, 7, h * .42, .15, 0, h * .68 + 2, pz + .3); put(ship, box, mat('#1a1420'), 1.6, .9, .1, .8, h + 2.2, pz); }
      for (let i = 0; i < 14; i++) put(g, rock, mat('#8a8278'), 2 + r() * 3, 1 + r() * 2, 2 + r() * 3, Math.sin(i * .45) * 47, .4, Math.cos(i * .45) * 47);
    }
    /* street lamps, market stalls and drifting motes make each place feel lived in */
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const pz = 26 - k * 8; put(g, box, mat('#3a3140'), .14, 3, .14, s * 6, 1.5, pz); put(g, ball, mat(id === 'neon' ? '#4ff0ff' : '#ffd98a', 1.8), .42, .42, .42, s * 6, 3.1, pz); }
    for (const [sx, sz, c] of [[-7, 12, '#e4572e'], [7, 2, '#2f9e8f'], [-7, -8, '#7c6cff']]) { put(g, box, mat('#8a5a32'), 2.2, .9, 1.2, sx, .45, sz); put(g, box, mat(c), 2.6, .15, 1.7, sx, 2.2, sz); for (const s of [-1, 1]) put(g, box, mat('#5a3d22'), .1, 2.2, .1, sx + s, 1.1, sz); for (let k = 0; k < 4; k++) put(g, ball, mat(['#ff6b6b', '#ffd166', '#8ce99a', '#ffa94d'][k]), .3, .3, .3, sx - .7 + k * .45, 1.05, sz); }
    const n = 220, pts = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pts[i * 3] = (r() - .5) * 70; pts[i * 3 + 1] = r() * 12; pts[i * 3 + 2] = (r() - .5) * 70; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pts, 3));
    g.userData.motes = new THREE.Points(geo, new THREE.PointsMaterial({ color: { sand: '#ffe2a8', frost: '#ffffff', neon: '#7ff6ff', ember: '#ff8a3c', cove: '#eaffff', grove: '#fff3a0', skyreach: '#d9e4ff' }[id], size: id === 'frost' ? .16 : .11, transparent: true, opacity: .85, depthWrite: false })); g.add(g.userData.motes);
    if (id === 'ember') for (let i = 0; i < 12; i++) { const m = put(g, ball, mat('#ff6a1f', 2), 3 + r() * 4, .1, 2 + r() * 3, (r() - .5) * 60, .03, -34 + r() * 14); m.castShadow = false; }
    for (const s of [-1, 1]) put(g, box, mat('#ffd166', .7), .5, 5, .5, s * 4, 2.5, -14);
    put(g, box, mat('#ffd166', .7), 9, .5, .6, 0, 5, -14);
    put(g, rock, mat('#6ef3d6', 2), 1.2, 2, 1.2, 7, 2.2, 33);
  }

  function travel(id) {
    if (story.busy() || party.active() || !ZONES[id]) return false;
    drop(); zone = id; const z = ZONES[id];
    if (id !== 'home') { build(id); if (x.reset) x.reset(); for (const f of foes) scene.remove(f.g); foes.length = 0; }
    if (x.arrive) x.arrive(id); hero.position.set(z.x, 0, z.z + (id === 'home' ? 0 : z.house ? 3 : 34)); if (x.snap) x.snap(); P.zone = id === 'home' ? null : { x: z.x, z: z.z + (z.house ? 3 : 0), r: z.house ? 14 : 48 };
    scene.background.copy(id === 'home' ? sky : new THREE.Color(z.sky)); scene.fog.color.copy(id === 'home' ? haze : new THREE.Color(z.sky));
    story.banner('Waypoint', z.name); return true;
  }
  /* straight to the boss court of a region */
  function fight(id) { if (!travel(id)) return false; const z = ZONES[id]; hero.position.set(z.x, 0, z.z - 6); if (x.snap) x.snap(); return true; }
  const home = () => { drop(); if (x.arrive) x.arrive('home'); zone = 'home'; P.zone = null; hero.position.set(0, 0, 0); if (x.snap) x.snap(); scene.background.copy(sky); scene.fog.color.copy(haze); P.hp = P.max; };
  function drop() { if (boss) { const i = foes.indexOf(boss); if (i >= 0) foes.splice(i, 1); scene.remove(boss.g); boss = null; } for (const f of foes.slice()) if (f.zone) { scene.remove(f.g); foes.splice(foes.indexOf(f), 1); } if (warn) warn.visible = false; warnT = 0; }

  /* each world boss has its own shape */
  function shape(g, id, color) {
    g.clear(); if (id === 'moon') shapeMoth(g); if (id === 'reef') shapeInk(g); const skin = mat(color), eye = mat('#fff6a8', 2), horn = mat('#2a2030');
    const add = (geo, m, sx, sy, sz, px, py, pz) => put(g, geo, m, sx, sy, sz, px, py, pz);
    if (id === 'moon' || id === 'reef') { /* built above */ }
    else if (id === 'sand') { add(rock, skin, 3.6, 4, 2.8, 0, 3, 0); add(rock, skin, 1.8, 1.8, 1.8, 0, 5.6, .2); for (const s of [-1, 1]) { add(rock, skin, 1.7, 3, 1.7, s * 2.6, 2.4, .3); add(rock, horn, 1.3, 1.4, 1.8, s * .9, .7, 0); } }
    else if (id === 'frost') { for (let i = 0; i < 7; i++) { const k = 2.6 - i * .28; add(ball, skin, k, k, k, Math.sin(i * .8) * 1.4, 3.6 - i * .42, -i * 1.1); add(cone, mat('#dff6ff', .5), k * .25, k * .8, k * .25, Math.sin(i * .8) * 1.4, 3.6 - i * .42 + k * .6, -i * 1.1); } for (const s of [-1, 1]) add(cone, skin, 3.4, .2, 1.8, s * 2.6, 3.6, -.8); }
    else if (id === 'neon') { add(rock, mat('#1b1030'), 3, 3, 3, 0, 3.6, 0); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28; add(box, mat(i % 2 ? '#ff3d9a' : '#4ff0ff', 2), .35, 1.6, .35, Math.sin(a) * 2.6, 3.6 + Math.cos(a) * 2.6, 0); } }
    else if (id === 'cove') { add(box, skin, 2.6, 3.2, 1.6, 0, 3, 0); add(ball, mat('#b9e6d8'), 1.6, 1.6, 1.6, 0, 5.3, .2); add(box, horn, 3, .3, 2, 0, 6.1, .2); add(box, horn, 1.6, .9, 1.2, 0, 6.6, .2); for (const s of [-1, 1]) { add(box, skin, .8, 2.6, .8, s * 2, 3, 0); add(box, horn, .9, 1.6, 1, s * .7, .8, 0); } add(box, mat('#8ff0e0', 1.5), .25, 4, .5, 2.6, 3.4, 1); }
    else if (id === 'grove') { add(cone, skin, 3.4, 3.2, 3.4, 0, 1.7, 0); add(ball, skin, 2, 2, 2, 0, 4.2, 0); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; add(cone, mat('#e0568a', .4), .7, 2, .7, Math.sin(a) * 1.5, 5.2, Math.cos(a) * .6).rotation.z = -Math.sin(a) * 1.1; } for (const s of [-1, 1]) add(box, horn, .4, 3.4, .4, s * 2.2, 2.6, 0).rotation.z = s * .7; }
    else if (id === 'skyreach') { add(rock, skin, 2.8, 3.4, 2.2, 0, 3.6, 0); add(ball, mat('#e9e4ff'), 1.6, 1.6, 1.6, 0, 5.8, .2); add(cone, mat('#ffd166', 1), 1.6, 1, 1.6, 0, 6.8, .2); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) add(box, mat('#cfe0ff', .8), 2.6 - k * .5, .18, .7, s * (2.4 + k * .3), 4.8 - k * .9, -.5).rotation.z = s * .35; }
    else { add(box, skin, 2.6, 3, 1.8, 0, 3, 0); add(ball, skin, 1.8, 1.7, 1.7, 0, 5.3, .2); for (const s of [-1, 1]) { add(cone, horn, .6, 2, .6, s * .9, 6.4, 0); add(box, skin, .9, 3, .9, s * 2, 2.8, 0); add(box, horn, 1, 1.6, 1.1, s * .8, .8, 0); add(cone, mat('#ff8a1f', 1.6), 1.2, 2.6, 1.2, s * 1.6, 4.9, -.6); } }
    for (const s of [-1, 1]) add(ball, eye, .34, .34, .2, s * .42, id === 'sand' ? 5.8 : id === 'grove' ? 4.4 : id === 'skyreach' ? 5.9 : id === 'neon' ? 3.8 : id === 'frost' ? 3.9 : 5.5, id === 'neon' ? 1.45 : id === 'frost' ? 1.2 : id === 'grove' ? 1.02 : 1.1);
  }
  function summon() {
    const z = ZONES[zone], [name, color, hp] = z.boss;
    const wl = Math.max(0, (save.level || 1) - 1) * .06 * CONF.worldScale; boss = foe('boss', z.x, z.z - 26, hp * CONF.bossHp * (1 + wl) / 420); boss.dmg *= 1 + wl * .3; boss.zone = zone; boss.r = 2.6; boss.v = 1.6; shape(boss.g, zone, color); atk = 3.5; x.fights().boss(boss, zone, name);
    story.banner('World Boss', name);
  }
  function note(key, n = 1) {
    roll(); d.count[key] = (d.count[key] || 0) + n;
    for (const id of d.tasks) { const t = TASKS.find((t) => t[0] === id); if (!d.paid[id] && (d.count[id] || 0) >= t[2]) { d.paid[id] = 1; party.data.dust += 100; say('Commission done: ' + t[1] + ' · +100 Stardust', 3); if (d.tasks.every((k) => d.paid[k])) { party.data.dust += 200; say('All commissions done! +200 Stardust', 3); } keep(); } }
  }
  function kill(f) {
    note('kills');
    if (f === boss) { boss = null; d.beat[f.zone] = 1; const dust = Math.round(CONF.bossDust * event().dust * (x.pay ? x.pay() : 1)); party.data.dust += dust; party.data.books += 12; party.data.sigils += 6; party.data.essence += 120; const got = CONF.trophyDrop * (1 + Math.floor((save.level || 1) / 15)); party.data.trophies = (party.data.trophies || 0) + got; note('boss'); if (warn) warn.visible = false; warnT = 0; story.banner('World Boss defeated', '+' + dust + ' Stardust · 🏵️ ' + got + ' · materials'); keep(); }
  }
  function tick(dt) {
    roll();
    if (zone === 'home') return;
    const z = ZONES[zone], m = built[zone] && built[zone].userData.motes;
    if (zone === 'moon' && built.moon) built.moon.userData.water.uniforms.t.value += dt; if (zone === 'reef' && built.reef) built.reef.userData.live(performance.now() / 1000);
    if (m) { m.rotation.y += dt * .02; m.position.y = zone === 'ember' ? (m.position.y + dt * .6) % 3 : zone === 'frost' ? 3 - ((performance.now() / 1400) % 3) : Math.sin(performance.now() / 1700) * .4; }
    if (!boss && z.boss && !d.beat[zone] && !story.busy() && hero.position.z - z.z < 2) summon();
    if (!boss) return;
    boss.g.position.y = zone === 'neon' ? Math.sin(performance.now() / 500) * .6 : boss.g.position.y;
    if (boss.ai) return;
    atk -= dt;
    if (atk <= 0 && !warnT) {                        // a marked circle, then the blow lands
      if (!warn) { warn = new THREE.Mesh(new THREE.CircleGeometry(4.2, 48), new THREE.MeshBasicMaterial({ color: '#ff2d3d', transparent: true, opacity: .4, depthWrite: false })); warn.rotation.x = -Math.PI / 2; scene.add(warn); }
      warn.position.set(hero.position.x, .08, hero.position.z); warn.visible = true; warnT = 1.3; atk = boss.hp < 400 ? 2.6 : 4.2;
    }
    if (warnT) { warnT -= dt; warn.material.opacity = .25 + .35 * Math.abs(Math.sin(warnT * 9)); if (warnT <= 0) { warnT = 0; warn.visible = false; for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; burst(warn.position.x + Math.sin(a) * 3.6, .5, warn.position.z + Math.cos(a) * 3.6, z.boss[1], 1); } if (Math.hypot(hero.position.x - warn.position.x, hero.position.z - warn.position.z) < 4.2 && hero.position.y < 1) damage(boss ? boss.dmg * 1.4 : 20); } }
  }
  const status = () => { roll(); return { tasks: d.tasks.map((id) => { const t = TASKS.find((t) => t[0] === id); return [t[1], Math.min(t[2], d.count[id] || 0), t[2], !!d.paid[id]]; }), beat: d.beat, reset: untilReset() }; };
  return { tick, kill, note, travel, fight, shape, home, status, zone: () => zone, title: () => ZONES[zone].name + (boss ? ' · ' + ZONES[zone].boss[0] + ' ' + Math.max(0, Math.round(boss.hp)) : '') };
}
