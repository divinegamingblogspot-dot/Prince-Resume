#!/usr/bin/env python3
"""Builds nav-index.json: the page list behind the header's "Find a page" search.
Run from the repo root after adding, renaming or retitling a public page:  python3 scripts/build_nav_index.py
"""
import glob, html, json, re
SKIP = {'admin','portal','book','case','offline','404','googlefd45f535ea007ace','thank-you','share-feedback','post'}
GROUP = {'blog':'Blog','hire':'Hire and services','landing-pages':'Services','experience':'Career','work':'Work','systems':'Work'}
STOP = set('the and for you your with are that this from can get all one how what when will not our its has have was they them then than also more most some any each into about here there just like use used using see open read page pages'.split())
def words_of(h):
    """headings, and every distinct word in the page's own content (not the menu or footer), so search can find anything written on it"""
    m = re.search(r'<main\b[^>]*>(.*)</main>', h, re.S)
    body = m.group(1) if m else h.split('<body', 1)[-1]
    body = re.sub(r'<(script|style|header|footer|nav|noscript)\b.*?</\1>', ' ', body, flags=re.S)
    text = lambda x: html.unescape(re.sub(r'<[^>]+>', ' ', x))
    heads = ' | '.join(' '.join(text(x[1]).split()) for x in re.findall(r'<(h[1-3]|summary)\b[^>]*>(.*?)</\1>', body, re.S))
    seen = []
    for w in re.findall(r"[a-z0-9]{2,24}", text(body).lower()):
        if w not in STOP and w not in seen and not (w.isdigit() and len(w) < 3): seen.append(w)
    return heads[:600], ' '.join(seen[:450])
def clean(t):
    t = html.unescape(re.sub(r'\s+', ' ', t)).strip()
    return re.sub(r'\s*[|\u2013\u2014-]\s*(marketerr.*|Prince Dixit.*)$', '', t, flags=re.I)
def short(t):
    t = clean(t).split(' | ')[0].strip()
    return t
def trim(t, n=120):
    t = clean(t)
    if len(t) <= n: return t
    return t[:n].rsplit(' ', 1)[0].rstrip(',;:. ') + '\u2026'
out = []
for f in sorted(glob.glob('*.html') + glob.glob('*/*.html')):
    parts = f.split('/')
    stem = parts[-1][:-5]
    if (len(parts) == 1 and stem in SKIP) or parts[0] == 'hi': continue
    h = open(f, errors='ignore').read()
    if re.search(r'<meta[^>]+name="robots"[^>]+noindex', h, re.I): continue
    m = re.search(r'<title>(.*?)</title>', h, re.S)
    d = re.search(r'<meta[^>]+name="description"[^>]+content="([^"]*)"', h)
    if not m: continue
    url = f[:-10] if f.endswith('/index.html') else f   # hire/index.html -> hire/
    if f == 'index.html': url = 'index.html'
    heads, words = words_of(h)
    out.append({'h': heads, 'w': words, 't': short(m.group(1)), 'u': url, 'g': GROUP.get(parts[0], 'Pages') if len(parts) > 1 else 'Pages', 'd': trim(d.group(1)) if d else ''})
json.dump(out, open('nav-index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'pages ->', 'nav-index.json')
