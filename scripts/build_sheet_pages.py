#!/usr/bin/env python3
"""/sheets (all sheets and automations with prices) and one page for each, from scripts/content/sheets/*.txt.
The prices written here are only the first ones. What is saved in Admin > Sheet prices replaces them on every page (sheets.js)."""
import glob, json, os, re, sys
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); sys.path.insert(0, 'scripts')
from page_kit import B, build, e, faq_ld, sitemap
def read(n): return [[x.strip() for x in l.split('|')] for l in open(f'scripts/content/sheets/{n}.txt', encoding='utf-8') if l.strip() and l[0] != '#']
S, A, T = read('sheets'), read('autos'), read('trades')
SH = {x[0]: x for x in S}; AU = {x[0]: x for x in A}
GROUPS = ['Stock', 'Buying', 'Sales', 'Accounts', 'Staff', 'Work', 'Marketing', 'Online selling', 'Factory', 'Services', 'Reports']
MODEL = {'Stock': 'menger-sponge', 'Buying': 'orbital-ring', 'Sales': 'rocket-launch', 'Accounts': 'pendulum-wave', 'Staff': 'neural-network-sphere', 'Work': 'gear-train', 'Marketing': 'spiral-galaxy', 'Online selling': 'crystal-geode', 'Factory': 'turbine-core', 'Services': 'solar-system-orrery', 'Reports': 'data-globe'}
EXTRA = [('setup-call', 'Set-up and explanation call', 499, 'We fill in your first data together.'), ('data-entry', 'Moving your old data in (up to 500 rows)', 1499, 'From Excel, paper or an app export.'), ('staff-form', 'Phone form for your staff', 999, 'So nobody has to open the big sheet.'), ('charts', 'Charts and a summary page', 999, 'The main numbers on one screen.'), ('monthly-care', 'Monthly care (each month)', 999, 'Small changes and help when something breaks.')]
inr = lambda n: '₹{:,}'.format(int(n)) if n < 100000 else '₹' + str(n)
def dedupe(rows):
    k = [r[0] for r in rows]; assert len(k) == len(set(k)), [x for x in k if k.count(x) > 1]
dedupe(S + A); dedupe(T)
P = lambda slug, n: f'<span data-price="{slug}">{inr(int(n))}</span>'
W = ' style="max-width:1180px;margin-inline:auto;padding-inline:clamp(18px,4vw,40px)"'
G = lambda w: f' style="grid-template-columns:repeat(auto-fit,minmax(min(100%,{w}px),1fr))!important"'
m3 = lambda i: ''   # no 3D on normal pages: it lives on /3d-elements and /helix
card = lambda h, p, x='': f'<article class="inner-card"><h3 aria-level="3">{h}</h3><p>{p}</p>{x}</article>'
sec = lambda h, b, lead='': f'<section class="inner-section"{W}><h2>{h}</h2>' + (f'<p class="inner-lead">{lead}</p>' if lead else '') + b + '</section>'
def clip(t, n): return t if len(t) <= n else t[:n - 1].rsplit(' ', 1)[0].rstrip(' ,.;:') + '…'
def fit(*c): return next((x for x in c if len(x) <= 65), clip(c[-1], 65))
def desc(t, more):
    t = t.rstrip('.') + '.'
    for m in more:
        if len(t) >= 110: break
        if len(t + ' ' + m) <= 158: t += ' ' + m
    return clip(t, 158)
def head(k, h, p, slug, price, model, wa):
    return (f'<section class="landing-hero"><div><div class="eyebrow">{e(k)}</div><h1>{e(h)}</h1><p>{e(p)}</p>' + (f'<p class="sh-cost">From <strong>{P(slug, price)}</strong> <small>one time, made for you</small></p>' if price else '')
            + f'<div class="landing-actions"><a class="btn primary" data-ask="{e(wa)}" href="https://wa.me/918887831825?text={e(wa).replace(" ", "%20")}" target="_blank" rel="noopener nofollow">Ask on WhatsApp ↗</a> <a class="btn ghost" href="/sheets">All sheets and prices</a></div></div>{m3(model)}</section>')
