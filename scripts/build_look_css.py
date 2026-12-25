#!/usr/bin/env python3
"""src/css/look-plus.css -> look-plus.css: fills in the lists of boxes, rows and buttons, so one rule reaches every page."""
import os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = ':is(.card,.inner-card,.tidy-card,.pb-card,.mx-card,.blog-card,.studio-card,.studio-step,.case-fact,.lib-item,.faq-list details,.mk-start-card,.home-link-grid>a,.hero-feature:not(.hb),.hq-card,.tp-card,.timeline-item,.system-flow-card,.pro-contact-card)'
G = ':is(.home-link-grid,.mk-start-grid,.tidy-grid,.pb-grid,.mx-grid,.inner-grid,.blog-grid,.lib-grid,.landing-grid,.tp-grid)'
s = open(R + '/src/css/look-plus.css', encoding='utf-8').read()
s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
s = s.replace(':is(%B%,', ':is(' + B[4:-1] + ',').replace('%B%', B).replace('%G%', G).replace('%BTN%', ':is(.btn,.nav-cta,.mk-rel-btn)').replace('%X%', 'body:not(#_):not(#__):not(#___)')
assert '%B' not in s and '%X' not in s and '%G%' not in s
s = re.sub(r'\n\s*', '\n', s).strip() + '\n'
open(R + '/look-plus.css', 'w', encoding='utf-8').write('/* built from src/css/look-plus.css by scripts/build_look_css.py */\n' + s); print(len(s), 'bytes', s.count('{') - s.count('}'))
