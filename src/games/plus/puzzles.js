/* The rules and layouts of the puzzle temples, without any 3D, so they can be checked by a test (scripts/test_games.mjs).
   Every room is a board of seven by seven cells; [column, row], row 0 is where Aiko comes in. */
export const SIZE = 7, inside = ([a, b]) => a >= 0 && b >= 0 && a < SIZE && b < SIZE, same = (p, q) => p[0] === q[0] && p[1] === q[1];
/* light runs from the source and turns at mirrors. A mirror is 0 for "\" and 1 for "/" */
export function trace(room, turns) {
  const path = [room.from.slice()]; let [a, b] = room.from, [dx, dz] = room.dir;
  for (let i = 0; i < 60; i++) { a += dx; b += dz; if (!inside([a, b])) return { path: path.concat([[a - dx * .4, b - dz * .4]]), hit: false }; path.push([a, b]); if (same([a, b], room.to)) return { path, hit: true }; if ((room.walls || []).some((w) => same(w, [a, b]))) return { path, hit: false }; const m = room.mirrors.findIndex((q) => same(q, [a, b])); if (m >= 0) [dx, dz] = turns[m] ? [dz, dx] : [-dz, -dx]; }
  return { path, hit: false };
}
/* a block slides one cell when the next one is free */
export function push(blocks, i, [dx, dz], walls = []) { const to = [blocks[i][0] + dx, blocks[i][1] + dz]; if (!inside(to) || to[1] < 1 || walls.some((w) => same(w, to)) || blocks.some((q) => same(q, to))) return false; blocks[i] = to; return true; }
export const covered = (blocks, plates) => plates.every((p) => blocks.some((b) => same(b, p)));
/* what each pillar wants: [what it looks like, the right element (index), the clue] */
export const PILLARS = { flame: ['#ff6b35', 3, 'It burns and will not stop.'], frost: ['#bfe8ff', 0, 'It is frozen shut.'], mill: ['#d9f7ee', 4, 'Its sails are waiting for something to move them.'], copper: ['#c98a4a', 2, 'Two copper horns, and nothing between them.'], sand: ['#e2bc74', 5, 'It crumbles. It needs something solid.'], steam: ['#cfd6e6', 1, 'Hot mist. Somebody should cool it down.'] };
const R = {
  beam1: { kind: 'beam', from: [0, 1], dir: [1, 0], to: [6, 5], mirrors: [[3, 1], [3, 5], [5, 3]], start: [0, 0, 1] },
  beam2: { kind: 'beam', from: [0, 3], dir: [1, 0], to: [3, 6], mirrors: [[2, 3], [2, 1], [5, 1], [5, 4], [3, 4]], start: [1, 1, 0, 1, 1], walls: [[4, 3]] },
  beam3: { kind: 'beam', from: [6, 1], dir: [-1, 0], to: [0, 6], mirrors: [[4, 1], [4, 5], [1, 5], [1, 2], [2, 2], [2, 6]], start: [1, 0, 0, 1, 0, 1], walls: [[0, 5], [3, 6]] },
  push1: { kind: 'push', blocks: [[2, 3], [4, 3]], plates: [[1, 5], [5, 5]], walls: [[3, 3], [3, 5]] },
  push2: { kind: 'push', blocks: [[2, 2], [3, 4], [4, 2]], plates: [[2, 5], [3, 2], [5, 4]], walls: [[1, 4], [6, 2]] },
  path1: { kind: 'path', safe: [[3, 1], [3, 2], [2, 2], [1, 2], [1, 3], [1, 4], [2, 4], [3, 4], [4, 4], [4, 5], [4, 6]] },
  path2: { kind: 'path', safe: [[1, 1], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [5, 3], [5, 4], [4, 4], [3, 4], [2, 4], [1, 4], [1, 5], [1, 6], [2, 6]] },
  glyph1: { kind: 'glyph', pillars: ['flame', 'mill', 'frost'] }, glyph2: { kind: 'glyph', pillars: ['steam', 'copper', 'sand', 'flame'] }, glyph3: { kind: 'glyph', pillars: ['copper', 'steam', 'mill', 'sand', 'frost'] },
  seq1: { kind: 'seq', plates: 4, order: [0, 2, 1, 3] }, seq2: { kind: 'seq', plates: 5, order: [1, 4, 0, 3, 2] }, seq3: { kind: 'seq', plates: 6, order: [2, 5, 1, 4, 0, 3] }
};
export const ROOMS = R;
export const TEMPLES = { sand: ['Temple of Glass', ['glyph1', 'beam1', 'seq1'], '#ffd98a'], frost: ['Temple of Echoes', ['seq2', 'push1', 'beam2'], '#9fe0ff'], grove: ['Temple of Roots', ['path1', 'push2', 'glyph2'], '#9dff9a'], ember: ['Temple of Cinders', ['glyph3', 'path2', 'beam3', 'seq3'], '#ff9a5a'] };
export const CLUE = { beam: 'Turn the mirrors until the light reaches the crystal.', push: 'Push the blocks onto the glowing plates. Walk into them, or strike with Wind. Ring the bell to start again.', path: 'Only some stones will hold you. Watch which ones light up, then cross. Ring the bell to see them again.', glyph: 'Each pillar wants one element. Look closely, choose with the element button and use your skill.', seq: 'Watch the plates light up, then step on them in the same order.' };
