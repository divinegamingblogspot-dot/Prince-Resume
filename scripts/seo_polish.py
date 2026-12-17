#!/usr/bin/env python3
"""Sitewide SEO/performance polish, idempotent: title length (<=65), meta description length (70-160), <img> width/height from
SVG viewBox or raster size, decoding=async and loading=lazy (not on the first image). Run from repo root after adding pages."""
import glob, html, os, re, struct
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
skip = {'admin.html', 'nova.html', 'thank-you.html', 'portal.html', 'offline.html', '404.html'}
def size_of(path):
    try:
        if path.endswith('.svg'):
            m = re.search(r'viewBox="[\d.\-]+ [\d.\-]+ ([\d.]+) ([\d.]+)"', open(path, errors='ignore').read(2000))
            return (int(float(m.group(1))), int(float(m.group(2)))) if m else None
        d = open(path, 'rb').read(32)
        if d[:8] == b'\x89PNG\r\n\x1a\n': return struct.unpack('>II', d[16:24])
    except OSError: pass
    return None
def short_title(t):
    t = t.replace(' | Prince Dixit, marketerr', ' | marketerr').replace(' | marketerr Blog', ' | marketerr')
    if len(t) > 65:
        head, _, tail = t.rpartition(' | ')
        if head and len(head) > 50: head = head[:50].rsplit(' ', 1)[0]
        t = (head + ' | ' + tail) if head else t[:62].rsplit(' ', 1)[0]
    return t
def short_desc(d):
    if len(d) <= 160: return d
    cut = d[:157]
    for sep in ('. ', '; ', ', ', ' '):
        i = cut.rfind(sep)
        if i > 90: cut = cut[:i]; break
    return cut.rstrip(' ,;:.') + '.'
n = 0
for f in sorted(glob.glob('*.html') + glob.glob('*/*.html')):
    if f in skip or f.startswith('googlefd'): continue
    t = o = open(f, encoding='utf-8').read()
    if 'noindex' in t[:6000]: continue
    m = re.search(r'<title>(.*?)</title>', t, re.S)
    if m:
        cur = html.unescape(m.group(1)).strip()
        if len(cur) > 65: t = t.replace(m.group(0), '<title>' + html.escape(short_title(cur), quote=False) + '</title>', 1)
    m = re.search(r'(<meta name="description" content=")([^"]*)(")', t)
    if m:
        d = html.unescape(m.group(2))
        if len(d) > 165: t = t.replace(m.group(0), m.group(1) + html.escape(short_desc(d)) + m.group(3), 1)
        elif len(d) < 70: t = t.replace(m.group(0), m.group(1) + html.escape(d.rstrip('.…') + '. Delhi-based specialist, free written audit and a clear quote, with no obligation.') + m.group(3), 1)
    base = os.path.dirname(f); first = [True]
    def img(mm):
        tag = mm.group(0); isfirst = first[0]; first[0] = False
        src = re.search(r' src="([^"]+)"', tag)
        if not src or src.group(1).startswith(('http', 'data:')): return tag
        if (' width=' not in tag or ' height=' not in tag):
            s = size_of(os.path.normpath(os.path.join(base, src.group(1).split('?')[0])))
            if s: tag = tag.replace('<img', '<img width="%d" height="%d"' % s, 1)
        if ' decoding=' not in tag: tag = tag.replace('<img', '<img decoding="async"', 1)
        if ' loading=' not in tag and not isfirst and ' fetchpriority' not in tag: tag = tag.replace('<img', '<img loading="lazy"', 1)
        return tag
    mm = re.search(r'<main.*?</main>', t, re.S)
    if mm: t = t.replace(mm.group(0), re.sub(r'<img\b[^>]*>', img, mm.group(0)), 1)
    if t != o: open(f, 'w', encoding='utf-8').write(t); n += 1
print('polished', n, 'pages')
