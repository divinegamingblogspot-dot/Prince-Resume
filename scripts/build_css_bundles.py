#!/usr/bin/env python3
"""Builds minified CSS bundles for the inner pages and points each page at its bundle.
A page is switched only when its stylesheet list matches a bundle exactly, so special pages keep their own files.
Run from the repo root after ANY edit to a source stylesheet:  python3 scripts/build_css_bundles.py
(home.min.css for the homepage is built by scripts/build-home-css.sh.)"""
import glob, hashlib, re, subprocess
BASE = ['style', 'inner']
TAIL = ['pro-enhancements', 'themes', 'design', 'refine', 'tidy', 'clarity', 'finish', 'cinema']
MID = ['themes', 'design', 'refine', 'tidy', 'clarity', 'cinema']
BUNDLES = {
    'bundle-inner.min.css': BASE + TAIL,
    'bundle-post.min.css': BASE + ['blog'] + TAIL,
    'bundle-profile.min.css': BASE + ['portfolio'] + TAIL,
    # pages that used to load a dozen stylesheets one by one (same order as before)
    'bundle-work.min.css': BASE + ['portfolio', 'pro-enhancements', 'advanced-visuals', '3d-object-suite'] + MID,
    'bundle-blogindex.min.css': BASE + ['portfolio', 'blog', 'pro-enhancements'] + MID,
    'bundle-experience.min.css': BASE + ['portfolio', 'pro-enhancements', '3d-object-suite', 'themes', 'design', 'refine', 'tidy', 'career-orbit', 'clarity', 'cinema'],
    'bundle-404.min.css': ['style', 'portfolio', 'pro-enhancements'] + MID,
}
for k in BUNDLES: BUNDLES[k] = BUNDLES[k] + ['calm']
ver = {}
for out, parts in BUNDLES.items():
    src = ''.join(open(p + '.css').read() + '\n' for p in parts)
    r = subprocess.run(['npx', '--yes', 'esbuild@0.25.0', '--loader=css', '--minify'], input=src, capture_output=True, text=True, check=True)
    open(out, 'w').write(r.stdout)
# drop rules that no page or script can use (needs postcss and postcss-selector-parser on NODE_PATH)
subprocess.run(['node', 'scripts/trim_css.mjs'] + list(BUNDLES), check=True)
for out in BUNDLES: ver[out] = hashlib.md5(open(out, 'rb').read()).hexdigest()[:8]
LINK = re.compile(r'<link rel="stylesheet" href="((?:\.\./)*)([^"?]+)\.css[^"]*">')
n = 0
for f in glob.glob('*.html') + glob.glob('*/*.html'):
    h = open(f, errors='ignore').read()
    links = LINK.findall(h)
    names = [x[1] for x in links]
    target = next((o for o, p in BUNDLES.items() if names == p[:-1] or names == [x for x in p[:-1] if x != 'cinema']), None) or next((o for o in BUNDLES if names == [o[:-4]]), None)
    if not target and len(names) == 1 and names[0] in [o[:-4] for o in BUNDLES]:
        target = names[0] + '.css'
    if not target: continue
    prefix = links[0][0]
    first = [True]
    def rep(m):
        if first[0]:
            first[0] = False
            return '<link rel="stylesheet" href="%s%s?v=%s">' % (prefix, target, ver[target])
        return ''
    h2 = LINK.sub(rep, h)
    if h2 != h: open(f, 'w').write(h2); n += 1
print('pages switched/updated:', n)
