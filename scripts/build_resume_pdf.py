#!/usr/bin/env python3
"""Makes files/Prince-Dixit-Resume.pdf from the "Recruiter" text on /resume, so both always say the same.
Needs Playwright and Chrome. Run after editing resume.html:  python3 scripts/build_resume_pdf.py"""
import os, re, html
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from bs4 import BeautifulSoup
s = BeautifulSoup(open('resume.html', encoding='utf-8').read(), 'html.parser'); copy = s.select_one('[data-copy=recruiter]')
for x in copy.select('script,style,button'): x.decompose()
# the short view leaves out the two earliest roles; the PDF has room, so take them from the ATS view
ats = s.select_one('[data-copy=ats]'); proj = next(h for h in copy.find_all('h2') if 'PROJECT' in h.get_text().upper())
for h in [h for h in ats.find_all('h3') if re.match(r'(Paraxion|Unique Threads)', h.get_text().strip())]:
    block, n = [h], h.find_next_sibling()
    while n is not None and n.name not in ('h2', 'h3'): block.append(n); n = n.find_next_sibling()
    for x in block: proj.insert_before(x.extract())
proj['class'] = 'brk'
for a in copy.find_all(True): a.attrs = {k: v for k, v in a.attrs.items() if k in ('href', 'class')}
css = """@page{size:A4;margin:12mm 15mm}*{box-sizing:border-box}body{margin:0;font:10pt/1.44 Inter,Arial,sans-serif;color:#1d1a17}h1{margin:0;font:600 25pt/1 Fraunces,Georgia,serif}.tag{margin:4pt 0 0;font-size:10pt;color:#9A4B24;font-weight:600}header{display:flex;justify-content:space-between;align-items:flex-end;gap:16pt;padding-bottom:7pt;border-bottom:1.6pt solid #9A4B24}.c{text-align:right;font-size:8.8pt;line-height:1.5}.c a,main a{color:inherit;text-decoration:none}
h2{margin:12pt 0 4pt;font:700 8.8pt/1.2 Inter,Arial;letter-spacing:.1em;text-transform:uppercase;color:#9A4B24}h3{margin:7pt 0 0;font:700 10.8pt/1.3 Inter,Arial}p{margin:1.5pt 0}ul{margin:2pt 0 0;padding-left:12pt}li{margin:.8pt 0}.muted{color:#6b645b;font-size:8.8pt}h2,h3{break-after:avoid}li,p{break-inside:avoid}.brk{break-before:page;margin-top:0}.tag{white-space:nowrap}"""
fonts = ''.join(f"@font-face{{font-family:{n};src:url(file://{os.path.abspath('fonts/' + f)});font-weight:100 900}}" for n, f in (('Inter', 'inter-latin-v2.woff2'), ('Fraunces', 'fraunces-latin-opsz-normal.woff2')))
page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Prince Dixit - Resume</title><style>{fonts}{css}</style></head><body><header><div><h1>Prince Dixit</h1><p class="tag">E-commerce Operations · SEO · Automation</p></div><div class="c">Delhi, India<br><a href="tel:+918887831825">+91 88878 31825</a><br><a href="mailto:demonicspirit888@gmail.com">demonicspirit888@gmail.com</a><br><a href="https://marketerr.divinegamingblogspot.workers.dev">marketerr.divinegamingblogspot.workers.dev</a></div></header><main>{copy.decode_contents()}</main></body></html>"""
open('/tmp/resume-print.html', 'w', encoding='utf-8').write(page)
with sync_playwright() as p:
    exe = '/usr/bin/google-chrome'; b = p.chromium.launch(executable_path=exe if os.path.exists(exe) else None, args=['--no-sandbox']); g = b.new_page(); g.goto('file:///tmp/resume-print.html'); g.evaluate('document.fonts.ready')
    g.pdf(path='files/Prince-Dixit-Resume.pdf', format='A4', prefer_css_page_size=True, print_background=True, tagged=True, outline=False); b.close()
print('files/Prince-Dixit-Resume.pdf')
