#!/usr/bin/env python3
"""Social preview pictures for /play and every game page (images/share/play*.jpg), made from the game thumbnails and the site's own font."""
import io, os, re, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw, ImageFilter, ImageFont
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
src = open('scripts/build_game_pages.py', encoding='utf-8').read(); ns = {}
exec(src[src.index('GAMES = {'):src.index('e = lambda')], ns); GAMES = ns['GAMES']
def font(size, w=700):
    f = TTFont('fonts/space-grotesk-latin.woff2'); f = instantiateVariableFont(f, {'wght': w}); f.flavor = None; b = io.BytesIO(); f.save(b); b.seek(0); return ImageFont.truetype(b, size)
big, mid, small = font(74), font(32, 500), font(28)
def make(name, thumb, title, text):
    t = Image.open(f'images/games/{thumb}.webp').convert('RGB'); bg = t.resize((1200, 750), Image.LANCZOS).crop((0, 60, 1200, 690)).filter(ImageFilter.GaussianBlur(26)); bg = Image.blend(bg, Image.new('RGB', bg.size, '#0d1020'), .62)
    pic = t.resize((560, 350), Image.LANCZOS); mask = Image.new('L', pic.size, 0); ImageDraw.Draw(mask).rounded_rectangle((0, 0, 559, 349), 28, fill=255); bg.paste(pic, (580, 140), mask)
    d = ImageDraw.Draw(bg); words, lines = title.split(), ['']
    for w in words: lines = lines[:-1] + [(lines[-1] + ' ' + w).strip()] if d.textlength((lines[-1] + ' ' + w).strip(), big) < 480 else lines + [w]
    y = 315 - (len(lines) * 82 + 130) // 2
    d.text((64, y), 'FREE BROWSER GAME', font=small, fill='#ffd166'); y += 48
    for l in lines: d.text((64, y), l, font=big, fill='white'); y += 82
    out = ['']
    for w in text.split(): out = out[:-1] + [(out[-1] + ' ' + w).strip()] if d.textlength((out[-1] + ' ' + w).strip(), mid) < 480 else out + [w]
    y += 12
    for l in out[:3]: d.text((64, y), l, font=mid, fill='#dfe3ff'); y += 42
    d.text((64, 556), 'marketerr Play', font=small, fill='white'); bg.save(f'images/share/{name}.jpg', quality=84, optimize=True, progressive=True)
make('play', 'aikos-quest', 'Free online games', 'Fourteen games in your browser. No download, no sign-up.')
for s, g in GAMES.items(): make('play-' + s, s, g[0], g[2])
