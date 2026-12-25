"""Films scripts/video/intro.html (30 s, 30 fps, silent) into video/intro.mp4.  python3 scripts/video/intro.py [sheet]"""
import io, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))); P = 'file://' + os.path.abspath('scripts/video/intro.html'); O = '/tmp/intro'; os.makedirs(O, exist_ok=True); CUT = [0, 450, 900]
def page(p):
    b = p.chromium.launch(); g = b.new_page(viewport={'width': 1280, 'height': 720}); g.goto(P); g.evaluate('document.fonts.ready'); g.wait_for_timeout(300); return b, g
def part(k):
    with sync_playwright() as p:
        b, g = page(p); f = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '30', '-i', '-', '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '24', '-preset', 'slow', '-r', '30', f'{O}/{k}.tmp.mp4'], stdin=subprocess.PIPE)
        for n in range(CUT[k], CUT[k + 1]): g.evaluate('t=>seek(t)', n / 30); f.stdin.write(g.screenshot(type='jpeg', quality=92))
        f.stdin.close(); assert f.wait() == 0; os.replace(f'{O}/{k}.tmp.mp4', f'{O}/{k}.mp4'); b.close()
if __name__ == '__main__':
    if 'sheet' in sys.argv:
        from PIL import Image
        with sync_playwright() as p:
            b, g = page(p); T = [.4, 1.2, 3, 5.4, 7.6, 10, 11.8, 13.6, 16.4, 18.4, 20.2, 22.8, 24.4, 26, 29]; W = Image.new('RGB', (5 * 420, 3 * 240), 'white')
            for i, t in enumerate(T): g.evaluate('t=>seek(t)', t); W.paste(Image.open(io.BytesIO(g.screenshot())).convert('RGB').resize((416, 234)), (i % 5 * 420, i // 5 * 240))
            W.save(O + '/sheet.png'); g.evaluate('t=>seek(t)', 3); g.screenshot(path=O + '/poster.png'); b.close()
    else:
        with ProcessPoolExecutor(2) as ex: list(ex.map(part, range(2)))
        open(O + '/l.txt', 'w').write("file '0.mp4'\nfile '1.mp4'\n"); subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-i', O + '/l.txt', '-c', 'copy', '-movflags', '+faststart', 'video/intro.mp4'], check=True)
        from PIL import Image; Image.open(O + '/poster.png').convert('RGB').save('video/intro.webp', quality=82)
