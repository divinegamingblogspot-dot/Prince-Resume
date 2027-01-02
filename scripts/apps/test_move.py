#!/usr/bin/env python3
"""The move from an app that could not update itself to the new one, as the player does it on a phone (Gali Monsters, live website):
    python3 scripts/apps/test_move.py <old.apk> <new.apk> [<an earlier self-updating app>]
play a little, save the game to a file, remove the old app, install the new one, load the file. With a third app the last part is a
real update from the live website, and the game has to be there afterwards."""
import os, re, subprocess, sys, time
old, new = sys.argv[1:3]; pkg = 'app.galimonsters'; os.makedirs('shots', exist_ok=True); step = [0]
def adb(*a, t=60):
    try: return subprocess.run(['adb', *a], capture_output=True, timeout=t).stdout
    except subprocess.TimeoutExpired: return b''
sh = lambda c, t=60: adb('shell', c, t=t).decode('utf-8', 'replace')
def shot(n): step[0] += 1; f = f'shots/{step[0]:02d}-{n}.png'; open(f, 'wb').write(adb('exec-out', 'screencap', '-p')); print('   picture', f, flush=True)
def screen():
    for _ in range(3):
        sh('rm -f /sdcard/u.xml; uiautomator dump /sdcard/u.xml', 40); x = sh('cat /sdcard/u.xml')
        w = re.search(r'text="Wait"[^>]*?bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', x)
        if w and 'responding' in x: tap(tuple(map(int, w.groups()))); time.sleep(3); continue
        if '<node' in x:
            L = []
            for m in re.finditer(r'<node [^>]*>', x):
                n = m[0]; t = re.search(r' text="([^"]*)"', n)[1] or re.search(r'content-desc="([^"]*)"', n)[1]; b = re.search(r'bounds="\[(-?\d+),(-?\d+)\]\[(-?\d+),(-?\d+)\]"', n)
                if t and b: L.append((t.replace('&amp;', '&'), tuple(map(int, b.groups()))))
            return L
    return []
def find(pat, wait=150):
    end = time.time() + wait
    while time.time() < end:
        for t, b in screen():
            if re.search(pat, t) and b[3] > b[1]: return t, b
        time.sleep(1)
def tap(b): sh(f'input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}')
def need(ok, what):
    print(('OK   ' if ok else 'FAIL ') + what, flush=True)
    if not ok: shot('fail'); print([q[0] for q in screen()]); print(adb('logcat', '-d', '-s', 'chromium:*').decode('utf-8', 'replace')[-3000:]); sys.exit(1)
    return ok
def play_kavya():
    f = find('^Kavya’s story$', 60); tap(f[1] if f else (187, 912, 360, 982)); time.sleep(4)      # her story saves from the first minute, Kabir's only after the first chapter
    tap(need(find('Begin as Kavya'), 'begin a game')[1]); time.sleep(20)
    for _ in range(20): sh('input tap 270 640'); time.sleep(2)
    time.sleep(100)     # the old app puts its save on disk only about once a minute
launch = lambda: sh(f'monkey -p {pkg} -c android.intent.category.LAUNCHER 1')
sh('settings put global hide_error_dialogs 1; settings put secure immersive_mode_confirmations confirmed; wm size 540x1200; wm density 210'); time.sleep(25)
need(b'Success' in adb('install', old, t=180), 'the old app installs'); launch()
f = need(find('New app: move once', 240), 'the old app says how to move'); shot('move')
tap(need(find('^Later$'), 'it can wait')[1]); time.sleep(2); play_kavya(); shot('playing')
sh('input keyevent 3'); time.sleep(4); sh('am force-stop ' + pkg); launch()
tap(need(find('New app version', 240), 'the button stays on the start screen')[1]); need(find('New app: move once', 200), 'the steps open again')
tap(need(find('Save my game to a file'), 'step 1')[1]); time.sleep(10); shot('after-save'); sh('input keyevent 4'); time.sleep(3)
got = sh('ls -lR "/sdcard/Download/Gali Monsters"'); print(got); need('gali-monsters-save.json' in got, 'the file is in Downloads')
data = sh('cat "/sdcard/Download/Gali Monsters/gali-monsters-save.json"'); need('"gali":1' in data and '"runs":[{' in data, f'it holds the game ({len(data)} letters)')
shot('step-2'); need(find('Download the new app'), 'step 2 is there')
need(b'Success' not in adb('install', '-r', new, t=180), 'Android refuses the new app over the old one, as expected')
need(b'Success' in adb('uninstall', pkg), 'the old app is removed'); need(b'Success' in adb('install', new, t=180), 'the new app installs'); need('gali-monsters-save.json' in sh('ls "/sdcard/Download/Gali Monsters"'), 'the file is still there'); launch()
tap(need(find('Bring your game back', 240), 'the new app offers to bring the game back')[1]); time.sleep(3); shot('saved-runs')
for _ in range(6):
    f = find('Add a run from a file', 4)
    if f and f[1][3] < 1150: break
    sh('input swipe 270 900 270 300 400'); time.sleep(1)
tap(need(f, 'add a run from a file')[1]); time.sleep(5); shot('picker')
f = find(r'^gali-monsters-save', 25)
need(f, 'the phone shows the file'); tap(f[1]); time.sleep(6)
for _ in range(4): sh('input swipe 270 300 270 900 400')
time.sleep(1); shot('run-is-back'); need(find('Kavya', 60), 'her game is in the list'); f = need(find('^Play$', 60), 'and can be played'); tap(f[1]); time.sleep(45); shot('playing-again')
adb('logcat', '-c'); sh('input keyevent 3'); time.sleep(3); sh('am force-stop ' + pkg); launch(); time.sleep(60); shot('closed-and-opened'); L = adb('logcat', '-d').decode('utf-8', 'replace')
print('   closed at once:', 'the copy of the app was newer and was used' if 'newer copy of the app used' in L else 'the page had everything')
if len(sys.argv) > 3:      # an app that is behind, a game in it, and a real update from the live website
    first = sys.argv[3]; code = lambda: int((re.search(r'versionCode=(\d+)', sh('dumpsys package ' + pkg)) or [0, 0])[1])
    adb('uninstall', pkg); need(b'Success' in adb('install', first, t=180), 'an older self-updating app installs'); was = code(); launch()
    need(find('^Update available$', 120), 'it finds the newer one on the live website'); shot('real-update-window'); tap(need(find('^Later$', 30), 'later')[1]); play_kavya(); shot('game-before-update')
    sh('input keyevent 3'); time.sleep(4); sh('am force-stop ' + pkg); launch()
    tap(need(find('Check for update', 240), 'the start screen has the version and the update button')[1]); tap(need(find('^Update now$', 60), 'the window opens')[1])
    f = find('(?i)allow from this source', 30)
    if f: tap(f[1]); time.sleep(2); sh('input keyevent 4')
    end = time.time() + 120
    while time.time() < end and code() == was: time.sleep(2)
    need(code() > was, f'updated from the live website: {was} to {code()}'); launch(); time.sleep(5); shot('after-real-update')
    tap(need(find('^Saved runs$', 240), 'saved runs')[1]); time.sleep(4); shot('runs-after-update'); need(find('Kavya', 60), 'the game is still there')
print('ALL GOOD')
