/* Collects the lines of every story chapter from the game's own source into games/story.json, for "Watch again" in the Journal.
   Needs: npm i acorn. Run after changing the story: node scripts/build_story.mjs */
import { parse } from 'acorn';
import fs from 'node:fs';
const DIR = 'src/games/', read = (f) => fs.readFileSync(DIR + f, 'utf8');
const text = (n) => n && n.type === 'Literal' && typeof n.value === 'string';
/* chapters of one file, in order: objects with a title and a goal */
export function chaptersOf(file, pickFn) {
  const src = read(file), ast = parse(src, { ecmaVersion: 'latest', sourceType: 'module' }), code = (n) => src.slice(n.start, n.end), local = new Map(), out = [];
  const val = (n) => { if (text(n)) return n.value; try { const v = Function('i', 'AGE', 'save', 'pal', 'return (' + code(n) + ')')(0, { minor: false }, { vex: true }, 'kael'); return typeof v === 'string' ? v : null; } catch (e) { return null; } };
  (function decl(n) { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(decl); if (n.type === 'VariableDeclarator' && n.id.type === 'Identifier' && n.init) local.set(n.id.name, n.init); if (n.type === 'FunctionDeclaration' && n.id) local.set(n.id.name, n.body); for (const k in n) if (k !== 'type' && n[k] && typeof n[k] === 'object') decl(n[k]); })(ast.body);
  const key = (o, k) => o.properties.find((p) => p.key && (p.key.name === k || p.key.value === k));
  const isStep = (n) => n.type === 'ObjectExpression' && key(n, 'title') && key(n, 'goal') && text(key(n, 'title').value);
  const SKIP = /^(steps|STEPS|talk|chat|told|scene|story|foes|place|near|dist|at|mail|ring|fresh|x|save|advance|over|npc|hero|P|step|CAST|who|act|winter|post|fifth|stageOf|scenePose|ask|small|RIN_EARLY|update|use|kill|tick|cast|settle|HOMES|hint|guide|FOUND|BARKS|WILD|home|away|far|kiss|hug)$/;
  function lines(step) {
    /* flag 1: only for adults, 2: only for players under 18. What follows a chapter's end is kept for last. */
    const got = [], after = [], seen = new Set(); let into = got; const minor = (t) => /AGE\.minor/.test(code(t));
    (function walk(n, love) {
      if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach((k) => walk(k, love));
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'kiss') love = 1;
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && n.callee.name === 'advance') { const was = into; into = after; n.arguments.forEach((k) => walk(k, love)); into = was; return; }
      if ((n.type === 'ConditionalExpression' || n.type === 'IfStatement') && minor(n.test)) { walk(n.consequent, 2); walk(n.alternate, 1); return; }
      if (n.type === 'BlockStatement') { let f = love; for (const k of n.body) { walk(k, f); if (k.type === 'IfStatement' && minor(k.test) && /\breturn\b/.test(code(k.consequent))) f = 1; } return; }
      if (n.type === 'MemberExpression' && n.computed && n.object.type === 'ArrayExpression' && !/^\d+$/.test(code(n.property))) return walk(n.object.elements[0], love);
      if (n.type === 'ArrayExpression' && n.elements.length === 2 && n.elements.every(Boolean) && !n.elements.some((e) => e.type === 'SpreadElement' || e.type === 'ArrowFunctionExpression')) { const a = val(n.elements[0]), b = val(n.elements[1]); if (a && b && /^[A-Z]/.test(a) && a.length < 24 && (/ /.test(b) || /[.!?…]$/.test(b))) { into.push(love || minor(n) ? [a, b, love || 1] : [a, b]); return; } }
      if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'choose' && n.arguments[1] && n.arguments[1].type === 'ArrayExpression') { const o = val(n.arguments[1].elements[0]); if (o && /^"/.test(o)) into.push(['Aiko', o.replace(/^"([^"]*)".*$/, '$1')].concat(love ? [love] : [])); n.arguments.slice(2).forEach((k) => walk(k, love)); return; }
      if (n.type === 'Identifier' && local.has(n.name) && !SKIP.test(n.name) && !seen.has(n.name)) { seen.add(n.name); walk(local.get(n.name), love); return; }
      for (const k in n) if (k !== 'type' && k !== 'callee' && n[k] && typeof n[k] === 'object') walk(n[k], love); else if (k === 'callee') walk(n[k], love);
    })(step, 0);
    const uniq = []; for (const l of got.concat(after)) if (!uniq.some((u) => u[1] === l[1])) uniq.push(l); return uniq;
  }
  (function find(n) { if (!n || typeof n !== 'object') return; if (Array.isArray(n)) return n.forEach(find); if (isStep(n)) { out.push({ title: key(n, 'title').value.value, lines: lines(n) }); return; } for (const k in n) if (k !== 'type' && n[k] && typeof n[k] === 'object') find(n[k]); })(ast.body);
  return out;
}
const saga = chaptersOf('saga.js'), head = saga.slice(0, -1);
const files = fs.readFileSync(DIR + 'saga.js', 'utf8').match(/import \{ act\w+ \} from '\.\/[^']+'/g).map((l) => l.match(/'\.\/([^']+)'/)[1]);
const order = ['actTwo', 'actThree', 'actFour', 'actFive', 'actSix'].map((name) => files.find((f) => read(f).includes('function ' + name)));
const chapters = head.concat(...order.map((f) => chaptersOf(f)));
/* the first three chapters are played, not talked through: they get the opening and their short after-talk */
const all = read('saga.js'), said = (start) => { const i = all.indexOf(start); if (i < 0) throw new Error('missing: ' + start); const from = all.lastIndexOf('[[', i); return Function('return ' + all.slice(from, all.indexOf(']]', i) + 2))(); };
const open = read('story.js').match(/quest: \{ title: '[^']+', open: (\[\[.*?\]\]),/)[1];
chapters[0].lines = Function('M', 'A', 'R', 'N', 'return ' + open)('Elder Mira', 'Aiko', 'Radio', 'Narrator').concat(said('The air is humming again.')); chapters[1].lines = said('All four keys!'); chapters[2].lines = said('The Titan was only her herald.');
fs.writeFileSync('games/story.json', JSON.stringify({ chapters }));
console.log(chapters.map((c, i) => (i + 1) + ' ' + c.title + ': ' + c.lines.length).join('\n')); console.log(fs.statSync('games/story.json').size, 'bytes');
