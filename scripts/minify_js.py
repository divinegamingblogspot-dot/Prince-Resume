#!/usr/bin/env python3
"""Minifies site scripts. Readable SOURCES live in src/js/ (edit those); this writes the minified build to the repo root.
First run copies each root file into src/js/ as the source. Afterwards:  python3 scripts/minify_js.py  then  python3 scripts/bust_cache.py
Skipped: supabase-config.js, admin.js, sw.js (kept as-is)."""
import glob, os, re, shutil, subprocess
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
SKIP = {'supabase-config.js', 'admin.js', 'sw.js', 'nova-girl.js'}   # nova-girl.js is edited directly; src/js has an old copy
names = set()
for f in glob.glob('*.html') + glob.glob('*/*.html'):
    names |= set(re.findall(r'<script[^>]*src="(?:\.\./)?([a-z0-9._-]+\.js)\?v=', open(f, errors='ignore').read()))
os.makedirs('src/js', exist_ok=True); before = after = 0
for n in sorted(names - SKIP):
    if not os.path.exists(n): continue
    src = 'src/js/' + n
    if not os.path.exists(src): continue   # no readable source: the root file is the source
    r = subprocess.run(['npx', '--yes', 'esbuild@0.25.0', src, '--minify', '--legal-comments=none', '--outfile=' + n, '--log-level=warning'], capture_output=True, text=True)
    if r.returncode: print('FAILED', n, r.stderr[:200]); shutil.copy(src, n); continue
    before += os.path.getsize(src); after += os.path.getsize(n)
print('minified %d KB -> %d KB' % (before // 1024, after // 1024))
