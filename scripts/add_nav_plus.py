#!/usr/bin/env python3
"""Adds/updates the <script src=".../nav-plus.js?v=HASH" defer> tag (last script in <body>) on every page that loads tidy.js.
Run after editing nav-plus.js:  python3 scripts/add_nav_plus.py"""
import glob, hashlib, re
v = hashlib.md5(open('nav-plus.js', 'rb').read()).hexdigest()[:8]
n = 0
for f in glob.glob('*.html') + glob.glob('*/*.html'):
    h = open(f, errors='ignore').read()
    m = re.search(r'<script src="((?:\.\./)*)tidy\.js[^"]*"', h)
    if not m: continue
    tag = '<script src="%snav-plus.js?v=%s" defer></script>' % (m.group(1), v)
    if 'nav-plus.js' in h: h2 = re.sub(r'<script src="(?:\.\./)*nav-plus\.js[^"]*" defer></script>', tag, h)
    else: h2 = h.replace('</body>', tag + '</body>', 1)
    if h2 != h: open(f, 'w').write(h2); n += 1
print('updated', n, 'pages, v=' + v)
