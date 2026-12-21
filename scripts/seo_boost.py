#!/usr/bin/env python3
"""Idempotent SEO pass over every public page. Safe to re-run (run it LAST, after build_hire_pages.py / minify / bust_cache).
  1. internal <a href="x.html"> -> clean canonical paths (/x, /dir/), so links match canonicals + sitemap (no redirect hop, no duplicate URLs)
  2. visible breadcrumb trail generated from each page's own BreadcrumbList JSON-LD (visible text always matches the markup)
  3. self-referencing hreflang (en-IN + x-default) and Delhi geo meta
  4. heading levels: h3 that directly follows h1 gets aria-level="2" (same convention the hire pages already use; no visual change)
  5. wa.me links get rel="nofollow" (utility deep links, not editorial); other external links keep follow + noopener
  6. descriptive alt text for the decorative-looking hero illustration on case studies
  7. BreadcrumbList JSON-LD on landing pages that lacked it
Usage: python3 scripts/seo_boost.py [--dry]"""
import glob, html, json, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
DRY = '--dry' in sys.argv
BASE = 'https://marketerr.divinegamingblogspot.workers.dev'
SKIP_FILES = {'admin.html', 'portal.html', 'offline.html', '404.html'}
NOINDEX_FILES = SKIP_FILES | {'thank-you.html', 'share-feedback.html', 'case.html', 'post.html'}
e = html.escape

CRUMB_CSS = ('<style id="mk-crumbs-css">.mk-crumbs{position:absolute;top:84px;left:clamp(18px,4vw,44px);right:clamp(18px,4vw,44px);z-index:6;'
 'font:600 12px/1.3 Inter,system-ui,sans-serif;letter-spacing:.01em;pointer-events:none}'
 '.mk-crumbs ol{display:flex;align-items:center;margin:0;padding:0;list-style:none;white-space:nowrap;overflow:hidden}'
 '.mk-crumbs li{display:inline-flex;align-items:center;min-width:0;white-space:nowrap;flex:none;margin:0;padding:0}.mk-crumbs li:last-child{flex:1 1 auto}'
 '.mk-crumbs li+li:before{content:"/";margin:0 8px;opacity:.4}'
 '.mk-crumbs a{color:inherit;opacity:.72;text-decoration:none;pointer-events:auto;white-space:nowrap}'
 '.mk-crumbs a:hover,.mk-crumbs a:focus-visible{opacity:1;text-decoration:underline}'
 '.mk-crumbs [aria-current]{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700}'
 '.mk-crumbs+.landing-hero{padding-top:132px}main.brief-wrap:has(>.mk-crumbs){padding-top:124px!important}html body main.inner-page.blog-article-page:has(>.mk-crumbs){padding-top:120px!important}'
 '@media(max-width:600px){.mk-crumbs{top:80px;font-size:11px}}@media print{.mk-crumbs{display:none}}</style>')

def clean_href(href, fdir):
    if re.match(r'(?i)(https?:|//|mailto:|tel:|#|javascript:|data:|sms:|whatsapp:)', href): return href
    m = re.match(r'^([^?#]*)(.*)$', href); path, rest = m.group(1), m.group(2)
    if not path.endswith('.html'): return href
    res = os.path.normpath(os.path.join(fdir, path)) if not path.startswith('/') else path.lstrip('/')
    if not os.path.isfile(res) or os.path.basename(res) in SKIP_FILES: return href
    if res == 'index.html': new = '/'
    elif res.endswith('/index.html'): new = '/' + res[:-10]
    else: new = '/' + res[:-5]
    return new + rest