def faq(q): return f'<section class="inner-section studio-faq"{W}><h2>Questions</h2><div class="faq-list">' + ''.join(f'<details><summary>{e(a)}</summary><p>{e(b)}</p></details>' for a, b in q) + '</div></section>'
def link(slug):
    r = SH.get(slug) or AU[slug]; return f'<a class="inner-card sh-link" href="/sheets/{slug}"><b>{e(r[1])}</b><span>{e(clip(r[4] if slug in SH else r[3], 120))}</span><em>From {P(slug, r[2])}</em></a>'
def shot_h(slug):
    b = open(f'images/sheets/{slug}.webp', 'rb').read(30); return 1 + int.from_bytes(b[28:30], 'little') % 16384 if b[12:16] == b'VP8 ' else 0
JS = '<script src="sheets.js?v=0" defer></script>'
CSS = ('.sh-pick{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:18px}.sh-pick button{text-align:left;padding:18px;border:1px solid var(--theme-line);border-radius:16px;background:var(--theme-surface);color:var(--theme-text);font:inherit;cursor:pointer}.sh-pick b{display:block;font-size:19px}.sh-pick span{color:var(--theme-muted);font-size:14px}.sh-shot{display:block;width:100%;height:auto;border:1px solid var(--theme-line);border-radius:16px;margin-top:18px}'
       '.sh-cost{font-size:18px!important;margin-top:14px!important}.sh-cost strong{font-size:34px;color:var(--theme-accent)}.sh-cost small{opacity:.8}.sh-table{overflow-x:auto;border:1px solid var(--theme-line);border-radius:16px;background:var(--theme-surface);margin-top:20px}.sh-table table{border-collapse:collapse;width:100%;min-width:640px;font-size:15px}.sh-table :is(th,td){border:1px solid var(--theme-line);padding:11px 13px;text-align:left;white-space:nowrap}.sh-table thead th{background:var(--theme-surface-2,#f3ebdf)}.sh-table .n{width:34px;text-align:center;color:var(--theme-muted);background:var(--theme-surface-2,#f3ebdf);font-weight:500}.sh-table caption{caption-side:bottom;padding:10px 13px;text-align:left;color:var(--theme-muted);font-size:14px}'
       '.sh-link{display:flex!important;flex-direction:column;gap:8px;text-decoration:none!important;color:var(--theme-text)!important}.sh-link b{font-size:18px;line-height:1.3}.sh-link span:not([data-price]){color:var(--theme-muted);font-size:15px;line-height:1.5;flex:1}.sh-link em{font-style:normal;font-weight:700;color:var(--theme-accent)}'
       '.sh-find{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0}.sh-find input{flex:1 1 260px;min-width:0;padding:13px 16px;border:1px solid var(--theme-line);border-radius:12px;background:var(--theme-surface);color:var(--theme-text);font:inherit}.sh-find button{padding:10px 14px;border:1px solid var(--theme-line);border-radius:99px;background:var(--theme-surface);color:var(--theme-text);font:600 14px Inter,system-ui,sans-serif;cursor:pointer}.sh-find button[aria-pressed=true]{background:var(--theme-text);color:var(--theme-bg)}'
       '.sh-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:10px}.sh-list li{display:grid;grid-template-columns:auto 1fr auto;gap:4px 12px;align-items:center;padding:14px;border:1px solid var(--theme-line);border-radius:14px;background:var(--theme-surface);content-visibility:auto;contain-intrinsic-size:auto 88px}.sh-list li:has(input:checked){border-color:var(--theme-accent);box-shadow:inset 0 0 0 1px var(--theme-accent)}.sh-list input{width:22px;height:22px;accent-color:var(--theme-accent);margin:0}.sh-list a,.sh-list b{color:var(--theme-text);font-weight:600;font-size:16px;line-height:1.3}.sh-list small,.sh-cost small{letter-spacing:0!important;font-weight:400!important;text-transform:none!important}.sh-list small{grid-column:2/-1;color:var(--theme-muted);font-size:14px;line-height:1.45}.sh-list strong{color:var(--theme-accent);white-space:nowrap}.sh-list [hidden],.sh-list li[hidden]{display:none}'
       '.sh-h{margin:34px 0 12px;font-size:22px}.sh-sum{position:fixed;left:50%;translate:-50% 0;bottom:18px;z-index:60;width:min(640px,calc(100vw - 24px));box-shadow:0 18px 44px rgba(20,12,6,.3);display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;padding:16px 20px;border-radius:18px;background:var(--theme-text);color:var(--theme-bg)}.sh-sum b{font-size:22px}.sh-sum[hidden]{display:none}@media(max-width:700px){.sh-sum{bottom:84px}}')
