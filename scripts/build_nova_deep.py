#!/usr/bin/env python3
"""Builds nova-deep.json: for every public page its headings and FAQ question/answer pairs (text already on the page).
Nova loads it lazily on the first question so she can answer from page content. Re-run after adding pages:
python3 scripts/build_nova_deep.py"""
import glob, html, json, os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
skip = {'404.html','thank-you.html','privacy.html','admin.html','nova.html','book.html','offline.html','portal.html','share-feedback.html'}
def clean(x): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip()
out = []
for f in sorted(glob.glob(root + '/*.html') + glob.glob(root + '/*/*.html')):
    rel = os.path.relpath(f, root).replace(os.sep, '/')
    if rel in skip or rel.startswith('googlefd'): continue
    t = open(f, encoding='utf-8').read()
    if 'noindex' in t[:6000]: continue
    ti = re.search(r'<meta property="og:title" content="([^"]*)"', t) or re.search(r'<title>([^<]*)', t)
    if not ti: continue
    title = re.sub(r'\s*[|—-]\s*(marketerr.*|Prince Dixit.*)$', '', html.unescape(ti.group(1))).strip()
    m = re.search(r'<main.*?</main>', t, re.S); body = m.group(0) if m else t
    body = re.sub(r'<(script|style|nav|aside)\b.*?</\1>', '', body, flags=re.S)
    heads = []
    for h in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', body, re.S):
        h = clean(h)
        if 3 < len(h) < 90 and h not in heads: heads.append(h)
    faq = []
    for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', t, re.S):
        try: j = json.loads(blk)
        except Exception: continue
        for it in (j if isinstance(j, list) else [j]):
            if isinstance(it, dict) and it.get('@type') == 'FAQPage':
                for q in it.get('mainEntity', []):
                    a = q.get('acceptedAnswer', {}).get('text', '')
                    if q.get('name') and a: faq.append([clean(q['name']), clean(a)[:420]])
    paras = [clean(p) for p in re.findall(r'<p[^>]*>(.*?)</p>', body, re.S)]
    paras = [p for p in paras if 60 < len(p) < 400][:3]
    out.append({'u': '/' + rel[:-5] if rel != 'index.html' else '/', 't': title, 'h': heads[:14], 'f': faq[:8], 'p': paras})
json.dump(out, open(root + '/nova-deep.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'pages,', os.path.getsize(root + '/nova-deep.json') // 1024, 'KB')
