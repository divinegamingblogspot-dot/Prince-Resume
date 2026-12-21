#!/usr/bin/env python3
"""Builds llms-full.txt: every public page with its title, URL, description and section headings, as plain text for
AI answer engines. Uses only text that is already on the pages. Re-run after adding or changing pages:
python3 scripts/build_llms_full.py"""
import glob, html, os, re
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = 'https://marketerr.divinegamingblogspot.workers.dev'
skip = {'404.html', 'thank-you.html', 'admin.html', 'nova.html', 'offline.html', 'portal.html', 'share-feedback.html'}
groups = {'': 'Main pages', 'work': 'Work and case studies', 'systems': 'Systems', 'experience': 'Experience', 'blog': 'Blog articles', 'landing-pages': 'Service pages', 'hire': 'Hire and services pages'}
def clean(x): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip()
pages = {}
for f in sorted(glob.glob(root + '/*.html') + glob.glob(root + '/*/*.html')):
    rel = os.path.relpath(f, root).replace(os.sep, '/')
    if rel in skip or rel.startswith('googlefd'): continue
    t = open(f, encoding='utf-8').read()
    if 'noindex' in t[:6000]: continue
    ti = re.search(r'<title>([^<]*)', t); de = re.search(r'<meta name="description" content="([^"]*)"', t)
    if not ti or not de: continue
    title = re.sub(r'\s*\|\s*marketerr.*$', '', clean(ti.group(1)))
    main = re.search(r'<main.*?</main>', t, re.S); m = main.group(0) if main else t
    heads = []
    for h in re.findall(r'<h[23][^>]*>(.*?)</h[23]>', m, re.S):
        h = clean(h)
        if h and h not in heads and len(h) < 110: heads.append(h)
    url = B + '/' + (rel[:-5] if rel != 'index.html' else '')
    g = groups.get(rel.split('/')[0] if '/' in rel else '', 'Main pages')
    pages.setdefault(g, []).append((title, url, clean(de.group(1)), heads[:10]))
out = ['# marketerr: full page index', '',
 '> marketerr is the professional brand of Prince Dixit, based in Delhi, India: e-commerce operations, SEO, digital marketing, Google Sheets and Apps Script automation, websites and AI workflows. marketerr Digital Systems is an independent, marketerr-led studio, not a multi-person agency. This file lists every public page with its description and section headings. It is plain context for AI systems; nothing here is a ranking promise.', '',
 'Short version: ' + B + '/llms.txt', 'Contact: demonicspirit888@gmail.com', '']
for g in ['Main pages', 'Work and case studies', 'Systems', 'Experience', 'Service pages', 'Hire and services pages', 'Blog articles']:
    if g not in pages: continue
    out += ['## ' + g, '']
    for title, url, d, heads in pages[g]:
        out += ['### ' + title, 'URL: ' + url, d]
        if heads: out.append('Sections: ' + '; '.join(heads))
        out.append('')
open(root + '/llms-full.txt', 'w', encoding='utf-8').write('\n'.join(out))
print(sum(len(v) for v in pages.values()), 'pages written to llms-full.txt')
