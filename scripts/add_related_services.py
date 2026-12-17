#!/usr/bin/env python3
"""Adds a "Related services" block (3 topic-matched service links + audit/quote buttons) to blog posts, hire pages and service landing pages.
Idempotent. Run from the repo root:  python3 scripts/add_related_services.py"""
import glob, os, re
S = {
 'meta': ('landing-pages/meta-ads-ecommerce.html', 'Meta Ads for e-commerce', 'Funnels, budgets and creative testing'),
 'seo': ('landing-pages/ecommerce-seo.html', 'E-commerce SEO', 'Category and product page structure'),
 'tech': ('landing-pages/seo.html', 'Technical SEO', 'Crawlable structure, speed and schema'),
 'listing': ('landing-pages/product-listing-optimisation.html', 'Product listing optimisation', 'Titles, attributes and images that sell'),
 'metrics': ('landing-pages/ecommerce-metrics-reporting.html', 'Metrics and ROAS reporting', 'The numbers behind each decision'),
 'auto': ('landing-pages/automation.html', 'Automation', 'Google Sheets and Apps Script workflows'),
 'ops': ('landing-pages/ecommerce-operations.html', 'E-commerce operations', 'Product data, inventory and orders'),
 'dm': ('landing-pages/digital-marketing.html', 'Digital marketing', 'Landing pages tied to real customer journeys'),
 'shop': ('landing-pages/shopify-woocommerce-seo.html', 'Shopify and WooCommerce SEO', 'Platform-level fixes for online stores'),
 'mkt': ('landing-pages/marketplace-listing-optimisation.html', 'Marketplace listing optimisation', 'Amazon, Flipkart and Meesho catalogues'),
 'gads': ('landing-pages/google-ads-ecommerce.html', 'Google Ads for e-commerce', 'Search and Shopping from the feed up'),
 'speed': ('landing-pages/ecommerce-site-speed.html', 'E-commerce site speed', 'Core Web Vitals, measured before and after'),
 'studio': ('studio.html', 'Studio: websites and systems', 'Fast, search-ready sites for small businesses'),
}
RULES = [
 (r'shopify|woocommerce', ['shop', 'seo', 'speed']),
 (r'google-ads', ['gads', 'metrics', 'meta']),
 (r'marketplace', ['mkt', 'listing', 'ops']),
 (r'site-speed|core-web|performance', ['speed', 'tech', 'seo']),
 (r'roas', ['gads', 'meta', 'metrics']),
 (r'meta|ads|roas|funnel', ['meta', 'metrics', 'dm']),
 (r'local|schema|llms|internal-link|core-web|performance|mobile|accessib|information-arch|technical|on-page|seo', ['seo', 'tech', 'listing']),
 (r'ecommerce|product|listing|inventory|dispatch|order|catalog', ['listing', 'ops', 'seo']),
 (r'sheet|automat|apps-script|github|workflow|reliab|protecting|data|operations-analyst', ['auto', 'ops', 'metrics']),
 (r'cost|brief|website|landing|booking|admin|lead|demo|freelance|portfolio|ai-', ['studio', 'tech', 'dm']),
]
def pick(slug, self_url):
    keys = []
    for pat, ks in RULES:
        if re.search(pat, slug): keys = ks; break
    keys = keys or ['studio', 'tech', 'auto']
    out = [S[k] for k in keys if S[k][0] != self_url]
    for k in ('studio', 'tech', 'auto'):
        if len(out) < 3 and S[k] not in out and S[k][0] != self_url: out.append(S[k])
    return out[:3]
def block(items, pre):
    li = ''.join('<li><a href="%s%s">%s</a><span>%s</span></li>' % (pre, u, t, d) for u, t, d in items)
    return ('<aside class="mk-related" aria-label="Related services"><p class="mk-rel-h">Related services</p><ul>%s</ul>'
            '<p class="mk-rel-cta"><a class="mk-rel-btn" href="%sfree-audit.html">Get a free website audit</a>'
            '<a href="%squote-estimator.html">Estimate the cost</a><a href="%sstart-a-project.html">Start a project</a></p></aside>') % (li, pre, pre, pre)
n = 0
for f in sorted(glob.glob('blog/*.html') + glob.glob('hire/*.html') + glob.glob('landing-pages/*.html')):
    h = open(f, errors='ignore').read()
    if 'mk-related' in h or '</main>' not in h: continue
    slug = os.path.basename(f)[:-5]
    if slug == 'index': continue
    items = pick(slug, f)
    b = block(items, '../')
    if f.startswith('blog/') and '<a class="article-back"' in h:
        h2 = h.replace('<a class="article-back"', b + '<a class="article-back"', 1)
    else:
        h2 = h.replace('</main>', b + '</main>', 1)
    open(f, 'w').write(h2); n += 1
print('blocks added:', n)
