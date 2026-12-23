/* Pictures for the menus. All of them were photographed from the game's own models (scripts/quest-art).
   Admin > Aiko's Quest can replace any character picture or tab background with an uploaded one. */
import { CONF } from './conf.js';
const V = /*ART*/'8f6f8faa'/*ARTEND*/, DIR = '/images/quest/';
/* only plain links to pictures are ever used in a style or an image tag */
export const safeUrl = (u) => (typeof u === 'string' && /^(https:\/\/|\/images\/)[^\s"'()\\<>]{3,400}$/.test(u) ? u : '');
export const art = (name) => DIR + name + '.webp?v=' + V;
const bodyOf = {}; export const setBody = (id, body) => { bodyOf[id] = body; };
const own = (id) => safeUrl((CONF.art || {})[id]);
export const full = (id) => own(id) || art('full-' + (bodyOf[id] || id)), faceUrl = (id) => own(id) || art('face-' + (bodyOf[id] || id));
export function img(src, cls, alt) { const i = document.createElement('img'); i.className = cls; i.src = src; i.alt = alt || ''; i.loading = 'lazy'; i.decoding = 'async'; i.draggable = false; i.onerror = () => { i.style.visibility = 'hidden'; }; return i; }
export const face = (id, cls = 'q-face') => img(faceUrl(id), cls);
/* backgrounds that ship with the game: id, name in admin, file */
export const SCENES = { village: ['Village green', 'bg-team'], night: ['Lantern tree at night', 'bg-wish'], island: ['Island from above', 'bg-map'], hall: ['Abyss hall', 'bg-end'], house: ['Living room', 'bg-home'], sand: ['Sandhaven City', 'place-sand'], frost: ['Frostpeak Town', 'place-frost'], neon: ['Neon Harbor', 'place-neon'], cove: ['Pirate Cove', 'place-cove'], ember: ['Ember Caldera', 'place-ember'], grove: ['Whisperwood Grove', 'place-grove'], skyreach: ['Skyreach Ruins', 'place-skyreach'], arena: ['Arena', 'place-arena'], raid: ['Dungeon', 'place-raid'] };
/* tab id: [name, background, icon] */
const I = { team: 'M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 19c0-3.3 2.7-5.5 6-5.500s6 2.2 6 5.500M15 13.600c3.7-.4 7 1.7 7 5.4', grow: 'M12 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20.500c0-4 3.5-6.5 8-6.500s8 2.5 8 6.5', wish: 'M12 2.500l2.3 7.2 7.2 2.3-7.2 2.300L12 21.500l-2.3-7.200L2.5 12l7.2-2.300L12 2.500Z', arms: 'M20.5 3.5 10 14M20.5 3.500l-6 .8L7 11.800l5.2 5.2 7.5-7.5.8-6ZM5.5 13.500l5 5M7.8 16.2 3.5 20.5', map: 'M9 4 3 6.500v13.500l6-2.5 6 2.5 6-2.500V4l-6 2.500L9 4Zm0 0v13.500M15 6.500V20', end: 'M12 12.500a1.5 1.5 0 1 1 1.5-1.500c0 2.5-4.5 2.9-4.5-.5 0-4.5 7.5-4.7 7.5.8 0 6.5-10.5 6.7-10.5-.6C6 4 18.5 2.8 19.5 11c.7 6-4 9.8-9 9.5', bag: 'M6.5 8.500h11a2 2 0 0 1 2 2l-.6 8.500a2 2 0 0 1-2 1.900H7.100a2 2 0 0 1-2-1.900l-.6-8.500a2 2 0 0 1 2-2ZM8.5 8.500V7a3.5 3.5 0 0 1 7 0v1.500M9 13h6', home: 'M3.5 11.5 12 4l8.5 7.500M6 9.800V20h12V9.800M10 20v-5.500h4V20', love: 'M12 20S3.5 15 3.5 9a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2c0 6-8.5 11-8.5 11Z', feats: 'M7 4h10v5a5 5 0 0 1-10 0V4ZM7 5.5H4c0 3 1 4.5 3.5 4.7M17 5.5h3c0 3-1 4.5-3.5 4.7M12 14v3.5M8 20.5h8l-1-3H9l-1 3Z', life: 'M5 4.500h11a3 3 0 0 1 3 3V20H8a3 3 0 0 1-3-3V4.500ZM5 17a3 3 0 0 1 3-3h11M9 8.500h6' };
export const TABS = { team: ['Party', 'village'], grow: ['Characters', 'skyreach'], wish: ['Wishes', 'night'], arms: ['Weapons', 'ember'], map: ['World Map', 'island'], end: ['Challenges', 'hall'], bag: ['Bag', 'sand'], home: ['Home', 'house'], love: ['Friends', 'cove'], feats: ['Rewards', 'arena'], life: ['Journal', 'grove'] };
export function icon(id) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'q-ico'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', I[id] || I.wish); s.append(p); return s; }
/* what admin chose for a tab, on top of the built-in look */
export function tabLook(id) { const t = TABS[id] || [id, 'village'], m = ((CONF.menu || {}).tabs || {})[id] || {}, bg = safeUrl(m.bg) || art((SCENES[m.bg] || SCENES[t[1]])[1]); return { name: m.name || t[0], bg, off: !!m.off && id !== 'team' }; }
export function tabOrder() { const o = ((CONF.menu || {}).order || []).filter((id) => TABS[id]); return o.concat(Object.keys(TABS).filter((id) => !o.includes(id))); }
