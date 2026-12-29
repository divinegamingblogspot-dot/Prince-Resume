#!/usr/bin/env python3
"""Only the strongest sheet pages are listed in Google. Every other /sheets/* page stays open to visitors
and linked from /sheets, but carries noindex,follow and is left out of sitemap.xml.
Change KEEP to choose which pages Google shows. Runs at the end of scripts/build_sheet_pages.py; safe to run again."""
import glob, os, re
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

# 20 pages people search for most in India (plus the /sheets hub itself, which is always listed)
KEEP = {
    'stock-inventory', 'gst-invoice-generator', 'salary-payroll-sheet', 'attendance-sheet', 'expense-tracker',
    'sales-crm-sheet', 'customer-ledger-udhaar', 'quotation-maker', 'profit-loss-sheet', 'cash-flow-planner',
    'order-management', 'purchase-order-sheet', 'loan-emi-tracker', 'marketplace-profit', 'amazon-flipkart-listing',
    'project-tracker-gantt', 'task-manager', 'content-calendar', 'business-dashboard', 'apps-script-development',
}
INDEX = '<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">'
HIDE = '<meta name="robots" content="noindex,follow">'
B = 'https://marketerr.divinegamingblogspot.workers.dev'

hidden = []
for f in sorted(glob.glob('sheets/*.html')):
    slug = os.path.basename(f)[:-5]
    s = open(f, encoding='utf-8').read()
    t = re.sub(r'<meta name="robots" content="[^"]*">', INDEX if slug in KEEP else HIDE, s, count=1)
    if t != s: open(f, 'w', encoding='utf-8').write(t)
    if slug not in KEEP: hidden.append(slug)

sm = open('sitemap.xml', encoding='utf-8').read()
for slug in hidden:
    sm = re.sub(r'[ \t]*<url><loc>' + re.escape(f'{B}/sheets/{slug}') + r'</loc>.*?</url>\n?', '', sm, flags=re.S)
open('sitemap.xml', 'w', encoding='utf-8').write(sm)

missing = KEEP - {os.path.basename(f)[:-5] for f in glob.glob('sheets/*.html')}
assert not missing, f'KEEP names pages that do not exist: {sorted(missing)}'
print(f'sheet pages: {len(KEEP)} listed in Google, {len(hidden)} open to visitors but hidden from search')
