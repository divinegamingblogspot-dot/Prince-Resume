import { chromium } from 'playwright'; import fs from 'fs';
const only = process.argv[2] ? process.argv[2].split(',') : null, dir = process.argv[3] || (process.env.OUT || 'quest-art-out'); fs.mkdirSync(dir, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('pageerror', (e) => console.log('ERR', e.message)); await p.route('**/studio', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><body></body>' })); await p.goto('http://127.0.0.1:8123/studio'); await p.addScriptTag({ path: 'studio.bundle.js' });
const save = (n, d) => fs.writeFileSync(dir + '/' + n + '.webp', Buffer.from(d.split(',')[1], 'base64'));
const { people, weapons } = await p.evaluate(() => ({ people, weapons }));
for (const id of only ? people.filter((x) => only.includes(x)) : people) { const r = await p.evaluate((id) => shootPerson(id), id); if (!r) { console.log('no body', id); continue; } save('full-' + id, r.full); save('face-' + id, r.face); process.stdout.write(id + ' '); }
if (!only || only.includes('weapons')) for (const id of weapons) save('arm-' + id, await p.evaluate((id) => shootWeapon(id), id));
await b.close(); console.log('done');