OWN = ('Is this a ready file or made for me?', 'Made for you. I use your own columns, names and rules, and you test it before you pay the rest.')
COST = ('Can the price change?', 'The price here is the starting price for the normal version. You get a fixed price in writing before any work starts.')
urls = []
for i, r in enumerate(S):
    slug, name, price, g, what, cols, shows, stops, q, a = r; C = [c.split(':', 1) for c in cols.split(';')]; same = [x[0] for x in S if x[3] == g and x[0] != slug]
    k = same.index(next((x for x in same if S.index(SH[x]) > i), same[0])) if same else 0; near = [same[(k + j) % len(same)] for j in range(min(3, len(same)))]
    if len(near) < 3: near += [x for x in ('business-dashboard', 'daily-sales-report', 'task-manager') if x != slug and x not in near][:3 - len(near)]
    use = [f'{e(t[1][0].upper() + t[1][1:])}' for t in T if slug in t[3].split(',')]; use_l = [f'<a href="/sheets/for-{t[0]}">{e(t[1])}</a>' for t in T if slug in t[3].split(',')]
    table = '<div class="sh-table" tabindex="0" role="region" aria-label="Example of the sheet"><table><caption>Example line. Your sheet gets your own columns.</caption><thead><tr><th class="n"></th>' + ''.join(f'<th scope="col">{e(c[0].strip())}</th>' for c in C) + '</tr></thead><tbody><tr><td class="n">1</td>' + ''.join(f'<td>{e(c[1].strip())}</td>' for c in C) + '</tr>' + ''.join(f'<tr aria-hidden="true"><td class="n">{n}</td>' + '<td>&nbsp;</td>' * len(C) + '</tr>' for n in (2, 3)) + '</tbody></table></div>'
    if os.path.exists(f'images/sheets/{slug}.webp'): table = f'<img class="sh-shot" src="/images/sheets/{slug}.webp" alt="Preview of the {e(name)} with example data" loading="lazy" width="1100" height="{shot_h(slug)}">'
    fq = [(q, a), OWN, COST]; low = name.lower() if not name.split()[0].isupper() else name
    main = (head(g.upper(), name + ' in Google Sheets', what, slug, price, MODEL[g], f'Hi, I want the {name}. Please tell me more.') + sec('What it looks like', table)
            + sec('What it shows you', f'<div class="inner-grid"{G(240)}>' + ''.join(card(e(x.strip()), t) for x, t in zip(shows.split(';'), ('You see it as soon as you open the sheet.', 'It updates when you type.', 'No formula work for you.'))) + '</div>', 'The mistake it stops: ' + e(stops[0].lower() + stops[1:]))
            + sec('What you get', f'<div class="inner-grid"{G(240)}>' + card('Your own sheet', 'It is in your Google account. It opens on phone and computer.') + card('Locked formulas', 'Your staff can type, but not break the sums.') + card('A short lesson', 'I show you how to use it, in Hindi or English.') + '</div>' + (f'<p class="landing-note" style="margin-top:18px">Often used by: {", ".join(use_l)}.</p>' if use_l else ''))
            + faq(fq) + sec('Goes well with it', f'<div class="inner-grid"{G(250)}>' + ''.join(link(x) for x in near) + link('daily-report-email' if g not in ('Stock', 'Buying') else 'low-stock-alert') + '</div>'))
    ld = [{"@type": "Service", "@id": f"{B}/sheets/{slug}#service", "name": name, "serviceType": name + ' in Google Sheets', "description": what, "url": f"{B}/sheets/{slug}", "provider": {"@id": B + "/#prince-dixit"}, "areaServed": {"@type": "Country", "name": "India"}}, faq_ld(fq)]
    build('sheets/' + slug, fit(f'{name} in Google Sheets | marketerr', f'{name} (Google Sheets) | marketerr', f'{name} | marketerr'), desc(what, ['Made for your business in Google Sheets, with price.', 'Works on phone and computer.', 'By marketerr, Delhi.']), f'{low}, {low} google sheets, {low} excel', name, main, ld=ld, css=CSS, scripts=JS); urls.append('sheets/' + slug)
