#!/usr/bin/env python3
"""Builds /hiring and /seo-checklist (with its PDF), and puts the instant audit on /free-audit and the size table on /studio.
Run after editing:  python3 scripts/build_growth_pages.py && python3 scripts/build_hi.py && python3 scripts/bust_cache.py   (the PDF needs Playwright: add --pdf)"""
import os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from page_kit import B, WRAP, build, cards, e, faq_block, faq_ld, section, sitemap, GRID
CSS = '<link rel="stylesheet" href="site-tools.css">'; JS = '<script src="site-tools.js" defer></script>'

# ---------- SEO checklist ----------
CHECK = [
 ('Can Google find and show it?', [
  ('Search site:yourdomain.com on Google', 'If nothing shows, the site is not indexed yet.'), ('No "noindex" on pages you want found', 'It is often left on after a redesign.'),
  ('Sitemap sent to Search Console', 'Usually yourdomain.com/sitemap.xml.'), ('robots.txt does not block the site', '"Disallow: /" hides everything.'), ('One address only', 'www and non-www, http and https should all end at the same place.'),
  ('Old addresses redirect', 'Use 301 redirects when a page moves.'), ('No broken links from the menu', 'Click every one.')]),
 ('Does each page say what it is?', [
  ('A different title on every page', 'About 60 letters: what, for whom, where.'), ('A description that gives a reason to click', '70 to 155 letters.'), ('One main heading', 'In plain words, not only a slogan.'),
  ('The first paragraph answers the search', 'People and Google both read it first.'), ('One page for one topic', 'Two pages on the same thing compete with each other.'), ('Links between related pages', 'With words that say where they go.'), ('Pictures have alt text', 'Describe what is in the picture.')]),
 ('Is it quick and easy on a phone?', [
  ('Open it on mobile data, not Wi-Fi', 'Count the seconds until you can read.'), ('Main content within 2.5 seconds', 'Check in PageSpeed Insights.'), ('Pictures are the right size', 'WebP, and no wider than they are shown.'),
  ('Buttons are easy to tap', 'About 44 pixels high.'), ('Text is readable without zooming', '16 pixels or more.'), ('Nothing jumps while it loads', 'Give pictures a width and height.')]),
 ('Would a stranger trust it and get in touch?', [
  ('https on every page', 'Look for the lock.'), ('Name, area and phone number', 'The same everywhere, also on Google Maps.'), ('Tap to call or WhatsApp on phones', 'Visible without scrolling far.'),
  ('A short form that arrives', 'Send a test and check your spam folder.'), ('Real photos and real reviews', 'Never invented ones.'), ('A price, a range or how pricing works', 'It saves both sides time.'), ('Privacy page', 'Say what you do with details people send.')]),
 ('Local and shop extras', [
  ('Google Business Profile complete', 'Category, hours, photos, services.'), ('Ask happy customers for a review', 'Send the direct link.'), ('A page for each main service', 'With your area in it, written for people.'),
  ('Shop: clear product titles', 'Brand, product, size, colour.'), ('Shop: stock and price in structured data', 'Google can then show them in results.'), ('Shop: COD, delivery and returns stated', 'Before the checkout.')]),
]
N = sum(len(x) for _, x in CHECK)
def pdf():
    from playwright.sync_api import sync_playwright
    fonts = ''.join(f"@font-face{{font-family:{n};src:url(file://{os.path.abspath('fonts/' + f)});font-weight:100 900}}" for n, f in (('Inter', 'inter-latin-v2.woff2'), ('Fraunces', 'fraunces-latin-opsz-normal.woff2')))
    css = """@page{size:A4;margin:14mm 15mm 13mm}*{box-sizing:border-box}body{margin:0;font:11pt/1.4 Inter,Arial,sans-serif;color:#1d1a17}header{border-bottom:2px solid #9A4B24;padding-bottom:9pt;margin-bottom:4pt}
h1{margin:0;font:600 27pt/1.05 Fraunces,Georgia,serif}header p{margin:6pt 0 0;color:#5b5348}h2{margin:15pt 0 5pt;font:600 15.5pt/1.2 Fraunces,Georgia,serif;break-after:avoid}h2 span{color:#9A4B24}
ul{margin:0;padding:0;list-style:none}li{display:grid;grid-template-columns:13pt 1fr;gap:9pt;padding:5pt 0;border-top:.6pt solid #ddd3c2;break-inside:avoid}li i{width:11pt;height:11pt;margin-top:2pt;border:1.1pt solid #1d1a17;border-radius:2.5pt}li b{font-weight:600}li span{color:#5b5348}
section{break-inside:auto}.next{margin-top:16pt;padding:12pt 14pt;border:1pt solid #9A4B24;border-radius:9pt;break-inside:avoid}.next b{font:600 13pt/1.3 Fraunces,Georgia,serif}.next p{margin:4pt 0 0}a{color:#9A4B24}"""
    body = ''.join(f'<section><h2><span>{i}.</span> {e(t)}</h2><ul>' + ''.join(f'<li><i></i><div><b>{e(a)}</b><br><span>{e(b)}</span></div></li>' for a, b in rows) + '</ul></section>' for i, (t, rows) in enumerate(CHECK, 1))
    page = f'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Website and SEO checklist - marketerr</title><style>{fonts}{css}</style></head><body><header><h1>Website and SEO checklist</h1><p>{N} checks you can do yourself, no tools to buy. Work from the top: the first section matters most.</p></header>{body}<div class="next"><b>Want a second pair of eyes?</b><p>Check your site in seconds or ask for a free written review: <a href="{B}/free-audit">{B[8:]}/free-audit</a><br>Prince Dixit, marketerr, Delhi. WhatsApp +91 88878 31825</p></div></body></html>'
    open('/tmp/checklist.html', 'w', encoding='utf-8').write(page)
    with sync_playwright() as p:
        b = p.chromium.launch(); q = b.new_page(viewport={'width': 794, 'height': 1123}); q.goto('file:///tmp/checklist.html'); q.wait_for_timeout(400)
        q.pdf(path='files/seo-checklist-marketerr.pdf', format='A4', prefer_css_page_size=True, print_background=True); b.close()
    os.system('pdftoppm -r 96 -f 1 -l 1 -png files/seo-checklist-marketerr.pdf /tmp/ck && ls /tmp/ck*png'); from PIL import Image; import glob
    Image.open(sorted(glob.glob('/tmp/ck*.png'))[0]).convert('RGB').resize((720, 1018)).save('images/seo-checklist.webp', quality=80)
