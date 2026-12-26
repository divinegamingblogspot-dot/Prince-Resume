/* marketerr server: runs only for addresses that are not a file on the website (Cloudflare serves the files itself, for free).
   1. /<name>        a page made in Admin > Page maker, with its own title, description and picture for Google and WhatsApp
   2. /shop/<name>   one product from Admin > Shop
   3. /r/<code>      a "refer and earn" link: remembers who sent the visitor
   4. everything else: the 404 page
   It reads only what is published (site_settings), with the public key that every page uses. */
const SITE = 'https://marketerr.divinegamingblogspot.workers.dev';
const DB = 'https://rybdsoprmsxbbbytdhev.supabase.co/rest/v1/site_settings?select=key,value&key=in.(pages,shop)', KEY = 'sb_publishable_OnMrysIkpeO2duYWi-VJHg_kEGPHaJA';
let memo = null, at = 0;
export const e = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const slugify = (t) => String(t || '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
const s = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n || 3000) : ''), url = (v) => { v = s(v, 600); return /^(https:\/\/|\/(?!\/)|mailto:|tel:|#)[^\s"'<>]*$/.test(v) ? v : ''; }, lines = (v) => s(v, 6000).split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 40);
const short = (t, n) => { t = String(t).replace(/\s+/g, ' ').trim(); return t.length <= n ? t : t.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; };

async function data(env) {
  if (memo && Date.now() - at < 60000) return memo;
  try {
    const r = await fetch(env.TEST_DB || DB, { headers: { apikey: KEY, Accept: 'application/json' }, signal: AbortSignal.timeout(6000) }); if (!r.ok) throw new Error(r.status);
    const o = {}; for (const x of await r.json()) o[x.key] = x.value; memo = o; at = Date.now(); return o;
  } catch (x) { if (memo) return memo; throw x; }
}
export const products = (shop) => { const used = new Set(); return ((shop && Array.isArray(shop.items) && shop.items) || []).filter((p) => p && !p.off && s(p.name)).map((p) => { let k = s(p.slug, 60) || slugify(p.name) || 'item'; while (used.has(k)) k += '-2'; used.add(k); return { ...p, slug: k }; }); };
/* plain HTML of a page for search engines and for visitors without JavaScript; blocks.js draws the full version over it */
const paras = (t) => lines(t).map((l) => '<p>' + e(l.replace(/^[-•]\s*/, '')) + '</p>').join('');
export function plain(p) {
  return (Array.isArray(p.blocks) ? p.blocks : []).filter((b) => b && !b.off).slice(0, 40).map((b, i) => {
    const h = s(b.title, 160), items = /^(cards|prices|numbers|steps|faq)$/.test(b.t) ? lines(b.items).map((l) => { const q = l.split('|').map((x) => x.trim()); return '<li><strong>' + e(q[0]) + '</strong> ' + e((q[1] || '') + (b.t === 'prices' && q[2] ? ': ' + q[2] : '')) + '</li>'; }).join('') : '', im = url(b.img);
    return `<section class="inner-section bk">${h ? `<h${i ? 2 : 1}>${e(h)}</h${i ? 2 : 1}>` : ''}${paras(b.text)}${items ? '<ul>' + items + '</ul>' : ''}${im ? `<img src="${e(im)}" alt="${e(s(b.alt, 200))}" loading="lazy">` : ''}${s(b.btn) && url(b.url) ? `<p><a href="${e(url(b.url))}">${e(s(b.btn, 40))}</a></p>` : ''}</section>`;
  }).join('');
}
const price = (t) => { const m = /(\d[\d,]*(?:\.\d+)?)/.exec(s(t, 40)); return m ? m[1].replace(/,/g, '') : ''; };
export function fill(html, o) {
  const canon = SITE + o.path, set = (re, v) => { html = re.test(html) ? html.replace(re, () => v) : html.replace('</title>', () => '</title>' + v); }, meta = (a, k, v) => set(new RegExp(`<meta ${a}="${k}"[^>]*>`), `<meta ${a}="${k}" content="${e(v)}">`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${e(o.title)}</title>`).replace(/<link rel="canonical"[^>]*>/, '').replace('</title>', () => `</title><link rel="canonical" href="${e(canon)}">`);
  meta('name', 'description', o.desc); meta('property', 'og:title', o.share || o.title); meta('property', 'og:description', o.desc); meta('property', 'og:url', canon); meta('name', 'twitter:title', o.share || o.title); meta('name', 'twitter:description', o.desc);
  if (o.img) { meta('property', 'og:image', o.img); meta('name', 'twitter:image', o.img); meta('property', 'og:image:alt', o.name); meta('name', 'twitter:image:alt', o.name); html = html.replace(/<meta property="og:image:(type|width|height)"[^>]*>/g, ''); }
  if (o.noindex) meta('name', 'robots', 'noindex,follow');
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script type="application/ld+json">${JSON.stringify(o.ld).replace(/</g, '\\u003c')}</script>`);
  html = html.replace(/(<span aria-current="page")[^>]*>[^<]*</, (_, a) => `${a}>${e(o.name)}<`);
  /* the page files sit in the root, so make their addresses absolute for /shop/<name> */
  html = html.replace(/(href|src)="(?!https?:|\/|#|mailto:|tel:|data:)([^"]+)"/g, '$1="/$2"');
  return html.replace(/<div id="mkBlocks"([^>]*)>[\s\S]*?<\/div>(?=<\/main>)/, (_, a) => `<div id="mkBlocks"${a.replace(/data-kind="[^"]*"/, `data-kind="${o.kind}"`)}>${o.body}</div><script type="application/json" id="mk-data">${JSON.stringify(o.data).replace(/</g, '\\u003c')}</script>`);
}
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
const send = (html, status, max) => new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': max ? `public, max-age=0, s-maxage=${max}, must-revalidate` : 'no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Permissions-Policy': 'camera=(), microphone=(self), geolocation=()', 'X-Frame-Options': 'SAMEORIGIN' } });

export default {
  async fetch(req, env) {
    const u = new URL(req.url), shell = async (p) => (await env.ASSETS.fetch(new URL(p, u.origin))).text();
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response('Method not allowed', { status: 405 });
    const path = u.pathname.replace(/\/+$/, '') || '/', ref = /^\/r\/([a-z0-9-]{2,30})$/i.exec(path);
    if (ref) return new Response(null, { status: 302, headers: { Location: '/?ref=' + ref[1].toLowerCase(), 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
    const one = /^\/([a-z0-9][a-z0-9-]{0,59})$/.exec(path), item = /^\/shop\/([a-z0-9][a-z0-9-]{0,59})$/.exec(path);
    if (one || item) try {
      const d = await data(env);
      if (one) {
        const p = ((d.pages && d.pages.list) || []).find((x) => x && x.slug === one[1]);
        if (p) {
          const first = (p.blocks || []).find((b) => b && !b.off && s(b.text)), img = (p.blocks || []).map((b) => b && !b.off && url(b.img)).find((x) => /^https:/.test(x || '')), desc = short(s(p.desc) || s(first && first.text) || 'A page by marketerr, Delhi.', 160), name = s(p.title, 70) || 'Page', shows = (p.blocks || []).some((b) => b && b.t === 'products');
          return send(fill(await shell('/page'), { path, kind: 'page', name, title: name + ' | marketerr', share: name, desc, img, body: plain(p), data: { slug: p.slug, page: p, shop: shows ? d.shop || null : null }, ld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': SITE + path + '#webpage', url: SITE + path, name, description: desc, inLanguage: 'en-IN' }, crumbs([['Home', '/'], [name, path]])] } }), 200, 60);
        }
      } else {
        const all = products(d.shop), p = all.find((x) => x.slug === item[1]);
        if (p) {
          const name = s(p.name, 90), cost = s(p.price, 30), img = /^https:/.test(url(p.img)) ? url(p.img) : '', desc = short(lines(p.text).map((l) => l.replace(/^[-•]\s*/, '').replace(/[.]+$/, '')).join('. ') || name + ' by marketerr', 160), amount = price(cost), ld = { '@type': 'Product', '@id': SITE + path + '#product', name, description: desc, brand: { '@type': 'Brand', name: 'marketerr' } };
          if (img) ld.image = img; if (amount && /₹|rs|inr/i.test(cost)) ld.offers = { '@type': 'Offer', price: amount, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: SITE + path };
          return send(fill(await shell('/shop'), { path, kind: 'product', name, title: short(name, 50) + ' | marketerr', share: name + (cost ? ' · ' + cost : ''), desc, img, body: `<section class="inner-section bk"><h1>${e(name)}</h1><p><strong>${e(cost)}</strong></p>${img ? `<img src="${e(img)}" alt="${e(name)}">` : ''}${paras(p.text)}</section>`, data: { slug: p.slug, shop: { ...d.shop, items: all } }, ld: { '@context': 'https://schema.org', '@graph': [ld, crumbs([['Home', '/'], ['Shop', '/shop'], [name, path]])] } }), 200, 60);
        }
      }
    } catch (x) { console.error(x); }
    const wantsPage = !/\.[a-z0-9]{2,6}$/i.test(path) || /\.html$/i.test(path);
    return wantsPage ? send(await shell('/404'), 404, 0) : new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
  }
};