for i, r in enumerate(A):
    slug, name, price, what, steps, need, limit, q, a = r; st = [x.strip() for x in steps.split(';')]; near = [A[(i + j) % len(A)][0] for j in (1, 2, 3)]; fq = [(q, a), ('Will it work without me?', 'Yes. It runs in your own Google account. If Google or your sheet changes, I can repair it.'), COST]
    use_l = [f'<a href="/sheets/for-{t[0]}">{e(t[1])}</a>' for t in T if t[4] == slug]
    main = (head('AUTOMATION', name, what, slug, price, 'gear-train', f'Hi, I want this automation: {name}. Please tell me more.') + sec('How it works', f'<div class="inner-grid"{G(240)}>' + ''.join(card(f'Step {n}', e(x) + '.') for n, x in enumerate(st, 1)) + '</div>')
            + sec('Good to know', f'<div class="inner-grid"{G(280)}>' + card('What you need', e(need) + '.') + card('The honest limit', e(limit)) + card('How I test it', 'First on a copy of your sheet. Your real data is touched only when you say it is fine.') + '</div>' + (f'<p class="landing-note" style="margin-top:18px">Often used by: {", ".join(use_l)}.</p>' if use_l else ''))
            + faq(fq) + sec('More automations', f'<div class="inner-grid"{G(250)}>' + ''.join(link(x) for x in near) + '</div>'))
    ld = [{"@type": "Service", "@id": f"{B}/sheets/{slug}#service", "name": name, "serviceType": 'Google Apps Script automation', "description": what, "url": f"{B}/sheets/{slug}", "provider": {"@id": B + "/#prince-dixit"}, "areaServed": {"@type": "Country", "name": "India"}}, faq_ld(fq)]
    build('sheets/' + slug, fit(f'{name} | Apps Script | marketerr', f'{name} | marketerr', name), desc(what, ['Google Apps Script made for your own sheet, with price.', 'By marketerr, Delhi.']), f'{name.lower()}, google apps script, google sheets automation india', name, main, ld=ld, css=CSS, scripts=JS); urls.append('sheets/' + slug)
for r in T:
    slug, who, prob, three, auto, first, q, a = r; three = three.split(','); total = sum(int(SH[x][2]) for x in three); H = f'Google Sheets for {who}'; fq = [(q, a), ('Do I need all of them?', 'No. Start with the one that hurts most. The others can join it later.'), OWN]
    main = (head('FOR YOUR BUSINESS', H, prob, '', 0, 'holo-city', f'Hi, I need sheets for my business ({who}). Please help me choose.') + sec('The three sheets I would start with', f'<div class="inner-grid"{G(260)}>' + ''.join(link(x) for x in three) + '</div>', f'All three together: from <strong data-sum="{",".join(three)}">{inr(total)}</strong>.')
            + sec('Where to begin', f'<div class="inner-grid"{G(280)}>' + card('First step', e(first)) + ''.join(card(e(SH[x][1]), 'It stops this: ' + e(SH[x][7][0].lower() + SH[x][7][1:])) for x in three[:2]) + '</div>')
            + sec('One automation that helps', f'<div class="inner-grid"{G(280)}>' + link(auto) + card('How we start', 'You send me your present sheet or a photo of your notebook. I tell you what fits and what it costs.') + '</div>') + faq(fq)
            + sec('Other businesses', '<p>' + ' · '.join(f'<a href="/sheets/for-{t[0]}">{e(t[1][0].upper() + t[1][1:])}</a>' for t in [T[(T.index(r) + j) % len(T)] for j in range(1, 7)]) + '</p>'))
    ld = [{"@type": "Service", "@id": f"{B}/sheets/for-{slug}#service", "name": H, "serviceType": 'Google Sheets for business', "description": prob, "url": f"{B}/sheets/for-{slug}", "provider": {"@id": B + "/#prince-dixit"}, "areaServed": {"@type": "Country", "name": "India"}}, faq_ld(fq)]
    build('sheets/for-' + slug, fit(H[0] + H[1:] + ' | marketerr', H, f'Sheets for {who}'), desc(prob, ['See which sheets help and what they cost.', 'By marketerr, Delhi.']), f'google sheets for {who}, excel sheet for {who}, {who} management sheet', who[0].upper() + who[1:], main, ld=ld, css=CSS, scripts=JS); urls.append('sheets/for-' + slug)