if '--pdf' in sys.argv: pdf()
faq = [('Is it really free?', 'Yes. Your email is used to answer questions about the checklist. You only get other emails if you tick the box.'), ('Do I need special tools?', 'No. A phone, a browser and free Google tools are enough.'), ('How long does it take?', 'About an hour for a small website.')]
main = ('<section class="landing-hero"><div class="eyebrow">FREE DOWNLOAD</div><h1>The website and SEO checklist</h1><p>' + f'{N} checks you can do yourself in about an hour, in the order that matters.' + '</p></section>'
 '<div class="ck"><img src="images/seo-checklist.webp" width="720" height="1018" alt="First page of the checklist, with boxes to tick" loading="eager" decoding="async"><form id="checklistForm"><div style="position:absolute;left:-9999px" aria-hidden="true"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></div>'
 '<h2 style="margin:0;font-size:24px">Get the PDF</h2><label>Your name<input name="name" autocomplete="name" required></label><label>Your email<input name="email" type="email" autocomplete="email" required></label><label class="tick"><input type="checkbox" name="news" value="yes"> Also send me new guides now and then</label><button class="btn primary" type="submit">Get the checklist ↗</button>'
 '<p class="brief-hint" style="margin:0">Your email is used to answer questions about the checklist. You only get other emails if you tick the box.</p><p class="brief-status" data-status role="status" style="margin:0"></p><div data-files hidden><a class="btn primary" href="files/seo-checklist-marketerr.pdf" download>Download the PDF ↓</a></div></form></div>'
 + section("WHAT IS INSIDE", 'Five short lists', f'<div class="inner-grid" {GRID}>' + ''.join(f'<article class="inner-card"><h3 aria-level="3">{e(t)}</h3><p>{len(r)} checks, starting with: {e(r[0][0][0].lower() + r[0][0][1:] if not r[0][0].startswith("Google") else r[0][0])}.</p></article>' for t, r in CHECK) + '</div>')
 + section('FASTER WAY', 'Or let a tool do the first pass', '<p>The instant audit reads one page of your site and shows the first three things to fix.</p><p><a class="inner-cta" href="/free-audit">Check my website ↗</a></p>') + faq_block(faq))
