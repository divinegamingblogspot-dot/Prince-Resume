// Client site watch: opens the owner's list of client websites once a day and emails him when one is down or back up.
// The daily call comes from the hourly GitHub job (no secret needed: it can only start a check that is due, and answers nothing private).
// "Run now" needs the signed-in owner. The list and the results live in admin_prefs, which only the owner can read.
import { createClient } from "jsr:@supabase/supabase-js@2";
const TO = "demonicspirit888@gmail.com", FROM = "marketerr site watch <onboarding@resend.dev>", SITE = "https://marketerr.divinegamingblogspot.workers.dev", ORIGINS = [SITE, "http://127.0.0.1:8123"];
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
type Site = { name?: string; url: string; word?: string; off?: boolean };
type Row = { url: string; name: string; ok: boolean; status: number; ms: number; note: string };
const ist = () => new Date(Date.now() + 5.5 * 3600e3);
const pref = async (key: string) => (await db.from("admin_prefs").select("value").eq("key", key).maybeSingle()).data?.value ?? null;
const safe = (u: string) => { try { const x = new URL(u); return x.protocol === "https:" || x.protocol === "http:" ? /\.[a-z]{2,}$/i.test(x.hostname) && !/(^|\.)(localhost|local|internal)$/i.test(x.hostname) : false; } catch { return false; } };

async function look(s: Site): Promise<Row> {
  const out: Row = { url: s.url, name: s.name || new URL(s.url).hostname, ok: false, status: 0, ms: 0, note: "" };
  for (let i = 0; i < 2 && !out.ok; i++) {
    if (i) await new Promise((r) => setTimeout(r, 4000));
    const c = new AbortController(), t = setTimeout(() => c.abort(), 20000), at = Date.now();
    try {
      const r = await fetch(s.url, { redirect: "follow", signal: c.signal, headers: { "User-Agent": "Mozilla/5.0 (compatible; marketerr-site-watch)" } }), h = (await r.text()).slice(0, 600000);
      out.status = r.status; out.ms = Date.now() - at; out.ok = r.ok; out.note = r.ok ? "" : "The server answered " + r.status;
      if (r.ok && s.word && !h.toLowerCase().includes(s.word.toLowerCase())) { out.ok = false; out.note = "The page opens, but \"" + s.word + "\" is missing"; }
      if (out.ok && out.ms > 6000) out.note = "Slow";
    } catch (e) { out.ms = Date.now() - at; out.note = (e as Error).name === "AbortError" ? "No answer within 20 seconds" : "Could not connect"; } finally { clearTimeout(t); }
  }
  return out;
}

