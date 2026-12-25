// Instant website audit for /free-audit: reads one public page and scores it. Stores nothing about the site or the visitor
// except a scrambled address, kept two days, to limit how often the tool can be used.
import { createClient } from "jsr:@supabase/supabase-js@2";
import { check, clean, privateIp } from "./check.ts";

const ALLOWED = ["https://marketerr.divinegamingblogspot.workers.dev", "http://localhost:8123"];
const PER_IP = 8, PER_DAY = 400, MAX = 1_500_000;
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const UA = "Mozilla/5.0 (compatible; marketerr-audit/1.0; +https://marketerr.divinegamingblogspot.workers.dev/free-audit)";

async function open(u: URL) {   // the name must lead to public addresses only
  const found = (await Promise.all((["A", "AAAA"] as const).map((t) => Deno.resolveDns(u.hostname, t).catch(() => [] as string[])))).flat();
  if (!found.length) throw new Error("nosite"); if (found.some(privateIp)) throw new Error("blocked");
}
async function load(start: URL, ms = 12000) {
  let u = start; const t0 = performance.now(), stop = AbortSignal.timeout(ms);
  for (let hop = 0; hop < 6; hop++) {
    await open(u);
    const r = await fetch(u, { redirect: "manual", signal: stop, headers: { "User-Agent": UA, Accept: "text/html,application/xhtml+xml,text/plain,*/*;q=0.5", "Accept-Language": "en-IN,en;q=0.8" } });
    const to = r.headers.get("location");
    if (r.status >= 300 && r.status < 400 && to) { await r.body?.cancel(); const n = clean(new URL(to, u).href); if (!n) throw new Error("blocked"); u = n; continue; }
    return { r, u, ms: Math.round(performance.now() - t0) };
  }
  throw new Error("loop");
}
async function read(r: Response) {
  const parts: Uint8Array[] = []; let n = 0; const rd = r.body?.getReader(); if (!rd) return { text: "", n: 0 };
  while (n < MAX) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; }
  await rd.cancel().catch(() => {});
  const all = new Uint8Array(n); let at = 0; for (const p of parts) { all.set(p, at); at += p.length; }
  return { text: new TextDecoder().decode(all), n };
}
const has = async (u: URL, path: string, re: RegExp) => { try { const x = await load(new URL(path, u.origin), 6000); if (!x.r.ok) { await x.r.body?.cancel(); return false; } return re.test((await read(x.r)).text.slice(0, 4000)); } catch { return false; } };

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "", ok = ALLOWED.includes(origin);
  const cors = { "Access-Control-Allow-Origin": ok ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "content-type, apikey, authorization", "Access-Control-Allow-Methods": "POST, OPTIONS", Vary: "Origin" };
  const say = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST" || !ok) return say({ error: "This tool only works on the marketerr website." }, 403);
  try {
    const body = await req.json().catch(() => ({})), u = clean(body.url);
    if (!u) return say({ error: "That does not look like a website address. Try something like example.com" }, 400);
    const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
    const who = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + "|audit")))].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("");
    const since = (m: number) => new Date(Date.now() - m * 60e3).toISOString();
    const [mine, all] = await Promise.all([db.from("tool_usage").select("id", { count: "exact", head: true }).eq("tool", "audit").eq("who", who).gte("at", since(30)), db.from("tool_usage").select("id", { count: "exact", head: true }).eq("tool", "audit").gte("at", since(1440))]);
    if ((mine.count ?? 0) >= PER_IP) return say({ error: "You have checked several sites. Please wait half an hour, or ask for the free written review below." }, 429);
    if ((all.count ?? 0) >= PER_DAY) return say({ error: "The tool is resting for today. Ask for the free written review below instead." }, 429);
    await db.from("tool_usage").insert({ tool: "audit", who }); if (Math.random() < .1) await db.from("tool_usage").delete().lt("at", since(2880));

    let x: Awaited<ReturnType<typeof load>>, upgraded = false;
    try { x = await load(u); } catch (e) { const m = (e as Error).message; if (m === "blocked" || m === "nosite" || u.protocol === "http:") throw e; x = await load(new URL(u.href.replace(/^https:/, "http:"))); }
    if (!x.r.ok) { await x.r.body?.cancel(); return say({ error: `That page answered with error ${x.r.status}, so it cannot be checked. ${x.r.status === 403 || x.r.status === 429 ? "The site may be blocking automatic visitors." : "Check the address."}` }, 422); }
    if (!/html/i.test(x.r.headers.get("content-type") || "")) { await x.r.body?.cancel(); return say({ error: "That address is a file, not a web page." }, 422); }
    const page = await read(x.r), https = x.u.protocol === "https:";
    const [robots, sitemap0] = await Promise.all([has(x.u, "/robots.txt", /user-agent|sitemap|disallow/i), has(x.u, "/sitemap.xml", /<(urlset|sitemapindex)\b/i)]);
    const sitemap = sitemap0 || await has(x.u, "/sitemap_index.xml", /<(urlset|sitemapindex)\b/i); upgraded = u.protocol === "http:" && https;
    return say({ url: x.u.href, ms: x.ms, ...check(page.text, { url: x.u.href, status: x.r.status, ms: x.ms, bytes: page.n, https, upgraded, robots, sitemap }) });
  } catch (e) {
    const m = (e as Error).message || "", n = (e as Error).name;
    if (m === "nosite") return say({ error: "No website was found at that address. Check the spelling." }, 422);
    if (m === "blocked") return say({ error: "That address cannot be checked." }, 400);
    if (n === "TimeoutError" || n === "AbortError") return say({ error: "The site took longer than 12 seconds to answer. That is a problem in itself: visitors will not wait that long." }, 422);
    console.error(n, m); return say({ error: "The site could not be opened. It may be down or blocking automatic visitors." }, 422);
  }
});
