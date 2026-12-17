#!/usr/bin/env python3
"""Adds richer content, FAQ schema and extended Person/ContactPage schema to about.html and contact.html. Idempotent (marker comments).
Facts come only from resume.html / experience.html. Run from repo root: python3 scripts/enrich_about_contact.py"""
import json, re
B = 'https://marketerr.divinegamingblogspot.workers.dev'
def faq_ld(items): return {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in items]}
def faq_html(items):
    return '<div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))!important">' + ''.join('<article class="inner-card"><h3 aria-level="2">%s</h3><p>%s</p></article>' % (q, a) for q, a in items) + '</div>'
def put(t, marker, html, before):
    t = re.sub(r'<!--%s-->.*?<!--/%s-->' % (marker, marker), '', t, flags=re.S)
    return t.replace(before, '<!--%s-->%s<!--/%s-->' % (marker, html, marker) + before, 1)
def ld_swap(t, test, fn):
    def r(m):
        j = json.loads(m.group(1))
        return '<script type="application/ld+json">' + json.dumps(fn(j) if test(j) else j, ensure_ascii=False, separators=(',', ':')) + '</script>'
    return re.sub(r'<script type="application/ld\+json">(.*?)</script>', r, t, flags=re.S)
def add_ld(t, obj, key):
    if key in t: return t
    return t.replace('</head>', '<script type="application/ld+json" data-k="%s">%s</script></head>' % (key, json.dumps(obj, ensure_ascii=False, separators=(',', ':'))), 1)

# ---------------- ABOUT ----------------
AF = [
 ('Who is behind marketerr?', 'marketerr is the professional brand of Prince Dixit, a Delhi-based e-commerce operations, SEO and automation specialist who also runs an independent web and automation studio.'),
 ('What experience does marketerr have?', 'Four roles since 2024 across e-commerce operations, inventory, fulfilment and sales: Multybyte Marketing India (current), Crafts Banaras, Paraxion Management and Consultant, and Unique Threads Sarees.'),
 ('What is the education background?', 'BA (Hons.) Economics at Banaras Hindu University, Class 12 in Commerce, a CUET Reasoning percentile of 99.43, and training in SEO, website building and social media marketing.'),
 ('Does marketerr take on freelance projects?', 'Yes. Websites, technical and e-commerce SEO, Meta Ads and Google Ads planning, listing optimisation and Google Sheets automation are available through the studio. Start with the free audit or a short project brief.'),
 ('Are results guaranteed?', 'No. Rankings, traffic and sales depend on many factors. The work is a documented method with measurable steps, and chart numbers on this site are labelled as example data.'),
 ('Where is marketerr based?', 'Delhi, India. Work with clients elsewhere is done remotely, and the booking calendar uses Indian Standard Time.')]
