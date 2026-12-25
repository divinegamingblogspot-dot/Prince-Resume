// The checks behind the instant website audit. Plain functions, no network: easy to test.
export type Info = { url: string; status: number; ms: number; bytes: number; https: boolean; upgraded: boolean; robots: boolean; sitemap: boolean };
export type Row = { id: string; group: "Google" | "Phone and speed" | "Trust" | "Enquiries"; ok: boolean | "part"; weight: number; title: string; found: string; fix: string };

const text = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const attr = (tag: string, name: string) => { const m = tag.match(new RegExp("(?:^|\\s)" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i")); return m ? (m[1] ?? m[2] ?? m[3] ?? "").trim() : null; };
const tags = (html: string, name: string) => html.match(new RegExp("<" + name + "\\b[^>]*>", "gi")) ?? [];
const short = (s: string, n = 90) => s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s;

export function check(raw: string, i: Info) {
  const html = raw.replace(/<!--[\s\S]*?-->/g, ""), bare = html.replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ");
  const metas = tags(html, "meta"), meta = (k: string) => { const t = metas.find((m) => (attr(m, "name") || attr(m, "property") || "").toLowerCase() === k); return t ? text(attr(t, "content") || "") : ""; };
  const title = text((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || ""), desc = meta("description");
  const h1 = [...bare.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => text(m[1])).filter(Boolean);
  const links = tags(html, "link"), rel = (r: string) => links.find((l) => (attr(l, "rel") || "").toLowerCase().split(/\s+/).includes(r));
  const imgs = tags(bare, "img"), noAlt = imgs.filter((t) => attr(t, "alt") === null).length;
  const words = text(bare).split(" ").filter((w) => w.length > 1).length, kb = Math.round(i.bytes / 1024);
  const scripts = tags(html, "script").filter((t) => attr(t, "src")).length;
  const a = tags(bare, "a").map((t) => attr(t, "href") || "");
  const phone = a.some((h) => /^tel:/i.test(h)), wa = a.some((h) => /wa\.me|api\.whatsapp|whatsapp:/i.test(h)), mail = a.some((h) => /^mailto:/i.test(h)), form = /<form\b/i.test(bare);
  const noindex = /noindex/i.test(meta("robots") + " " + meta("googlebot")), lang = attr((html.match(/<html\b[^>]*>/i) || [""])[0], "lang");
  const R: Row[] = [], add = (id: string, group: Row["group"], ok: Row["ok"], weight: number, title: string, found: string, fix: string) => R.push({ id, group, ok, weight, title, found, fix: ok === true ? "" : fix });

  add("index", "Google", !noindex, 12, "Google is allowed to show this page", noindex ? "The page says noindex" : "Yes", "Remove the noindex tag, or this page will never appear in Google.");
  add("title", "Google", !title ? false : title.length < 15 || title.length > 65 ? "part" : true, 10, "Page title", title ? `"${short(title)}" (${title.length} letters)` : "Missing", !title ? "Add a title that says what you offer and where." : title.length > 65 ? "Shorten it to about 60 letters so Google does not cut it." : "Make it longer: what you offer, for whom, and where.");
  add("desc", "Google", !desc ? false : desc.length < 60 || desc.length > 170 ? "part" : true, 8, "Description under the title in Google", desc ? `${desc.length} letters` : "Missing", "Write one or two sentences, 70 to 155 letters, with a reason to click.");
  add("h1", "Google", h1.length === 1 ? true : h1.length ? "part" : false, 7, "One main heading", h1.length ? `${h1.length} found: "${short(h1[0], 60)}"` : "None found", h1.length ? "Keep one main heading and turn the others into smaller ones." : "Add one H1 heading that says what the page is about.");
  add("words", "Google", words >= 250 ? true : words >= 100 ? "part" : false, 6, "Enough text to understand the page", `About ${words} words`, "Add plain text on what you offer, where, prices or process. If the page is built by JavaScript, Google may also see very little.");
  add("sitemap", "Google", i.sitemap && i.robots ? true : i.sitemap || i.robots ? "part" : false, 5, "Sitemap and robots.txt", [i.sitemap ? "sitemap.xml found" : "no sitemap.xml", i.robots ? "robots.txt found" : "no robots.txt"].join(", "), "Add the missing file and send the sitemap to Google Search Console.");
  add("canonical", "Google", !!rel("canonical"), 4, "Canonical address", rel("canonical") ? "Set" : "Missing", "Add a canonical tag so copies of the page do not compete with each other.");
  add("schema", "Google", /application\/ld\+json/i.test(html), 5, "Structured data", /application\/ld\+json/i.test(html) ? "Found" : "None", "Add schema for your business, products or questions so Google understands them.");
  add("viewport", "Phone and speed", !!meta("viewport"), 9, "Made for phones", meta("viewport") ? "Yes" : "No mobile setting", "Add the viewport tag. Without it, phones show a tiny desktop page.");
  add("fast", "Phone and speed", i.ms < 800 ? true : i.ms < 2000 ? "part" : false, 7, "The server answers quickly", `${(i.ms / 1000).toFixed(1)} seconds`, "Use caching or better hosting. Under 0.8 seconds is good.");
  add("weight", "Phone and speed", kb <= 200 ? true : kb <= 600 ? "part" : false, 4, "Size of the page code", `${kb} KB`, "Remove unused code and plugins.");
  add("scripts", "Phone and speed", scripts <= 15 ? true : scripts <= 30 ? "part" : false, 4, "Number of script files", String(scripts), "Every script slows phones down. Remove the ones you do not use.");
  add("alt", "Phone and speed", !imgs.length || noAlt === 0 ? true : noAlt / imgs.length < .3 ? "part" : false, 4, "Pictures have descriptions", imgs.length ? `${imgs.length - noAlt} of ${imgs.length}` : "No pictures in the page code", "Add alt text. It helps blind visitors and Google Images.");
  add("https", "Trust", i.https, 9, "Secure connection (https)", i.https ? "Yes" : "No", "Install an SSL certificate. Browsers mark this site as not secure.");
  add("share", "Trust", meta("og:image") && meta("og:title") ? true : meta("og:image") || meta("og:title") ? "part" : false, 4, "Good preview when shared on WhatsApp", meta("og:image") ? "Picture set" : "No picture", "Add og:title and og:image so shared links show a picture.");
  add("icon", "Trust", !!(rel("icon") || rel("apple-touch-icon")), 2, "Browser tab icon", rel("icon") || rel("apple-touch-icon") ? "Yes" : "Not linked", "Add a favicon so your tab is easy to spot.");
  add("lang", "Trust", !!lang, 2, "Page language is set", lang || "Missing", 'Add lang="en" (or your language) to the html tag.');
  add("contact", "Enquiries", (phone || wa) && (form || mail) ? true : phone || wa || form || mail ? "part" : false, 8, "Easy to contact you", [phone && "phone", wa && "WhatsApp", mail && "email", form && "form"].filter(Boolean).join(", ") || "No tap-to-contact link found", "Add a tap-to-call or WhatsApp button and a short form on this page.");
  const total = R.reduce((s, r) => s + r.weight, 0), got = R.reduce((s, r) => s + (r.ok === true ? r.weight : r.ok === "part" ? r.weight / 2 : 0), 0);
  let score = Math.round(got / total * 100); if (noindex) score = Math.min(score, 49); if (!i.https) score = Math.min(score, 69);
  return { score, title: short(title, 120), rows: R };
}

// Only ordinary public web addresses. Private, local and reserved networks are refused.
export function privateIp(ip: string): boolean {
  ip = ip.toLowerCase().replace(/^\[|\]$/g, "");
  const v4 = ip.match(/^(?:::ffff:)?(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (v4) { const [a, b, c] = v4.slice(1).map(Number); return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b < 128) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b < 32) || (a === 192 && b === 168) || (a === 192 && b === 0 && (c === 0 || c === 2)) || (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) || (a === 203 && b === 0 && c === 113); }
  if (!ip.includes(":")) return true;
  return !/^[23]/.test(ip) || /^2001:(0:|0000:|db8)|^2002:/.test(ip);   // global unicast only, without tunnels
}
export function clean(input: unknown): URL | null {
  let s = String(input ?? "").trim().slice(0, 300); if (!s) return null; if (!/^https?:\/\//i.test(s)) { if (/^[a-z][a-z0-9+.-]*:(?!\d)/i.test(s)) return null; s = "https://" + s; }
  try { const u = new URL(s); if (!/^https?:$/.test(u.protocol) || u.username || u.password || u.port || !/^(?=.{4,253}$)([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/i.test(u.hostname) || /\.(local|internal|localhost|test|example|invalid|home|lan|arpa|onion)$/i.test(u.hostname)) return null; u.hash = ""; return u; } catch { return null; }
}