build('seo-checklist', 'Free Website and SEO Checklist (PDF) | marketerr', f'A free PDF with {N} website and SEO checks you can do yourself in about an hour: Google, titles, speed on phones, trust and local search.', 'seo checklist, website checklist pdf, free seo checklist India, small business seo', 'SEO checklist', main, ld=[faq_ld(faq)], scripts=CSS + JS)

# ---------- hiring ----------
facts = [('Now', 'E-commerce Operations, Multybyte Marketing India (since May 2026)'), ('Before', 'Four roles since 2024, plus an independent web studio'), ('Best at', 'Joining store operations with websites, SEO and automation'), ('Studied', 'BA (Hons.) Economics, Banaras Hindu University'), ('Based in', 'Delhi, India'), ('Open to', 'Roles and projects')]
time = [('May 2026 to present', 'E-commerce Operations, Multybyte Marketing India', 'Product data, inventory, purchasing and dispatch. On-page SEO score raised from about 45% to about 95% on an internal checklist. Sheets automation used in live purchasing.'),
 ('2026 to present', 'Independent studio, marketerr Digital Systems', 'Websites, technical SEO and automation. This website, its admin panel and client portals are my own work, built with AI help.'),
 ('March 2025 to 2026', 'E-commerce Manager, Crafts Banaras', 'Orders, stock, customer needs, website support and digital marketing.'), ('Nov 2024 to Feb 2025', 'Telesales Executive, Paraxion Management & Consultant', 'Client calls, follow-up and conversion.'), ('May to Oct 2024', 'Orders & Inventory Manager, Unique Threads Sarees', 'Orders, stock and dispatch.')]
fit = [('E-commerce operations', 'Product data, stock, purchasing, vendors and dispatch.'), ('Google Sheets and Apps Script', 'Automation with checks, retries and backups.'), ('SEO and Meta Ads', 'On-page and technical SEO, campaigns and the pages they lead to.'), ('Websites and Supabase', 'JavaScript, HTML/CSS, APIs, database rules and admin panels.')]
main = ('<section class="landing-hero"><div class="eyebrow">FOR RECRUITERS · ONE MINUTE</div><h1>Prince Dixit in one minute</h1><p>E-commerce operations, SEO and automation in one person. Everything a first look needs, on one page.</p></section>'
 '<div class="hq"><div class="hq-card"><h2>The short version</h2><div id="hireSummary"><dl>' + ''.join(f'<dt>{a}</dt><dd>{e(b)}</dd>' for a, b in facts) + '</dl></div></div>'
 '<div class="hq-card hq-act"><h2>Next step</h2><a class="btn primary" href="files/Prince-Dixit-Resume.pdf" download>Download resume (PDF) ↓</a><a class="btn ghost" href="https://wa.me/918887831825?text=' + 'Hi%20Prince%2C%20I%20saw%20your%20hiring%20page.%20Can%20we%20talk%20about%20a%20role%3F' + '" target="_blank" rel="noopener">WhatsApp ↗</a><a class="btn ghost" href="tel:+918887831825">Call +91 88878 31825</a><a class="btn ghost" href="mailto:demonicspirit888@gmail.com?subject=Role%20for%20Prince%20Dixit">Email</a><button class="btn ghost" type="button" data-copy-summary>Copy summary</button></div></div>'
 + section('SKILLS', 'What he can take over', f'<div class="inner-grid" {GRID}>{cards(fit)}</div>')
 + section('EXPERIENCE', 'Where he has worked', '<ol class="hq-time">' + ''.join(f'<li><time>{a}</time><div><b>{e(b)}</b><p>{e(c)}</p></div></li>' for a, b, c in time) + '</ol>')
 + section('PROOF', 'See the work', f'<div class="inner-grid" {GRID}>' + ''.join(f'<article class="inner-card"><h3 aria-level="3">{e(a)}</h3><p>{e(b)}</p><a class="inner-cta" href="{u}">Open ↗</a></article>' for a, b, u in [('Purchasing automation', 'How product data, links and images are handled in a live wholesale business.', '/work/case-multybyte'), ('AURELIA storefront', 'A shop prototype with 12 categories, search, filters and a demo checkout.', '/work/case-aurelia'), ('This website', 'Site, admin panel, booking, estimates and client portals.', '/work/case-prince-os')]) + '</div>')
 + section('MORE', 'Looking for a specific role?', '<p><a class="inner-cta" href="/hire/">See pages by role ↗</a> <a class="inner-cta" href="/resume">Full resume ↗</a></p>'))
