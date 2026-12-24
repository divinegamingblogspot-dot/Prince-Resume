#!/usr/bin/env node
/* Removes rules that can never match from the built stylesheets (home.min.css and bundle-*.min.css). Nothing visible changes:
   a rule goes only when it needs a class or id that appears in none of the pages using that stylesheet and in no script.
   Names put together in scripts ("mk-" + x) keep every rule that starts that way. The source .css files stay complete.
   Needs: npm i postcss postcss-selector-parser. Runs from build-home-css.sh and build_css_bundles.py; prints what it saved. */
import fs from 'fs'; import path from 'path'; import { createRequire } from 'module';
const need = createRequire((process.env.NODE_PATH || process.cwd() + '/node_modules') + '/'), postcss = need('postcss'), parser = need('postcss-selector-parser');
const files = process.argv.slice(2), walk = (d, r = []) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (/^(\.git|node_modules|models|images|fonts|android|supabase|scripts)$/.test(f.name)) continue; const p = path.join(d, f.name); f.isDirectory() ? walk(p, r) : r.push(p); } return r; };
const all = walk('.'), words = (t) => t.match(/[A-Za-z_][\w-]*/g) || [];
const scripts = all.filter((f) => /\.js$/.test(f) && !/^(admin|sw)/.test(path.basename(f)) && !/^vendor\/(supabase|dna-|helix)/.test(f)), known = new Set(), starts = new Set();
for (const f of scripts) { const t = fs.readFileSync(f, 'utf8'); for (const w of words(t)) known.add(w); for (const m of t.matchAll(/([A-Za-z][\w-]*-)(?:['"`]\s*\+|\$\{)/g)) starts.add(m[1]); for (const m of t.matchAll(/(?:className|classList\.\w+\(|class=)[^;]{0,60}?['" ]([a-z]{1,6})['"`]\s*\+/gi)) starts.add(m[1]); }
const pages = all.filter((f) => /\.html$/.test(f)).map((f) => fs.readFileSync(f, 'utf8'));
for (const file of files) {
  const name = path.basename(file), names = new Set(known); for (const p of pages) if (p.includes(name)) for (const w of words(p)) names.add(w);
  const alive = (n) => names.has(n) || [...starts].some((s) => n.startsWith(s));
  const can = (sel) => sel.nodes.every((n) => { if (n.type === 'class' || n.type === 'id') return alive(n.value); if (n.type === 'pseudo' && /^:(is|where|matches|has)$/.test(n.value) && n.nodes.length) return n.nodes.some(can); return true; });
  const css = fs.readFileSync(file, 'utf8'), root = postcss.parse(css); let gone = 0;
  root.walkRules((r) => { if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return; const keep = []; parser((s) => s.each((x) => { if (can(x)) keep.push(x.toString()); })).processSync(r.selector); if (!keep.length) { r.remove(); gone++; } else if (keep.length < r.selectors.length) r.selector = keep.join(','); });
  let more = true; while (more) { more = false; root.walkAtRules((a) => { if (a.nodes && !a.nodes.length && !/^(font-face|layer|property)$/.test(a.name)) { a.remove(); more = true; } }); }
  const text = root.toString(), anim = new Set(words(text.replace(/@keyframes\s+[\w-]+/g, ''))); root.walkAtRules(/keyframes$/, (a) => { if (!anim.has(a.params.trim()) && !names.has(a.params.trim())) a.remove(); });
  const out = root.toString(); fs.writeFileSync(file, out); console.log(name, css.length, '->', out.length, 'bytes,', gone, 'rules that nothing uses');
}