def process(f):
    src = open(f, encoding='utf-8').read(); h = src; fdir = os.path.dirname(f)
    name = os.path.basename(f); indexable = name not in NOINDEX_FILES and not name.startswith('google')
    # 1 clean internal links (anchors only)
    h = re.sub(r'(<a\b[^>]*?\bhref=)(["\'])([^"\']*)\2', lambda m: m.group(1) + m.group(2) + clean_href(m.group(3), fdir) + m.group(2), h)
    # 5 nofollow on wa.me utility links
    def rel_fix(m):
        tag = m.group(0)
        if 'wa.me/' not in tag: return tag
        rm = re.search(r'\brel=(["\'])([^"\']*)\1', tag)
        if rm:
            if 'nofollow' in rm.group(2).split(): return tag
            return tag.replace(rm.group(0), 'rel=%s%s nofollow%s' % (rm.group(1), rm.group(2), rm.group(1)), 1)
        return tag.replace('<a ', '<a rel="nofollow noopener" ', 1)
    h = re.sub(r'<a\b[^>]*>', rel_fix, h)
    # 7 BreadcrumbList for landing pages lacking it
    if f.startswith('landing-pages/') and indexable and 'BreadcrumbList' not in h:
        t = re.search(r'<title>([^<|]*)', h); nm = (t.group(1).strip() if t else name[:-5].replace('-', ' ').title())
        url = BASE + '/' + f[:-5]
        ld = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Home", "item": BASE + "/"},
            {"@type": "ListItem", "position": 2, "name": "Studio", "item": BASE + "/studio"},
            {"@type": "ListItem", "position": 3, "name": nm, "item": url}]}
        h = h.replace('</head>', '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False) + '</script></head>', 1)
    if indexable and f != 'index.html':
        # 2 visible breadcrumbs from the page's BreadcrumbList
        body_nojs = re.sub(r'<script.*?</script>', '', h, flags=re.S)
        has_visible = re.search(r'class="[^"]*breadcrumb|aria-label="[^"]*[Bb]readcrumb|class="mk-crumbs"', body_nojs)
        bl = None
        for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
            try: j = json.loads(blk)
            except Exception: continue
            for it in (j.get('@graph', [j]) if isinstance(j, dict) else j):
                if isinstance(it, dict) and it.get('@type') == 'BreadcrumbList': bl = it
        if bl and not has_visible and re.search(r'<main\b[^>]*>', h):
            items = bl['itemListElement']; lis = []
            for i, it in enumerate(items):
                nm = it.get('name', ''); nm = 'Home' if i == 0 else nm
                nm = re.sub(r'\s*\|\s*marketerr.*$', '', nm)
                u = it.get('item', '').replace(BASE, '') or '/'
                if i == len(items) - 1: lis.append('<li><span aria-current="page" title="%s">%s</span></li>' % (e(nm), e(nm)))
                else: lis.append('<li><a href="%s">%s</a></li>' % (e(u), e(nm)))
            nav = '<div class="mk-crumbs" role="navigation" aria-label="Breadcrumb"><ol>' + ''.join(lis) + '</ol></div>'   # div+role: global nav{} CSS (uppercase, mobile menu) must not apply
            h = re.sub(r'(<main\b[^>]*>)', lambda m: m.group(1) + nav, h, count=1)
        # 3 hreflang + geo
        mc = re.search(r'<link rel="canonical" href="([^"]+)">', h)
        if mc and 'hreflang=' not in h:
            u = mc.group(1)
            h = h.replace(mc.group(0), mc.group(0) + '<link rel="alternate" hreflang="en-IN" href="%s"><link rel="alternate" hreflang="x-default" href="%s">' % (u, u), 1)
        if mc and 'name="geo.region"' not in h:
            h = h.replace('</head>', '<meta name="geo.region" content="IN-DL"><meta name="geo.placename" content="Delhi, India"></head>', 1)
    if 'class="mk-crumbs"' in h:
        h = re.sub(r'<style id="mk-crumbs-css">.*?</style>', '', h, flags=re.S)
        h = h.replace('</head>', CRUMB_CSS + '</head>', 1)
    # 4 heading levels
    if indexable:
        eff = 0; edits = []
        for m in re.finditer(r'<h([1-6])\b([^>]*)>', h):
            lvl = int(m.group(1)); al = re.search(r'aria-level="(\d)"', m.group(2))
            cur = int(al.group(1)) if al else lvl
            if eff and cur > eff + 1 and not al: edits.append((m, eff + 1)); cur = eff + 1
            eff = cur
        for m, lv in reversed(edits):
            h = h[:m.end() - 1] + ' aria-level="%d"' % lv + h[m.end() - 1:]
    # 6 alt text on case-study hero illustration
    if f.startswith('work/case-'):
        t = re.search(r'<title>([^<|]*)', h); label = (t.group(1).strip() if t else 'Case study')
        h = re.sub(r'<img ([^>]*?)alt=""([^>]*?width="260"[^>]*>)', lambda m: '<img %salt="%s"%s' % (m.group(1), e('Illustration for the case study: ' + label), m.group(2)), h)
    if h != src and not DRY: open(f, 'w', encoding='utf-8').write(h)
    return h != src

files = [f for f in sorted(glob.glob('*.html') + glob.glob('*/*.html')) if not f.startswith('vendor/')]
n = sum(process(f) for f in files)
print(('would change' if DRY else 'changed'), n, 'of', len(files), 'pages')
