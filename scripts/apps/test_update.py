#!/usr/bin/env python3
"""Plays a whole update on an Android emulator, the way a player sees it:
    python3 scripts/apps/test_update.py <slug> <package> <live.apk or -> <A.apk> <B.apk>
A looks for its updates on a small server here that offers B. Pictures of every step land in shots/."""
import hashlib, http.server, json, os, re, subprocess, sys, threading, time
slug, pkg, live, A, B = sys.argv[1:6]
os.makedirs('shots', exist_ok=True); step = [0]; state = {'bad': True, 'code': 9003, 'hits': []}
body = open(B, 'rb').read()
class H(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        p = self.path.split('?')[0]; state['hits'].append(p)
        if p == '/version.json':
            d = json.dumps({'code': state['code'], 'name': f"1.{state['code']}", 'size': len(body), 'sha256': ('0' * 64 if state['bad'] else hashlib.sha256(body).hexdigest()), 'min': 0, 'notes': ['First test line, long enough to run over to a second row on a phone', 'Second test line']}).encode()
        elif p == f'/{slug}.apk': d = body
        else: self.send_error(404); return
        self.send_response(200); self.send_header('Content-Length', str(len(d))); self.end_headers()
        for i in range(0, len(d), 65536): self.wfile.write(d[i:i + 65536]); time.sleep(.02)
threading.Thread(target=http.server.ThreadingHTTPServer(('0.0.0.0', 8099), H).serve_forever, daemon=True).start()
def adb(*a, t=60): 
    try: return subprocess.run(['adb', *a], capture_output=True, timeout=t).stdout
    except subprocess.TimeoutExpired: return b''
sh = lambda c, t=60: adb('shell', c, t=t).decode('utf-8', 'replace')
def shot(n):
    step[0] += 1; f = f'shots/{step[0]:02d}-{n}.png'; open(f, 'wb').write(adb('exec-out', 'screencap', '-p')); print('   picture', f, flush=True)
def screen():
    for _ in range(3):
        sh('rm -f /sdcard/u.xml; uiautomator dump /sdcard/u.xml', 40); x = sh('cat /sdcard/u.xml')
        w = re.search(r'text="Wait"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', x)
        if w and 'responding' in x: tap(tuple(map(int, w.groups()))); time.sleep(3); continue      # the slow test phone, not our app
        if '<node' in x: return [(m[1].replace('&amp;', '&'), m[2], tuple(map(int, m.group(3, 4, 5, 6))), m[0]) for m in re.finditer(r'<node [^>]*?text="([^"]*)"[^>]*?class="([^"]*)"[^>]*?bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"[^>]*>', x)]
    return []
def find(pat, wait=30):
    end = time.time() + wait
    while time.time() < end:
        for t, c, b, raw in screen():
            if re.search(pat, t): return t, b
        time.sleep(1)
    return None
def tap(b): sh(f'input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}')
def need(ok, what):
    print(('OK   ' if ok else 'FAIL ') + what, flush=True)
    if not ok: shot('fail'); print([q[0] for q in screen() if q[0]]); print(adb('logcat', '-d', '-t', '150').decode('utf-8', 'replace')[-6000:]); sys.exit(1)
code = lambda: int((re.search(r'versionCode=(\d+)', sh('dumpsys package ' + pkg)) or [0, 0])[1])
front = lambda: pkg in ' '.join(re.findall(r'(?:mResumedActivity|topResumedActivity|ResumedActivity)[^\n]*', sh('dumpsys activity activities')))
launch = lambda: sh(f'monkey -p {pkg} -c android.intent.category.LAUNCHER 1')
sdk = int(sh('getprop ro.build.version.sdk').strip() or 0); print('Android API', sdk)
sh('settings put global window_animation_scale 0; settings put global transition_animation_scale 0; settings put global animator_duration_scale 0'); sh('settings put secure immersive_mode_confirmations confirmed'); sh('settings put global hide_error_dialogs 1'); sh('wm size 540x1200; wm density 210'); time.sleep(25)   # a small screen, so the software picture keeps up

if live != '-':
    need(b'Success' in adb('install', live, t=180), f'the app people have now installs'); print('   it is number', code()); launch(); time.sleep(12); shot('old-app')
    need(b'Success' in adb('install', '-r', A, t=180), 'the new app installs over it (same key)')
else: need(b'Success' in adb('install', A, t=180), 'the app installs')
need(code() == 9001, 'number 9001 is on the phone')
sh('am force-stop ' + pkg); launch(); f = find('Update available', 90); need(f, 'the update window opens by itself'); time.sleep(3); shot('update-window')
need(find('First test line', 5), 'it says what is new')
f = find('^Later$', 5); need(f, 'there is a Later button'); tap(f[1]); time.sleep(2)
sh('am force-stop ' + pkg); launch(); time.sleep(14); need(not find('Update available', 3), 'after Later it stays quiet'); shot('after-later')
state['code'] = 9002; sh('am force-stop ' + pkg); launch()      # another version than the one put off: it asks again
f = find('Update available', 90); need(f, 'another version asks again'); f = find('^Update now$', 5); tap(f[1])
f = find('(?i)allow from this source', 25); need(f, 'the phone asks once to allow updates from this app'); shot('allow')
tap(f[1]); time.sleep(2); shot('allowed')
if not front(): sh('input keyevent 4')
time.sleep(1)
if not front() and 'Settings' in sh('dumpsys activity activities | grep -m1 ResumedActivity'): sh('input keyevent 4')
time.sleep(2)
if not front(): print('   the phone closed the app when the permission was given'); launch()
f = find('one piece', 90); need(f, 'a damaged file is thrown away'); shot('damaged'); need(code() == 9001, 'nothing was installed from it')
state['bad'] = False; sh('am force-stop ' + pkg); launch(); f = find('^Update now$', 90); need(f, 'the window offers it again'); tap(f[1]); time.sleep(.5); shot('downloading')
asked = 0; end = time.time() + 120
while time.time() < end and code() != 9002:
    for t, c, b, raw in screen():
        if re.fullmatch('(?i)(update|install|continue|install anyway)', t.strip()): asked += 1; shot('phone-asks'); tap(b); break
    time.sleep(1)
need(code() == 9002, 'the new version is installed'); print('   Android asked the player', asked, 'time(s)')
time.sleep(5); again = front(); print('   the app opened again by itself:', again); shot('after-update')
if not again: launch()
time.sleep(4); shot('new-version'); need(not find('Update available', 8), 'no more update window'); time.sleep(10); shot('playing')
sh('am force-stop ' + pkg); sh('svc wifi disable; svc data disable'); time.sleep(3); launch(); time.sleep(20); shot('no-internet'); need(pkg in sh('ps -A'), 'it also starts without internet')
print('ALL GOOD')
