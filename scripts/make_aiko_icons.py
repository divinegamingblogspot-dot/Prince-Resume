#!/usr/bin/env python3
"""Aiko's Quest logo: a five-petal blossom around a four-point spark. Writes the app, favicon and Android icons."""
import math, os
from PIL import Image, ImageDraw, ImageFont
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
S = 2048
def art(scale, label):
    im = Image.new('RGB', (S, S)); d = ImageDraw.Draw(im)
    for y in range(S):
        t = y / S; d.line([(0, y), (S, y)], fill=(int(28 + 62 * t), int(20 + 18 * t), int(70 + 90 * t)))
    cx, cy = S / 2, S / 2 - (S * .07 if label else 0); R = S * .27 * scale
    def petal(a, col, r):
        pts = []
        for i in range(61):
            u = i / 60 * 2 - 1; w = math.sin((1 - abs(u)) * math.pi / 2) ** .7 * r * .42 * (1 if u < 0 else -1)
            v = (1 - abs(u)) * r
            if abs(u) < .12: v -= (.12 - abs(u)) * r * 1.1
            pts.append((cx + math.cos(a) * v - math.sin(a) * w, cy + math.sin(a) * v + math.cos(a) * w))
        d.polygon(pts, fill=col)
    for i in range(5): petal(-math.pi / 2 + i * math.tau / 5, (255, 122, 176), R * 1.25)
    for i in range(5): petal(-math.pi / 2 + i * math.tau / 5, (255, 178, 208), R * .82)
    spark = [(cx + math.cos(i * math.pi / 4 - math.pi / 2) * R * (.62 if i % 2 == 0 else .14), cy + math.sin(i * math.pi / 4 - math.pi / 2) * R * (.62 if i % 2 == 0 else .14)) for i in range(8)]
    d.polygon(spark, fill=(255, 236, 150))
    if label:
        try: f = ImageFont.truetype('DejaVuSans-Bold.ttf', int(S * .15))
        except OSError: f = ImageFont.load_default(int(S * .15))
        d.text((S / 2, S * .845), 'AIKO', font=f, fill=(255, 255, 255), anchor='mm')
    return im
def save(im, size, path):
    os.makedirs(os.path.dirname(path), exist_ok=True); im.resize((size, size), Image.LANCZOS).save(path)
full, maskable = art(1.05, True), art(.78, False)
for n in (180, 192, 512): save(full, n, f'images/aiko/icon-{n}.png')
save(maskable, 512, 'images/aiko/maskable-512.png'); save(art(1.3, False), 64, 'images/aiko/favicon.png')
for n, px in (('mdpi', 48), ('hdpi', 72), ('xhdpi', 96), ('xxhdpi', 144), ('xxxhdpi', 192)): save(full, px, f'android/app/src/main/res/mipmap-{n}/ic_launcher.png')