# ---------- the page with all prices ----------
row = lambda slug, name, price, text, u=True: f'<li data-g="" data-slug="{slug}"><input type="checkbox" id="s-{slug}" aria-label="Choose {e(name)}">' + (f'<a href="/sheets/{slug}">{e(name)}</a>' if u else f'<b>{e(name)}</b>') + f'<strong>{P(slug, price)}</strong><small>{e(text)}</small></li>'
def rows(items, g): return '<ul class="sh-list">' + ''.join(row(*x).replace('data-g=""', f'data-g="{g}"') for x in items) + '</ul>'
main = ('<section class="landing-hero"><div><div class="eyebrow">GOOGLE SHEETS</div><h1>Google Sheets for your business</h1><p>Pick what you need and see the price. Every sheet is made for you, with your own columns. Automation is priced separately.</p><div class="landing-actions"><a class="btn primary" href="#list">See sheets and prices</a> <a class="btn ghost" href="#automation">Automation prices</a> <a class="btn ghost" href="/free-templates">Free sheets</a></div></div>' + m3('data-globe') + '</section>'
    '<section class="inner-section"' + W + '><h2>What do you want to manage?</h2><div class="sh-pick">' + ''.join(f'<button type="button" data-pick="{g}"><b>{t}</b><span>{d}</span></button>' for g, t, d in [('Stock', 'Stock', 'What is left and what to buy'), ('Sales', 'Sales', 'Orders, quotes and customers'), ('Accounts', 'Money', 'Invoices, expenses and payments'), ('Staff', 'Staff', 'Attendance and salary'), ('Online selling', 'Online selling', 'Marketplace profit and returns'), ('Work', 'Daily work', 'Tasks and projects')]) + '</div></section>' + f'<section class="inner-section" id="list"{W}><h2>Sheets and prices</h2><p class="inner-lead">Tick one or more. The total shows at the bottom.</p><div class="sh-find"><input type="search" id="shQ" placeholder="Search, for example stock or salary" aria-label="Search the sheets">' + '<button type="button" data-f="" aria-pressed="true">All</button>' + ''.join(f'<button type="button" data-f="{g}" aria-pressed="false">{g}</button>' for g in GROUPS) + '</div>'
    + ''.join(f'<div data-group="{g}"><h3 class="sh-h">{g}</h3>' + rows([(r[0], r[1], r[2], clip(r[4], 96)) for r in S if r[3] == g], g) + '</div>' for g in GROUPS) + '<div data-group="own" hidden><h3 class="sh-h">More</h3><ul class="sh-list" id="shOwn"></ul></div><p id="shNone" hidden>Nothing found. Ask me on WhatsApp, I can make it.</p></section>'
    f'<section class="inner-section" id="automation"{W}><h2>Automation and Apps Script</h2><p class="inner-lead">This is extra work on top of a sheet: buttons, emails, PDFs and connections to other apps. It has its own price.</p>' + rows([(r[0], r[1], r[2], clip(r[3], 96)) for r in A], 'auto') + '</section>'
    f'<section class="inner-section" id="extras"{W}><h2>Extras</h2>' + rows([(k, n, p, t, False) for k, n, p, t in EXTRA], 'extra') + '<div class="sh-sum" id="shSum" hidden role="status"><span><b id="shTotal">₹0</b> <span id="shCount"></span></span><a class="btn primary" id="shAsk" target="_blank" rel="noopener nofollow" href="https://wa.me/918887831825">Send my list on WhatsApp ↗</a></div><p class="brief-hint" id="shNote" style="margin-top:16px">Prices are starting prices for the normal version. You get a fixed price in writing before work starts.</p></section>'
    + sec('Which sheets fit your business?', '<div class="inner-grid"' + G(230) + '>' + ''.join(f'<a class="inner-card sh-link" href="/sheets/for-{t[0]}"><b>{e(t[1][0].upper() + t[1][1:])}</b></a>' for t in T) + '</div>')
    + faq([OWN, COST, ('How long does it take?', 'A normal sheet usually takes a few days. An automation takes longer, because it is tested on a copy first. You get the date with the price.'), ('Do I need a paid Google account?', 'No. A free Google account is enough for most sheets. Large teams and many emails work better with Google Workspace.'), ('Can I change the sheet myself later?', 'Yes. It is your file. I show you which cells are safe to change.')]))