/* for the monthly client report: opens the start page and up to 40 of its own links */
async function links(url: string) {
  const get = async (u: string, ms: number) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); try { return await fetch(u, { redirect: "follow", signal: c.signal, headers: { "User-Agent": "Mozilla/5.0 (compatible; marketerr-site-watch)" } }); } finally { clearTimeout(t); } };
  const r = await get(url, 15000), h = (await r.text()).slice(0, 800000), base = r.url || url, host = new URL(base).hostname, set = new Set<string>();
  for (const m of h.matchAll(/<a\b[^>]*\shref\s*=\s*["']([^"'#]+)/gi)) { try { const u = new URL(m[1].replace(/&amp;/g, "&"), base); if (u.hostname === host && safe(u.href) && !/logout|signout|delete|add-to-cart/i.test(u.href)) set.add(u.href); } catch { /* not an address */ } }
  const list = [...set].slice(0, 40), broken: { url: string; status: number }[] = []; let i = 0;
  await Promise.all(Array.from({ length: 5 }, async () => { while (i < list.length) { const u = list[i++]; let st = 0; try { const x = await get(u, 10000); st = x.status; await x.body?.cancel(); } catch { st = 0; } if (st === 404 || st === 410 || st >= 500 || st === 0) broken.push({ url: u, status: st }); } }));
  return { checked: list.length, broken };
}

async function run() {
  const list = (((await pref("watch")) as { sites?: Site[] } | null)?.sites ?? []).filter((s) => s && !s.off && safe(s.url)).slice(0, 40), old = ((await pref("watch_log")) ?? { rows: [], days: {} }) as { rows: Row[]; days: Record<string, Record<string, number>>; speed?: Record<string, Record<string, number>> };
  const rows: Row[] = []; let i = 0; await Promise.all(Array.from({ length: 6 }, async () => { while (i < list.length) rows.push(await look(list[i++])); }));
  const day = ist().toISOString().slice(0, 10), days = { ...old.days, [day]: Object.fromEntries(rows.map((r) => [r.url, r.ok ? 1 : 0])) }; for (const k of Object.keys(days).sort().slice(0, -62)) delete days[k];
  const speed = { ...(old.speed ?? {}), [day]: Object.fromEntries(rows.filter((r) => r.ok).map((r) => [r.url, r.ms])) }; for (const k of Object.keys(speed).sort().slice(0, -62)) delete speed[k];
  const before = new Map(old.rows.map((r) => [r.url, r.ok])), down = rows.filter((r) => !r.ok), back = rows.filter((r) => r.ok && before.get(r.url) === false); let email = "";
  if (down.length || back.length) {
    const key = Deno.env.get("RESEND_API_KEY"), li = (r: Row) => `<li style="margin:6px 0"><b>${esc(r.name)}</b><br><a href="${esc(r.url)}">${esc(r.url)}</a>${r.note ? "<br>" + esc(r.note) : ""}</li>`;
    if (!key) email = "no email key"; else {
      const html = `<div style="font-family:system-ui,Arial,sans-serif;max-width:560px;color:#181510">${down.length ? `<h2>Not working (${down.length})</h2><ul>${down.map(li).join("")}</ul>` : ""}${back.length ? `<h2>Working again (${back.length})</h2><ul>${back.map(li).join("")}</ul>` : ""}<p><a href="${SITE}/admin">Open admin</a></p></div>`;
      const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: FROM, to: [TO], subject: down.length ? `${down.length} client ${down.length === 1 ? "site is" : "sites are"} not working` : "Client site is working again", html }) }); email = r.ok ? "sent" : "email failed " + r.status;
    }
  }
  const { error } = await db.from("admin_prefs").upsert({ key: "watch_log", value: { at: new Date().toISOString(), day, rows, days, speed, email } }); if (error) throw error;
  return { checked: rows.length, down: down.length, email };
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "", cors = { "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : SITE, "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST", Vary: "Origin" };
  const say = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return say({ error: "POST only" }, 405);
  try {
    const { now, links: want } = await req.json().catch(() => ({ now: false })), log = (await pref("watch_log")) as { at?: string; day?: string } | null;
    if (now || want) {
      const { data } = await db.auth.getUser((req.headers.get("authorization") || "").replace(/^Bearer /i, "")), id = data?.user?.id;
      const { data: a } = id ? await db.from("admins").select("role").eq("user_id", id).eq("active", true).maybeSingle() : { data: null };
      if (a?.role !== "owner") return say({ error: "not allowed" }, 401);
      if (want) { const mine = ((await pref("watch")) as { sites?: Site[] } | null)?.sites ?? []; if (!mine.some((x) => x.url === want) || !safe(String(want))) return say({ error: "This website is not on your list." }, 400); return say(await links(String(want))); }
      if (log?.at && Date.now() - Date.parse(log.at) < 30e3) return say({ error: "This ran less than 30 seconds ago." }, 429);
      return say(await run());
    }
    if (ist().getUTCHours() >= 8 && log?.day !== ist().toISOString().slice(0, 10)) await run();
    return say({ ok: true });
  } catch (e) { console.error(e); return say({ error: "failed" }, 500); }
});