ABOUT = ('<section class="inner-section"><div class="inner-label">03 / CAREER AT A GLANCE</div><h2>Four roles, one thread: making operations structured</h2>'
 '<p class="inner-lead">Each role added a different layer, from orders and stock to sales conversations, store management and today’s combined operations, SEO and automation work. Full detail is on the <a href="experience.html">Experience</a> page and the <a href="resume.html">resume</a>.</p>'
 '<div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))!important">'
 '<article class="inner-card"><small>MAY 2026 — PRESENT</small><h3 aria-level="2">Multybyte Marketing India</h3><p>E-commerce operations: product and SKU data, inventory, purchasing, vendor workflows, dispatch, on-page SEO, Meta Ads and Sheets automation. The internal on-page SEO assessment moved from about 45% to about 95% since joining.</p></article>'
 '<article class="inner-card"><small>2026 — PRESENT</small><h3 aria-level="2">marketerr Digital Systems</h3><p>An independent studio for websites, technical SEO, automation and e-commerce systems, with its own booking, estimator, client portal and admin built on Supabase.</p></article>'
 '<article class="inner-card"><small>MAR 2025 — 2026</small><h3 aria-level="2">Crafts Banaras</h3><p>E-commerce manager: order fulfilment, inventory and availability, website support and digital marketing.</p></article>'
 '<article class="inner-card"><small>NOV 2024 — FEB 2025</small><h3 aria-level="2">Paraxion Management &amp; Consultant</h3><p>Telesales: client communication, lead follow-up and prospect conversion.</p></article>'
 '<article class="inner-card"><small>MAY — OCT 2024</small><h3 aria-level="2">Unique Threads Sarees</h3><p>Orders and inventory: customer orders, stock movement and timely dispatch.</p></article></div></section>'
 '<section class="inner-section"><div class="inner-label">04 / WHAT I CAN HELP WITH</div><h2>Service areas</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))!important">'
 '<article class="inner-card"><h3 aria-level="2"><a href="landing-pages/ecommerce-seo.html">E-commerce SEO</a></h3><p>Product and category structure, schema and speed, including <a href="landing-pages/shopify-woocommerce-seo.html">Shopify and WooCommerce</a>.</p></article>'
 '<article class="inner-card"><h3 aria-level="2"><a href="landing-pages/meta-ads-ecommerce.html">Paid ads</a></h3><p><a href="landing-pages/meta-ads-ecommerce.html">Meta Ads</a> and <a href="landing-pages/google-ads-ecommerce.html">Google Ads</a> planned against break-even ROAS.</p></article>'
 '<article class="inner-card"><h3 aria-level="2"><a href="landing-pages/product-listing-optimisation.html">Listings and catalogues</a></h3><p>Clean product data and <a href="landing-pages/marketplace-listing-optimisation.html">marketplace listings</a> from one master sheet.</p></article>'
 '<article class="inner-card"><h3 aria-level="2"><a href="landing-pages/automation.html">Automation</a></h3><p>Google Sheets and Apps Script workflows for repeated operations.</p></article>'
 '<article class="inner-card"><h3 aria-level="2"><a href="landing-pages/ecommerce-site-speed.html">Site speed</a></h3><p>Core Web Vitals work measured before and after.</p></article>'
 '<article class="inner-card"><h3 aria-level="2"><a href="studio.html">Websites</a></h3><p>Fast, search-ready sites. See a concept first with the <a href="demo-builder.html">free demo builder</a>.</p></article></div></section>'
 '<section class="inner-section"><div class="inner-label">05 / WORKING WITH ME</div><h2>How a project runs</h2><p class="inner-lead">Six steps: say hello, understand, scope with a written quote, build in stages, verify and hand over, then support after launch. Details on <a href="how-i-work.html">How I work</a>. To begin, <a href="free-audit.html">request the free audit</a>, <a href="quote-estimator.html">try the cost estimator</a> or <a href="start-a-project.html">send a brief</a>. No rankings or sales are promised.</p></section>'
 '<section class="inner-section"><div class="inner-label">06 / QUESTIONS</div><h2>About marketerr: common questions</h2>' + faq_html(AF) + '</section>')
t = open('about.html').read()
t = put(t, 'mk-about', ABOUT, '<section class="portfolio-entity-note"><strong>Who is marketerr?</strong>')
def person(j):
    p = j['about']; p.update({"givenName": "Prince", "familyName": "Dixit", "alternateName": "Prince Dixit",
        "worksFor": {"@type": "Organization", "name": "Multybyte Marketing India"}, "alumniOf": {"@type": "CollegeOrUniversity", "name": "Banaras Hindu University"},
        "knowsAbout": ["E-commerce operations", "E-commerce SEO", "Technical SEO", "Meta Ads", "Google Ads planning", "Product data management", "Google Sheets automation", "Apps Script", "Website development"],
        "address": {"@type": "PostalAddress", "addressLocality": "Delhi", "addressCountry": "IN"}}); return j
