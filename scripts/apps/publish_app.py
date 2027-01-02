#!/usr/bin/env python3
"""Hands a freshly built app to the players: the release page on GitHub, the website, and version.json, which the installed apps read.
    python3 scripts/apps/publish_app.py <slug> <apk> <release tag> <update.json> <title>
It refuses an app that could not be installed over the one people already have: another signing key, or a number that did not go up."""
import glob, hashlib, json, os, re, subprocess, sys, tempfile, time
slug, apk, tag, notes, title = sys.argv[1:6]
name = slug + '.apk'; folder = f'games/{slug}/download'
run = lambda *a, **k: subprocess.run(a, check=True, text=True, capture_output=True, **k).stdout
tool = lambda n: sorted(glob.glob(os.environ['ANDROID_HOME'] + '/build-tools/*/' + n), key=lambda p: [int(x) for x in re.findall(r'\d+', p.split('/')[-2])])[-1]
def about(path):
    m = re.search(r"versionCode='(\d+)' versionName='([^']*)'", run(tool('aapt2'), 'dump', 'badging', path))
    c = re.search(r'certificate SHA-256 digest: ([0-9a-f]{64})', run(tool('apksigner'), 'verify', '--print-certs', path))
    return int(m[1]), m[2], c[1]
def stop(t): print('::error::' + t); sys.exit(1)
code, ver, cert = about(apk); body = open(apk, 'rb').read()
tmp = tempfile.mkdtemp(); run('git', 'fetch', '-q', 'origin', 'main')
seen = subprocess.run(['git', 'show', f'origin/main:{folder}/version.json'], capture_output=True, text=True); old = json.loads(seen.stdout) if seen.returncode == 0 else None
if old:
    print('people have', old['name'], '| new', ver)
    if old['cert'] != cert: stop('This app is signed with another key than the one people have. Android would refuse it as an update, so nothing was published.')
    if old['code'] > code: stop(f"People already have number {old['code']}, this one is {code}. Nothing was published.")
extra = json.load(open(notes, encoding='utf-8'))
info = {'code': code, 'name': ver, 'size': len(body), 'sha256': hashlib.sha256(body).hexdigest(), 'cert': cert, 'date': time.strftime('%Y-%m-%d', time.gmtime()), 'min': int(extra.get('min', 0)), 'notes': [str(n) for n in extra.get('notes', [])][:6]}
# 1. the release page
fresh = tmp + '/new/' + name; os.makedirs(tmp + '/new'); open(fresh, 'wb').write(body)
if subprocess.run(['gh', 'release', 'view', tag], capture_output=True).returncode: run('gh', 'release', 'create', tag, '--title', title, '--notes', f'Install {name}. Android may ask you to allow installs from your browser. After that the app updates itself.')
run('gh', 'release', 'upload', tag, fresh, '--clobber')
# 2. the website: the app and version.json in one commit, so they always belong together
run('git', 'config', 'user.name', 'github-actions[bot]'); run('git', 'config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com')
for i in range(5):
    run('git', 'fetch', '-q', 'origin', 'main'); run('git', 'reset', '-q', '--hard', 'origin/main'); os.makedirs(folder, exist_ok=True)
    now = json.load(open(folder + '/version.json')) if os.path.exists(folder + '/version.json') else {}
    if now.get('code', 0) > code: print('a newer one is already there'); sys.exit()
    open(f'{folder}/{name}', 'wb').write(body); json.dump(info, open(folder + '/version.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    run('git', 'add', folder)
    if subprocess.run(['git', 'diff', '--cached', '--quiet']).returncode == 0: break
    run('git', 'commit', '-qm', f'{title}: app version {ver}')
    if subprocess.run(['git', 'push', '-q', 'origin', 'HEAD:main']).returncode == 0: break
    time.sleep(6)
else: stop('The website copy could not be saved.')
print(json.dumps(info, indent=1))
