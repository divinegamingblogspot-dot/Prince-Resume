/* Pictures of Aiko's outfits for the shop: node wear.mjs (same set-up as people.mjs; saves straight into images/quest) */
import { chromium } from 'playwright'; import fs from 'fs';
const src = fs.readFileSync('../../src/games/shop.js', 'utf8'), ids = [...src.match(/OUTFITS = \{(.*?)\};/s)[1].matchAll(/(\w+): \[/g)].map((m) => m[1]);
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--ignore-gpu-blocklist'] });
for (const id of ids) { const p = await b.newPage(); p.on('pageerror', (e) => console.log('ERR', e.message)); await p.route('**/studio', (r) => r.fulfill({ contentType: 'text/html', body: '<!doctype html><body></body>' })); await p.goto('http://127.0.0.1:8123/studio'); await p.addScriptTag({ path: 'studio.bundle.js' }); await p.waitForFunction(() => window.ready); const d = await p.evaluate((id) => shootWear(id), id); fs.writeFileSync('../../images/quest/wear-' + id + '.webp', Buffer.from(d.split(',')[1], 'base64')); process.stdout.write(id + ' '); await p.close(); }
await b.close(); console.log('done');
