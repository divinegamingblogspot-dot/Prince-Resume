#!/usr/bin/env python3
"""Builds nav-index.json: the page list behind the header's "Find a page" search.
Run from the repo root after adding, renaming or retitling a public page:  python3 scripts/build_nav_index.py
"""
import glob, html, json, re
SKIP = {'admin','portal','book','case','offline','404','googlefd45f535ea007ace','thank-you','share-feedback','post'}
GROUP = {'blog':'Blog','hire':'Hire and services','landing-pages':'Services','experience':'Career','work':'Work','systems':'Work'}
def clean(t):
    t = html.unescape(re.sub(r'\s+', ' ', t)).strip()
    return re.sub(r'\s*[|\u2013\u2014-]\s*(marketerr.*|Prince Dixit.*)$', '', t, flags=re.I)
out = []
for f in sorted(glob.glob('*.html') + glob.glob('*/*.html')):
    parts = f.split('/')
    stem = parts[-1][:-5]
    if len(parts) == 1 and stem in SKIP: continue
    h = open(f, errors='ignore').read()
    if re.search(r'<meta[^>]+name="robots"[^>]+noindex', h, re.I): continue
    m = re.search(r'<title>(.*?)</title>', h, re.S)
    d = re.search(r'<meta[^>]+name="description"[^>]+content="([^"]*)"', h)
    if not m: continue
    url = f[:-10] if f.endswith('/index.html') else f   # hire/index.html -> hire/
    if f == 'index.html': url = 'index.html'
    out.append({'t': clean(m.group(1)), 'u': url, 'g': GROUP.get(parts[0], 'Pages') if len(parts) > 1 else 'Pages', 'd': clean(d.group(1))[:140] if d else ''})
json.dump(out, open('nav-index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'pages ->', 'nav-index.json')