t = ld_swap(t, lambda j: j.get('@type') == 'WebPage' and isinstance(j.get('about'), dict) and j['about'].get('@type') == 'Person', person)
t = add_ld(t, faq_ld(AF), 'about-faq')
t = re.sub(r'(name="description" content=")[^"]*', r'\g<1>About marketerr (Prince Dixit): Delhi-based e-commerce operations, SEO and automation specialist. Career, BHU Economics background, service areas, how projects run and common questions.', t, 1)
open('about.html', 'w').write(t)

# ---------------- CONTACT ----------------
CF = [
 ('How do I contact marketerr?', 'Email demonicspirit888@gmail.com, message on WhatsApp, call +91 88878 31825, or use the project brief form. A free call can be booked on the booking page in Indian Standard Time.'),
 ('What should I include in my first message?', 'What you need, what exists today (site address, store platform, current ads), your rough timing and budget range. That is enough to give a useful first answer.'),
 ('Can I get a quote?', 'Yes. The cost estimator gives an indicative range in a minute, and a written quote follows after a short brief. There is no obligation.'),
 ('Is there a free option?', 'Yes. A short written website and SEO audit and a free demo of your brand’s site are both available before any commitment.'),
 ('I am a recruiter. Where should I look?', 'The recruiter profile and resume summarise experience, skills and education for e-commerce operations, automation and SEO roles in Delhi NCR.'),
 ('Where is marketerr located?', 'Delhi, India. Projects with clients elsewhere are handled remotely.')]
CONTACT = ('<section class="inner-section"><div class="inner-label">AFTER YOU REACH OUT</div><h2>What happens next</h2><div class="inner-grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))!important">'
 '<article class="inner-card"><small>01</small><h3 aria-level="2">You hear back directly</h3><p>Messages are read and answered by the owner, not an automated system. Clear details help the first reply be useful.</p></article>'
 '<article class="inner-card"><small>02</small><h3 aria-level="2">A short scope</h3><p>For projects, you get a short written scope and quote, with timing stated before work begins.</p></article>'
 '<article class="inner-card"><small>03</small><h3 aria-level="2">No obligation</h3><p>The audit, estimate and demo are there to help you decide. Nothing starts without your yes.</p></article></div></section>'
 '<section class="inner-section"><div class="inner-label">WHAT TO INCLUDE</div><h2>A good first message</h2><p class="inner-lead">Your business and site or store address · what you want to achieve · what exists today (platform, ads, catalogue size) · rough timing and budget range. See also <a href="landing-pages/ecommerce-seo.html">e-commerce SEO</a>, <a href="landing-pages/google-ads-ecommerce.html">Google Ads</a>, <a href="landing-pages/meta-ads-ecommerce.html">Meta Ads</a>, <a href="landing-pages/marketplace-listing-optimisation.html">marketplace listings</a> and <a href="landing-pages/ecommerce-site-speed.html">site speed</a>.</p></section>'
 '<section class="inner-section"><div class="inner-label">QUESTIONS</div><h2>Contact: common questions</h2>' + faq_html(CF) + '</section>')
t = open('contact.html').read()
t = put(t, 'mk-contact', CONTACT, '</main>')
def cp(j):
    j['@type'] = ['WebPage', 'ContactPage']
    j['mainEntity'] = {"@type": "Person", "@id": B + "/#prince-dixit", "name": "Prince Dixit", "email": "mailto:demonicspirit888@gmail.com", "telephone": "+91-88878-31825",
        "contactPoint": [{"@type": "ContactPoint", "contactType": "customer support", "email": "demonicspirit888@gmail.com", "telephone": "+91-88878-31825", "areaServed": "IN", "availableLanguage": ["English"]}]}
    return j
t = ld_swap(t, lambda j: j.get('@type') == 'WebPage', cp)
t = add_ld(t, faq_ld(CF), 'contact-faq')
t = re.sub(r'(name="description" content=")[^"]*', r'\g<1>Contact marketerr (Prince Dixit) in Delhi by email, WhatsApp or phone for e-commerce SEO, ads, listings, automation or website work. What to include, what happens next, free audit and quote options.', t, 1)
open('contact.html', 'w').write(t)
print('done')
