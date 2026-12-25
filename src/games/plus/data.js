/* What there is to gather, catch, cook and find. Names and numbers only. */
export const ITEMS = {
  sunpetal: ['Sunpetal', '🌼', 'home'], lampberry: ['Lampberry', '🫐', 'home'], pepper: ['Dune pepper', '🌶️', 'sand'], cactus: ['Cactus fruit', '🌵', 'sand'], snowmint: ['Snowmint', '🌿', 'frost'], iceroot: ['Ice root', '🥕', 'frost'],
  glowcap: ['Glowcap', '🍄', 'neon'], noodleweed: ['Noodleweed', '🌾', 'neon'], lime: ['Shipwreck lime', '🍋', 'cove'], salt: ['Sea salt', '🧂', 'cove'], firebean: ['Fire bean', '🫘', 'ember'], ashroot: ['Ash root', '🍠', 'ember'],
  songcap: ['Song mushroom', '🍄', 'grove'], honey: ['Tree honey', '🍯', 'grove'], cloudrice: ['Cloud rice', '🍚', 'skyreach'], skyegg: ['Sky egg', '🥚', 'skyreach'], lotus: ['Moon lotus', '🪷', 'moon'], starsalt: ['Star salt', '✨', 'moon'], seagrape: ['Sea grapes', '🍇', 'reef'], inkcap: ['Ink cap', '🍄', 'reef']
};
export const herbsOf = (zone) => Object.keys(ITEMS).filter((k) => ITEMS[k][2] === zone);
/* name, places, stars, size in cm from-to, when (any, day, night), how hard it pulls 1-5 */
export const FISH = {
  bluegill: ['Pond bluegill', ['home', 'grove'], 1, 12, 28, 'any', 1], carp: ['Lantern carp', ['home', 'grove'], 1, 25, 60, 'any', 2], minnow: ['Paper minnow', ['home', 'neon'], 1, 5, 11, 'day', 1], perch: ['Striped perch', ['home', 'cove'], 2, 18, 42, 'day', 2], koi: ['Festival koi', ['home'], 4, 40, 75, 'any', 4],
  sandeel: ['Sand eel', ['sand'], 1, 20, 45, 'any', 2], sunray: ['Oasis sunfish', ['sand'], 3, 30, 66, 'day', 3], char: ['Frost char', ['frost'], 1, 24, 52, 'any', 2], glasspike: ['Glass pike', ['frost'], 3, 50, 104, 'night', 4],
  neontetra: ['Harbour tetra', ['neon'], 1, 4, 9, 'any', 1], wirefish: ['Copper wirefish', ['neon'], 3, 20, 50, 'night', 3], mackerel: ['Pirate mackerel', ['cove'], 1, 25, 48, 'any', 2], marlin: ['Admiral marlin', ['cove'], 5, 160, 310, 'day', 5], emberfin: ['Emberfin', ['ember'], 2, 22, 50, 'any', 3], magma: ['Magma catfish', ['ember'], 4, 60, 130, 'night', 5],
  mossback: ['Mossback trout', ['grove'], 2, 30, 58, 'day', 2], cloudskate: ['Cloud skate', ['skyreach'], 3, 45, 110, 'any', 4], moonjelly: ['Moon jelly', ['moon'], 2, 15, 40, 'night', 2], tidemoth: ['Moth ray', ['moon'], 4, 70, 150, 'night', 4], lanternfish: ['Letter fish', ['reef'], 2, 18, 44, 'any', 2], bellray: ['Bell ray', ['reef'], 4, 80, 170, 'day', 4], oldone: ['The Old One', ['moon', 'home'], 5, 200, 420, 'night', 5]
};
/* what it needs, what it does: atk, guard, regen (part of max HP per second), speed, crit; minutes */
export const DISHES = {
  tea: ['Lampberry tea', '🫖', { lampberry: 2 }, { regen: .004 }, 8], salad: ['Sunpetal salad', '🥗', { sunpetal: 2, lampberry: 1 }, { speed: .1 }, 8], skewer: ['Pepper fish skewer', '🍢', { pepper: 2, fish: 1 }, { atk: .15 }, 10], mintsoup: ['Snowmint soup', '🍲', { snowmint: 2, iceroot: 1 }, { guard: .15 }, 10],
  noodles: ['Midnight noodles', '🍜', { noodleweed: 2, glowcap: 1 }, { crit: .12 }, 10], ceviche: ['Captain\'s ceviche', '🍋', { lime: 2, salt: 1, fish: 2 }, { atk: .12, speed: .08 }, 12], chilli: ['Caldera chilli', '🌶️', { firebean: 2, ashroot: 1, pepper: 1 }, { atk: .25 }, 10], risotto: ['Song mushroom risotto', '🍛', { songcap: 2, cloudrice: 2 }, { regen: .008, guard: .1 }, 12],
  pancakes: ['Sky pancakes', '🥞', { skyegg: 2, honey: 2, cloudrice: 1 }, { crit: .15, speed: .1 }, 12], moonpie: ['Moonwell pie', '🥧', { lotus: 2, honey: 1, starsalt: 1 }, { atk: .2, guard: .12, regen: .004 }, 15], seasalad: ['Sea grape salad', '🥗', { seagrape: 3, lime: 1 }, { guard: .12, speed: .08 }, 12], stew: ['Everybody\'s stew', '🥘', { sunpetal: 1, snowmint: 1, songcap: 1, lime: 1, fish: 2 }, { atk: .15, guard: .15, crit: .08 }, 15]
};
export const buffWords = (b) => Object.entries(b).map(([k, v]) => ({ atk: '+' + Math.round(v * 100) + '% attack', guard: '−' + Math.round(v * 100) + '% damage taken', regen: 'heals ' + (v * 100).toFixed(1) + '% a second', speed: '+' + Math.round(v * 100) + '% speed', crit: '+' + Math.round(v * 100) + '% critical hits' }[k])).join(', ');
export const PLACES = ['home', 'sand', 'frost', 'neon', 'cove', 'ember', 'grove', 'skyreach', 'moon', 'reef'];
/* the week's list: [key, text, how often, points] */
export const LOG = [['kills', 'Defeat 80 enemies', 80, 20], ['motes', 'Bring back 6 sky motes', 6, 20], ['fish', 'Catch 6 fish', 6, 20], ['herbs', 'Gather 25 plants', 25, 15], ['dishes', 'Cook 3 dishes', 3, 15], ['camps', 'Clear 4 camps', 4, 20], ['worldevents', 'Finish 3 world events', 3, 25], ['reactions', 'Cause 30 reactions', 30, 15], ['charged', 'Land 20 charged attacks', 20, 15], ['trials', 'Finish 2 glide trials', 2, 20], ['bosses', 'Beat 3 great beasts', 3, 25], ['dig', 'Dig up 4 buried things', 4, 15]];
export const LEVELS = [{ dust: 80 }, { books: 10 }, { essence: 150 }, { dust: 120 }, { sigils: 8 }, { dust: 160 }, { books: 16 }, { trophies: 1 }, { essence: 300 }, { dust: 400 }];
export const ICONS = { dust: '✦', books: '📘', sigils: '🔖', essence: '💠', trophies: '🏵️' }, words = (o) => Object.entries(o).map(([k, v]) => ICONS[k] + ' ' + v).join('  ');
