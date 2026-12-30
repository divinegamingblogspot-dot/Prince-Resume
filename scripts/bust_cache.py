#!/usr/bin/env python3
"""Append ?v=<content hash> to local CSS/JS references in every HTML page so visitors never see stale assets.
Run after editing any .css/.js file:  python3 scripts/bust_cache.py
It first writes the header menu into every page (scripts/add_nav_plus.py), so pages made by the other builders get the final header too."""
import re, glob, hashlib, os, subprocess, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def h(path):
    try: return hashlib.md5(open(path, 'rb').read()).hexdigest()[:8]
    except OSError: return None
subprocess.run([sys.executable, os.path.join(root, 'scripts', 'add_nav_plus.py')], check=True)
def inner(s, base):
    """files that a script loads by itself, written as "name.js?v=..." inside quotes"""
    def fix(m):
        v = h(os.path.join(base, m.group(2))); return f'{m.group(1)}{m.group(2)}?v={v}{m.group(1)}' if v else m.group(0)
    return re.sub(r'(["\'])((?:\.\.?/)*(?:[\w-]+/)*[\w-]+\.(?:js|css))\?v=\w+\1', fix, s)
for f in [root + '/' + x for x in ('nova-models.js', 'nova-girl.js', 'nova-3d-page.js', '3d-lib.js', 'home-box.js', 'site-look.js', 'admin.js', 'admin-design.js', 'admin-build.js', 'admin-extra.js', 'admin-tools.js', 'site-data.js', 'nav-plus.js')]:
    s = open(f, encoding='utf-8').read(); s2 = inner(s, root)
    if s2 != s: open(f, 'w', encoding='utf-8').write(s2)
n = 0
for f in glob.glob(root + '/**/*.html', recursive=True):
    if '/vendor/' in f or re.match(r'google[0-9a-f]{8,}\.html$', os.path.basename(f)): continue
    base = os.path.dirname(f)
    s = open(f, encoding='utf-8').read()
    def fix(m):
        attr, q, url = m.group(1), m.group(2), m.group(3)
        if re.match(r'(https?:)?//', url): return m.group(0)
        clean = url.split('?')[0]
        if not re.search(r'\.(css|js)$', clean): return m.group(0)
        path = os.path.join(root, clean.lstrip('/')) if clean.startswith('/') else os.path.join(base, clean)
        v = h(path)
        return f'{attr}={q}{clean}?v={v}{q}' if v else m.group(0)
    s2 = re.sub(r'(href|src)=(["\'])([^"\']+\.(?:css|js)(?:\?[^"\']*)?)\2', fix, s)
    s2 = inner(s2, base)
    if s2 != s: open(f, 'w', encoding='utf-8').write(s2); n += 1
print('updated', n, 'pages')
