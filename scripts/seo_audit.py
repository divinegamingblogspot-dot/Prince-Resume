#!/usr/bin/env python3
"""Read-only SEO audit of every public HTML page. Usage: python3 scripts/seo_audit.py [--json out.json] [--verbose]
Checks title/description length, canonical, H1/heading order, OG/Twitter, JSON-LD (+BreadcrumbList), image alt/size/lazy,
external link rel, duplicate titles/descriptions, sitemap + llms.txt coverage, thin pages. Prints a summary and exits 0."""
import glob, json, os, re, sys, collections
from bs4 import BeautifulSoup
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(root)
BASE = re.search(r'https://[^\s"<]+?(?=/?\s|/?<|"|$)', open('robots.txt').read().split('Sitemap:')[-1]).group(0).split('/sitemap.xml')[0]
SKIP_NAMES = {'admin.html', 'portal.html', 'offline.html', '404.html', 'thank-you.html', 'share-feedback.html', 'case.html', 'post.html'}
def public_pages():
    out = []
    for f in sorted(glob.glob('*.html') + glob.glob('*/*.html')):
        if os.path.basename(f) in SKIP_NAMES or os.path.basename(f).startswith('google'): continue
        out.append(f)
    return out
def clean_url(f):
    u = f[:-5] if f.endswith('.html') else f
    if u == 'index': return BASE + '/'
    if u.endswith('/index'): u = u[:-6]
    return BASE + '/' + u
sitemap = open('sitemap.xml').read(); sm_urls = set(re.findall(r'<loc>([^<]+)</loc>', sitemap))
llms = open('llms.txt').read() + open('llms-full.txt').read()
issues = collections.defaultdict(list); titles = collections.defaultdict(list); descs = collections.defaultdict(list); stats = {}
for f in public_pages():
    html = open(f, encoding='utf-8', errors='ignore').read(); s = BeautifulSoup(html, 'lxml'); url = clean_url(f)
    robots = (s.find('meta', attrs={'name': 'robots'}) or {}).get('content', '') if s.find('meta', attrs={'name': 'robots'}) else ''
    noindex = 'noindex' in robots.lower()
    def add(k): issues[k].append(f)
    t = (s.title.string or '').strip() if s.title else ''
    d = (s.find('meta', attrs={'name': 'description'}) or {}).get('content', '') if s.find('meta', attrs={'name': 'description'}) else ''
    can = s.find('link', rel='canonical'); can = can.get('href') if can else ''
    if not t: add('no_title')
    elif len(t) < 25: add('title_short<25')
    elif len(t) > 65: add('title_long>65')
    if not d: add('no_description')
    elif len(d) < 70: add('description_short<70')
    elif len(d) > 165: add('description_long>165')
    if not can: add('no_canonical')
    elif not noindex and can.rstrip('/') != url.rstrip('/') and 'stub' not in f: add('canonical_differs_from_clean_url')
    if not s.html or not s.html.get('lang'): add('no_html_lang')
    if not s.find('meta', attrs={'name': 'viewport'}): add('no_viewport')
    hs = [(int(h.name[1]), h.get_text(' ', strip=True)) for h in s.find_all(re.compile('^h[1-6]$'))]
    h1 = [x for x in hs if x[0] == 1]
    if len(h1) == 0: add('no_h1')
    elif len(h1) > 1: add('multiple_h1')
    hs = [(int(x.get('aria-level') or x.name[1]), x.get_text(' ', strip=True)) for x in s.find_all(re.compile('^h[1-6]$'))]
    prev = 0
    for lvl, _ in hs:
        if prev and lvl > prev + 1: add('heading_level_skip'); break
        prev = lvl
    for p in ('og:title', 'og:description', 'og:image', 'og:url', 'og:type'):
        if not s.find('meta', property=p): add('missing_' + p.replace(':', '_'))
    if not s.find('meta', attrs={'name': 'twitter:card'}): add('missing_twitter_card')
    ld = []
    for sc in s.find_all('script', type='application/ld+json'):
        try:
            j = json.loads(sc.string or '{}'); items = j.get('@graph', [j]) if isinstance(j, dict) else j
            for it in items: ld.append(it.get('@type') if isinstance(it, dict) else None)
        except Exception: add('invalid_jsonld')
    flat = []
    for x in ld: flat += x if isinstance(x, list) else [x]
    if not flat: add('no_jsonld')
    if url != BASE + '/' and 'BreadcrumbList' not in flat and not noindex: add('no_breadcrumb_jsonld')
    if not noindex and not (s.find(attrs={'aria-label': re.compile('breadcrumb', re.I)}) or s.find(class_=re.compile('breadcrumb|mk-crumbs'))) and url != BASE + '/' and 'BreadcrumbList' in flat: add('no_visible_breadcrumb')
    imgs = s.find_all('img')
    for im in imgs:
        if im.get('alt') is None: add('img_missing_alt'); break
    if any(im.get('alt') is None or im.get('alt') == '' for im in imgs if im.get('role') != 'presentation' and im.get('aria-hidden') != 'true'): add('img_empty_or_missing_alt')
    if any(not (im.get('width') and im.get('height')) for im in imgs): add('img_no_dimensions')
    if any(im.get('loading') != 'lazy' for im in imgs[1:]): add('img_not_lazy')
    for a in s.find_all('a', href=True):
        h = a['href']
        if re.match(r'https?://', h) and BASE.split('//')[1] not in h:
            rel = ' '.join(a.get('rel', [])).lower()
            if a.get('target') == '_blank' and 'noopener' not in rel: add('external_blank_no_noopener'); break
    ext_no_rel = [a for a in s.find_all('a', href=True) if re.match(r'https?://', a['href']) and BASE.split('//')[1] not in a['href']]
    if ext_no_rel and not all(set(a.get('rel', [])) & {'noopener', 'noreferrer', 'nofollow', 'ugc', 'sponsored'} for a in ext_no_rel): add('external_link_no_rel')
    if any(re.search(r'\.html([#?]|$)', a['href']) and not a['href'].startswith('http') for a in s.find_all('a', href=True)): add('internal_link_to_dot_html')
    if any(not a.get_text(strip=True) and not a.get('aria-label') and not a.find('img') and not a.find('svg') for a in s.find_all('a', href=True)): add('link_without_text')
    text = s.get_text(' ', strip=True); wc = len(text.split())
    if wc < 250 and not noindex: add('thin_page<250w')
    if not noindex:
        if url not in sm_urls and url + '/' not in sm_urls: add('not_in_sitemap')
        if url not in llms and not re.search(re.escape(url.replace(BASE, '')) + r'[)\s]', llms): add('not_in_llms')
    titles[t].append(f); descs[d].append(f)
    stats[f] = dict(title=len(t), desc=len(d), h1=len(h1), words=wc, ld=flat)
for t, fs in titles.items():
    if t and len(fs) > 1: issues['duplicate_title'] += fs
for d, fs in descs.items():
    if d and len(fs) > 1: issues['duplicate_description'] += fs
print('pages audited:', len(stats), '| base:', BASE)
for k in sorted(issues, key=lambda k: -len(set(issues[k]))):
    v = sorted(set(issues[k])); print(f'{len(v):4d}  {k}' + ('   e.g. ' + ', '.join(v[:3]) if '--verbose' not in sys.argv else '\n       ' + '\n       '.join(v)))
if '--json' in sys.argv: json.dump({'issues': {k: sorted(set(v)) for k, v in issues.items()}, 'stats': stats}, open(sys.argv[sys.argv.index('--json') + 1], 'w'), indent=1)
