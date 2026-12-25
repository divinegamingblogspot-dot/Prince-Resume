#!/usr/bin/env python3
"""Builds nova-kb.json: a small index (title, description, url) of the public pages so Nova can point to the
right case study / article. Re-run after adding pages:  python3 scripts/build_nova_kb.py"""
import glob, html, json, re, os
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
skip = {'404.html', 'thank-you.html', 'privacy.html', 'admin.html', 'nova.html', 'book.html'}
out = []
for f in sorted(glob.glob(root + '/*.html') + glob.glob(root + '/*/*.html')):
    rel = os.path.relpath(f, root).replace(os.sep, '/')
    if rel in skip or rel.startswith(('googlefd', 'hi/')): continue
    t = open(f, encoding='utf-8').read()
    if 'noindex' in t[:6000]: continue
    ti = re.search(r'<meta property="og:title" content="([^"]*)"', t) or re.search(r'<title>([^<]*)', t)
    de = re.search(r'<meta name="description" content="([^"]*)"', t)
    if not ti or not de: continue
    title = re.sub(r'\s*[|—-]\s*(marketerr.*|Prince Dixit.*)$', '', html.unescape(ti.group(1))).strip()
    out.append({'u': '/' + rel[:-5] if rel != 'index.html' else '/', 't': title, 'd': html.unescape(de.group(1))[:200]})
json.dump(out, open(root + '/nova-kb.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'pages indexed')