build('sheets', 'Google Sheets for Business: Prices and Automation | marketerr', 'Stock, sales, accounts, salary, orders and more: Google Sheets made for your business, with prices. Apps Script automation is priced separately.', 'google sheets for business, custom google sheets, google sheets price, apps script developer india, excel sheet maker', 'Google Sheets', main, ld=[{"@type": "ItemList", "name": "Google Sheets for business", "itemListElement": [{"@type": "ListItem", "position": i, "name": r[1], "url": f"{B}/sheets/{r[0]}"} for i, r in enumerate(S + A, 1)]}], css=CSS, scripts=JS)
json.dump({'sheets': [[r[0], r[1], int(r[2]), r[3]] for r in S], 'autos': [[r[0], r[1], int(r[2]), 'Automation'] for r in A], 'extras': [[k, n, p, 'Extras'] for k, n, p, _ in EXTRA]}, open('sheets-data.json', 'w', encoding='utf-8'), ensure_ascii=False)
for f in glob.glob('sheets/*.html'):
    if f[:-5] not in urls: os.remove(f)
# a sheet's own preview is what shows when its link is shared
for f in glob.glob('sheets/*.html'):
    k = f[7:-5]
    if not os.path.exists(f'images/sheets/{k}.webp'): continue
    t = open(f, encoding='utf-8').read().replace(B + '/images/og-image.png', B + f'/images/sheets/{k}.webp')
    t = re.sub(r'<meta property="og:image:(?:width|height|type)" content="[^"]*">\s*', '', t)
    open(f, 'w', encoding='utf-8').write(t)
sitemap(['sheets'], '0.9', 'weekly'); sitemap(urls, '0.7'); print(len(urls) + 1, 'sheet pages')

# ---------- links from the older pages about the same work (run this file again after those pages are rebuilt) ----------
LINKS = [('hire/google-sheets-automation-india.html', '<p class="landing-note">', '<p class="landing-note"><a href="/sheets#automation">See each automation with its price</a>. '),
         ('hire/inventory-management-sheet-india.html', '<p class="landing-note">', '<p class="landing-note"><a href="/sheets/stock-inventory">Stock sheet with example and price</a>. '),
         ('free-templates.html', '<a href="/hire/inventory-management-sheet-india">inventory management sheets</a>', '<a href="/hire/inventory-management-sheet-india">inventory management sheets</a> or <a href="/sheets">57 sheets with prices</a>'),
         ('landing-pages/automation.html', '<li><a href="/studio">Websites</a>', '<li><a href="/sheets">Sheets and prices</a><span>57 sheets, 20 automations</span></li><li><a href="/studio">Websites</a>')]
for f, a, b in LINKS:
    s = open(f, encoding='utf-8').read()
    if b in s: continue
    assert a in s, f; i = s.rindex(a); open(f, 'w', encoding='utf-8').write(s[:i] + b + s[i + len(a):])

# only the strongest sheet pages go to Google; the rest stay open but hidden from search
import subprocess; subprocess.run([sys.executable, "scripts/sheet_index_rule.py"], check=True)