main = main.replace('This website, its admin panel and client portals are my own work, built with AI help.', 'Built and runs this website, its admin panel and its client portals.')
build('hiring', 'Hire Prince Dixit: One-Minute View for Recruiters', 'E-commerce operations, SEO, Google Sheets automation and web skills in one person. Roles, proof, resume PDF and contact on one page. Delhi.', 'hire Prince Dixit, e-commerce operations Delhi, recruiter view, resume', 'Hiring', main, scripts=CSS + JS)
sitemap(['seo-checklist', 'hiring'], '0.8')

# ---------- pieces on existing pages ----------
def put(f, mark, html, before):
    s = open(f, encoding='utf-8').read(); s = re.sub(rf'<!--{mark}-->.*?<!--/{mark}-->\n?', '', s, flags=re.S); assert s.count(before) >= 1, (f, before)
    s = s.replace(before, f'<!--{mark}-->{html}<!--/{mark}-->\n' + before, 1)
    s = re.sub(r'<link[^>]*href="site-tools\.css[^>]*>', '', s); s = re.sub(r'<script[^>]*src="site-tools\.js[^>]*></script>', '', s)
    open(f, 'w', encoding='utf-8').write(s.replace('</head>', CSS + '</head>', 1).replace('</body>', JS + '</body>', 1))
put('free-audit.html', 'ia', '<section class="ia" aria-labelledby="iaH"><h2 id="iaH">Check your website now</h2><p>Type your address and see a score in seconds. Free, no sign-up.</p><form class="ia-form" id="instantAudit"><label for="iaSite">Website address</label><input id="iaSite" name="site" type="text" inputmode="url" autocomplete="url" autocapitalize="off" spellcheck="false" placeholder="yourwebsite.com" required><button class="btn primary" type="submit">Check my site</button><p data-msg role="status"></p></form><div id="iaOut" hidden></div></section>', '<form class="brief-form" id="auditForm"')
rows = [('Good for', 'One offer, an event or an ad', 'A shop, clinic, gym or service business', 'Many pages, products or your own team'), ('Pages', '1 to 3', '4 to 8', '9 or more'), ('Works on phones, loads fast', 1, 1, 1), ('Basic on-page SEO', 1, 1, 1), ('Enquiry form saved to a list', 'WhatsApp or email button', 1, 1), ('Full on-page SEO set-up', 'Can be added', 1, 1), ('Change text and pictures yourself', 'Can be added', 'Can be added', 'Admin panel included')]
cell = lambda v: '<td class="y">Included</td>' if v == 1 else f'<td{" class=n" if v == "Can be added" else ""}>{e(v)}</td>'
table = ('<section class="studio-section" id="sizes" aria-labelledby="szH"><div class="studio-label">SIZES</div><h2 id="szH">Which size fits you?</h2><p class="studio-lead" style="font-size:17px">Three common sizes side by side. The price is a guide from the same numbers as the cost estimator. You always get a written quote first.</p><div class="sz-wrap" tabindex="0" role="region" aria-label="Comparison of three website sizes"><table class="sz" data-sizes><thead><tr><td></td><th scope="col">Landing page</th><th scope="col">Business website</th><th scope="col">Website with admin</th></tr></thead><tbody>'
 + ''.join(f'<tr><th scope="row">{e(r[0])}</th>' + ''.join(map(cell, r[1:])) + '</tr>' for r in rows) + '<tr class="pr"><th scope="row">Price guide</th><td data-size="0">₹5,000 to ₹25,000</td><td data-size="1">₹12,000 to ₹45,000</td><td data-size="2">₹21,000 to ₹65,000</td></tr></tbody></table></div><p class="sz-note">Domain, paid plugins and paid services are extra and always named in the quote. <a href="/quote-estimator">Work out your own price ↗</a></p></section>')
s = open('studio.html', encoding='utf-8').read(); s = re.sub(r'<!--sz-->.*?<!--/sz-->\n?', '', s, flags=re.S); secs = re.findall(r'<section class="[^"]*"[^>]*>', s[s.index('<main'):s.index('</main>')]); print('studio sections', secs)
put('studio.html', 'sz', table, secs[2])
