#!/usr/bin/env python3
"""Inserts nova-brain.js (before nova-live.js, same relative prefix) on every page that loads nova-live.js. Idempotent; updates the ?v= hash.
Run after editing nova-brain.js:  python3 scripts/add_nova_brain.py"""
import glob, hashlib, re, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
h = lambda f: hashlib.md5(open(os.path.join(root, f), 'rb').read()).hexdigest()[:8]
hb, hl = h('nova-brain.js'), h('nova-live.js')
n = 0
for f in sorted(glob.glob(root + '/*.html') + glob.glob(root + '/*/*.html')):
    t = open(f, encoding='utf-8').read()
    m = re.search(r'<script src="((?:\.\./)?)nova-live\.js\?v=[a-z0-9]+"( defer)?></script>', t)
    if not m: continue
    pre = m.group(1)
    t = re.sub(r'<script src="(?:\.\./)?nova-brain\.js\?v=[a-z0-9]+" defer></script>', '', t)
    t = re.sub(r'<script src="((?:\.\./)?)nova-live\.js\?v=[a-z0-9]+"( defer)?></script>',
               '<script src="%snova-brain.js?v=%s" defer></script><script src="%snova-live.js?v=%s" defer></script>' % (pre, hb, pre, hl), t, 1)
    open(f, 'w', encoding='utf-8').write(t); n += 1
print('updated', n, 'pages; brain', hb, 'live', hl)
