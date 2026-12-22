#!/usr/bin/env python3
"""Puts nav-plus.js right after </header> (not deferred) so the final menu is there on first paint.
Run after editing nav-plus.js:  python3 scripts/add_nav_plus.py"""
import glob, hashlib, re
v = hashlib.md5(open('nav-plus.js', 'rb').read()).hexdigest()[:8]
n = 0
for f in glob.glob('**/*.html', recursive=True):
    h = open(f, errors='ignore').read()
    m = re.search(r'<script src="((?:\.\./)*)tidy\.js[^"]*"', h)
    if not m: continue
    pre = m.group(1)
    h2 = re.sub(r'<script src="(?:\.\./)*nav-plus\.js[^"]*"[^>]*></script>', '', h)
    h2 = h2.replace('</header>', '</header><script src="%snav-plus.js?v=%s"></script>' % (pre, v), 1)
    if h2 != h: open(f, 'w').write(h2); n += 1
print('updated', n, 'pages, v=' + v)
