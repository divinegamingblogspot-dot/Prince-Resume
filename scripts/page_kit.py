"""Small helper used by the page builders: takes the shell (head, header, footer, scripts) of free-audit.html and swaps in a new page."""
import html, json, os, re
B = 'https://marketerr.divinegamingblogspot.workers.dev'
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
e = lambda s: html.escape(str(s), quote=True)
WRAP = 'style="max-width:1180px;margin-inline:auto;padding-inline:clamp(18px,4vw,40px)"'
GRID = 'style="grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))!important"'
TODAY = '2026-12-26'
HERO = ('html body[data-prince-theme][data-prince-mode] main>section.inner-section.inner-section{padding-inline:clamp(18px,4vw,40px)!important}.landing-hero{max-width:1180px;margin:0 auto;padding:clamp(56px,9vw,112px) clamp(18px,4vw,40px) 36px}.mk-crumbs+.landing-hero{padding-top:132px}.landing-hero .eyebrow{font:700 12px/1.4 system-ui;letter-spacing:.12em;color:var(--theme-accent);text-transform:uppercase}.landing-hero h1{max-width:900px;font-size:clamp(36px,6vw,68px);line-height:1.04;letter-spacing:-.045em;margin:18px 0}'
        '.landing-hero p{max-width:760px;font-size:clamp(16px,2vw,20px);line-height:1.7;color:var(--theme-muted)}.landing-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:26px}.landing-note{max-width:1180px;margin:0 auto 60px;padding:0 clamp(18px,4vw,40px);color:var(--theme-muted);line-height:1.7}')

def cards(items, tag='h3'):
    return ''.join(f'<article class="inner-card"><{tag} aria-level="3">{e(a)}</{tag}><p>{b}</p></article>' for a, b in items)

def section(label, h2, body, lead='', extra=''):
    return f'<section class="inner-section" {WRAP}{extra}><div class="inner-label">{e(label)}</div><h2>{e(h2)}</h2>' + (f'<p class="inner-lead">{lead}</p>' if lead else '') + body + '</section>'

def faq_block(faq):
    return section('FAQ', 'Common questions', '<div class="faq-list">' + ''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in faq) + '</div>')

def faq_ld(faq):
    return {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]}

def build(slug, title, desc, keys, crumb, main, ld=(), css='', scripts='', image='og-image.png', kind='website'):
    """slug may contain one folder (landing-pages/x). Links inside `main` should start with '/'."""
    assert len(title) <= 65, (slug, len(title), title); assert 70 <= len(desc) <= 160, (slug, len(desc))
    s = open('free-audit.html', encoding='utf-8').read(); url = f'{B}/{slug}'; up = '../' * slug.count('/')
    i, j = s.index('<main'), s.index('</main>'); head, tail = s[:i], s[j:]
    head = head.replace(f'{B}/free-audit', url).replace(f'{B}/images/share/free-audit.jpg', f'{B}/images/{image}')
    head = head.replace('content="image/jpeg"', 'content="image/png"') if image.endswith('.png') else head
    head = re.sub(r'<title>.*?</title>', lambda m: f'<title>{e(title)}</title>', head, count=1, flags=re.S)
    head = re.sub(r'(<meta name="keywords" content=")[^"]*', lambda m: m.group(1) + e(keys), head, count=1)
    head = re.sub(r'(<meta name="description" content=")[^"]*', lambda m: m.group(1) + e(desc), head, count=1)
    head = re.sub(r'(<meta (?:property|name)="(?:og|twitter):title" content=")[^"]*', lambda m: m.group(1) + e(title), head)
    head = re.sub(r'(<meta (?:property|name)="(?:og|twitter):description" content=")[^"]*', lambda m: m.group(1) + e(desc), head)
    head = re.sub(r'(<meta (?:property|name)="(?:og|twitter):image:alt" content=")[^"]*', lambda m: m.group(1) + e(crumb + ' - marketerr'), head)
    parent = [(1, 'Home', B + '/')] + ([(2, 'Services', B + '/studio')] if slug.startswith('landing-pages/') else [(2, 'Google Sheets', B + '/sheets')] if slug.startswith('sheets/') else [])
    graph = [{"@type": "WebPage", "@id": url + "#webpage", "url": url, "name": title, "description": desc, "inLanguage": "en-IN", "dateModified": TODAY, "isPartOf": {"@id": B + "/#website"}, "about": {"@id": B + "/#prince-dixit"}},
             {"@type": "BreadcrumbList", "itemListElement": [{"@type": "ListItem", "position": n, "name": a, "item": u} for n, a, u in parent] + [{"@type": "ListItem", "position": len(parent) + 1, "name": crumb, "item": url}]}] + list(ld)
    first = [True]
    def one(m):
        if first[0]: first[0] = False; return '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False) + '</script>'
        return ''
    head = re.sub(r'<script type="application/ld\+json">.*?</script>', one, head, flags=re.S)
    head = head.replace('</head>', f'<style>{HERO}{css}</style></head>', 1)
    head = re.sub(r'<link rel="alternate" hreflang="(?:hi|hi-IN)"[^>]*>', '', head)      # scripts/build_hi.py adds it back for the pages that have a Hindi twin
    head = head.replace('data-page="free-audit"', f'data-page="{slug.split("/")[-1]}"')
    mid = ('<li><a href="/studio">Services</a></li>' if slug.startswith('landing-pages/') else '<li><a href="/sheets">Google Sheets</a></li>' if slug.startswith('sheets/') else '')
    crumbs = f'<div class="mk-crumbs" role="navigation" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li>{mid}<li><span aria-current="page" title="{e(crumb)}">{e(crumb)}</span></li></ol></div>'
    out = head + '<main id="main-content">' + crumbs + main + tail
    if scripts: out = out.replace('</body>', scripts + '</body>', 1)
    if up:   # files next to the page live one folder up
        out = re.sub(r'(href|src)="(?!https?:|/|#|mailto:|tel:|data:|\.\./)([^"]+\.(?:css|js|svg|woff2|html)[^"]*)"', lambda m: f'{m.group(1)}="{up}{m.group(2)}"', out)
    open(slug + '.html', 'w', encoding='utf-8').write(out)
    return url

def sitemap(urls, priority='0.7', freq='monthly'):
    """Adds pages (paths without a leading slash) to sitemap.xml, or refreshes their date."""
    s = open('sitemap.xml', encoding='utf-8').read()
    for u in urls:
        loc = f'{B}/{u}'; s = re.sub(r'[ \t]*<url><loc>' + re.escape(loc) + r'</loc>.*?</url>\n?', '', s, flags=re.S)
        s = s.replace('</urlset>', f'  <url><loc>{loc}</loc><lastmod>{TODAY}</lastmod><changefreq>{freq}</changefreq><priority>{priority}</priority></url>\n</urlset>')
    open('sitemap.xml', 'w', encoding='utf-8').write(s)
