// Scheduled jobs for the admin panel: follow-up reminders, weekly summary email, weekly backup, weekly link check, Google Search Console numbers.
// Called by pg_cron with a private key (public.call_job), or by the signed-in OWNER from the admin panel ("Run now").
import { createClient } from "jsr:@supabase/supabase-js@2";

const TO = "demonicspirit888@gmail.com";
const FROM = "marketerr reminders <onboarding@resend.dev>";
const WEEKLY_TO = "divinegamingblogspot@gmail.com";   // the inbox the old weekly-digest function already reached
const SITE = "https://marketerr.divinegamingblogspot.workers.dev";
const ORIGINS = [SITE, "http://127.0.0.1:8123"];
const TABLES = ["leads", "clients", "invoices", "expenses", "bookings", "portals", "posts", "case_studies", "testimonials", "updates", "site_settings", "games", "game_codes", "game_mail", "game_scores", "nova_characters", "search_stats", "admins"];
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const esc = (s: unknown) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
const istToday = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);

async function reminders() {
  const today = istToday(), start = new Date(today + "T00:00:00+05:30").toISOString(), end = new Date(Date.parse(start) + 864e5).toISOString(), old = new Date(Date.now() - 2 * 864e5).toISOString();
  const [due, waiting, calls, inv, drafts] = await Promise.all([
    db.from("leads").select("name,service,follow_up,status").is("deleted_at", null).lte("follow_up", today).not("status", "in", "(won,lost,spam)").order("follow_up").limit(40),
    db.from("leads").select("name,service,created_at").is("deleted_at", null).eq("status", "new").is("follow_up", null).lte("created_at", old).not("service", "in", '("Newsletter","Free templates")').limit(40),
    db.from("bookings").select("name,slot").eq("status", "confirmed").gte("slot", start).lt("slot", end).order("slot"),
    db.from("invoices").select("title,amount,currency,due_on").in("status", ["sent", "overdue"]).lte("due_on", today).limit(40),
    db.from("invoices").select("title,amount,currency").eq("status", "draft").not("repeat_of", "is", null).gte("created_at", new Date(Date.now() - 864e5).toISOString()).limit(20),
  ]);
  const err = [due, waiting, calls, inv, drafts].find((r) => r.error)?.error; if (err) throw err;
  const n = { due: due.data!.length, waiting: waiting.data!.length, calls: calls.data!.length, invoices: inv.data!.length, drafts: drafts.data!.length };
  if (!Object.values(n).some(Boolean)) return { ...n, email: "nothing due" };
  const key = Deno.env.get("RESEND_API_KEY"); if (!key) return { ...n, email: "no email key" };
  const part = (t: string, a: string[]) => a.length ? `<h3 style="margin:18px 0 4px">${t} (${a.length})</h3><ul style="padding-left:18px;margin:0">${a.map((x) => `<li style="margin:4px 0">${x}</li>`).join("")}</ul>` : "";
  const cash = (i: { amount: number; currency: string }) => esc(i.currency) + " " + Math.round(Number(i.amount)).toLocaleString("en-IN");
  const html = `<div style="font-family:system-ui,Arial,sans-serif;max-width:560px;color:#181510"><h2 style="font-family:Georgia,serif;margin:0">Due today</h2>` +
    part("Calls today", calls.data!.map((b) => `${esc(b.name)}, ${new Date(b.slot).toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit" })} IST`)) +
    part("Follow up with", due.data!.map((l) => `${esc(l.name)}: ${esc(l.service || "enquiry")} (${l.follow_up === today ? "today" : "since " + esc(l.follow_up)})`)) +
    part("Waiting for a first reply", waiting.data!.map((l) => `${esc(l.name)}: ${esc(l.service || "enquiry")}`)) +
    part("Invoices past their date", inv.data!.map((i) => `${esc(i.title)}: ${cash(i)}, due ${esc(i.due_on)}`)) +
    part("Repeat invoices ready to check", drafts.data!.map((i) => `${esc(i.title)}: ${cash(i)}`)) +
    `<p style="margin-top:22px"><a href="${SITE}/admin" style="background:#9A4B24;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none">Open admin</a></p><p style="color:#777;font-size:13px">You can switch these emails off in Admin, Site health.</p></div>`;
  const total = n.due + n.waiting + n.calls + n.invoices + n.drafts;
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: FROM, to: [TO], subject: `${total} ${total === 1 ? "thing" : "things"} due today`, html }) });
  if (!r.ok) throw new Error("Email service said " + r.status + ": " + (await r.text()).slice(0, 160));
  return { ...n, email: "sent" };
}

// Monday morning: the same numbers as Admin > Weekly summary, sent by email
async function weekly() {
  const key = Deno.env.get("RESEND_API_KEY"); if (!key) return { email: "no email key" };
  const today = istToday(), cut = Date.now() - 7 * 864e5, since = new Date(Date.now() - 14 * 864e5).toISOString();
  const [st, ls, bk, inv, fu] = await Promise.all([
    db.rpc("admin_stats"),
    db.from("leads").select("created_at,status,service,value,updated_at").is("deleted_at", null).gte("created_at", since).limit(2000),
    db.from("bookings").select("name,slot").eq("status", "confirmed").gte("slot", new Date().toISOString()).lte("slot", new Date(Date.now() + 7 * 864e5).toISOString()).order("slot").limit(20),
    db.from("invoices").select("amount,currency").in("status", ["sent", "overdue"]),
    db.from("leads").select("name", { count: "exact", head: true }).is("deleted_at", null).not("status", "in", "(won,lost,spam)").not("follow_up", "is", null).lte("follow_up", today),
  ]);
  const err = [st, ls, bk, inv, fu].find((r) => r.error)?.error; if (err) throw err;
  const s = st.data as Record<string, any>, daily = (s.daily || []).map((d: any) => Number(d.n) || 0), sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
  const thisW = sum(daily.slice(-7)), prevW = sum(daily.slice(-14, -7));
  const all = ls.data!, mine = all.filter((l) => Date.parse(l.created_at) >= cut), won = all.filter((l) => l.status === "won" && Date.parse(l.updated_at) >= cut);
  const wonVal = Math.round(won.reduce((x, l) => x + Number(l.value || 0), 0));
  const owed: Record<string, number> = {}; inv.data!.forEach((i) => (owed[i.currency] = (owed[i.currency] || 0) + Number(i.amount)));
  const owedTxt = Object.entries(owed).map(([c, n]) => esc(c) + " " + Math.round(n).toLocaleString("en-IN")).join(" + ") || "none";
  const delta = prevW ? (thisW >= prevW ? "up " : "down ") + Math.round(Math.abs(thisW - prevW) / prevW * 100) + "% on last week" : "no data for last week";
  const kinds: Record<string, number> = {}; mine.forEach((l) => { const k = String(l.service || "Other").replace(/^Estimator: .*/, "Estimator"); kinds[k] = (kinds[k] || 0) + 1; });
  const row = (a: string, b: string) => `<tr><td style="padding:7px 0;color:#555">${a}</td><td style="padding:7px 0;text-align:right;font-weight:700">${b}</td></tr>`;
  const list = (t: string, a: string[]) => a.length ? `<h3 style="margin:20px 0 4px">${t}</h3><ul style="padding-left:18px;margin:0">${a.map((x) => `<li style="margin:4px 0">${x}</li>`).join("")}</ul>` : "";
  const html = `<div style="font-family:system-ui,Arial,sans-serif;max-width:560px;color:#181510"><h2 style="font-family:Georgia,serif;margin:0">Your week on marketerr</h2><p style="color:#777;margin:4px 0 14px">Last 7 days, up to ${esc(today)}</p><table style="width:100%;border-collapse:collapse">` +
    row("Page views", `${thisW} (${delta})`) + row("New enquiries", `${mine.length} (${all.length - mine.length} the week before)`) + row("Won this week", won.length ? `${won.length} · INR ${wonVal.toLocaleString("en-IN")}` : "0") +
    row("Follow-ups due", String(fu.count ?? 0)) + row("Calls in the next 7 days", String(bk.data!.length)) + row("Invoices outstanding", owedTxt) + `</table>` +
    list("What enquiries were about", Object.entries(kinds).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([k, n]) => `${esc(k)}: ${n}`)) +
    list("Calls coming up", bk.data!.map((b) => `${esc(b.name)}, ${new Date(b.slot).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })} IST`)) +
    list("Top pages (30 days)", (s.top_pages || []).slice(0, 5).map((r: any) => `${esc(r.k)}: ${r.n}`)) +
    `<p style="margin-top:22px"><a href="${SITE}/admin" style="background:#9A4B24;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none">Open admin</a></p><p style="color:#777;font-size:13px">You can switch this email off in Admin, Site health.</p></div>`;
  const r = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" }, body: JSON.stringify({ from: "marketerr weekly <onboarding@resend.dev>", to: [WEEKLY_TO], subject: `Your week: ${thisW} views, ${mine.length} new ${mine.length === 1 ? "enquiry" : "enquiries"}`, html }) });
  if (!r.ok) throw new Error("Email service said " + r.status + ": " + (await r.text()).slice(0, 160));
  return { views: thisW, enquiries: mine.length, won: won.length, email: "sent" };
}

async function backup() {
  const out: Record<string, unknown> = { exported_at: new Date().toISOString(), version: 1, site: SITE, tables: {} }, rows: Record<string, number> = {}, missing: string[] = [];
  for (const t of TABLES) {
    const all: unknown[] = [];
    for (let from = 0; from < 50000; from += 1000) { const { data, error } = await db.from(t).select("*").range(from, from + 999); if (error) { missing.push(t); break; } all.push(...data!); if (data!.length < 1000) break; }
    (out.tables as Record<string, unknown>)[t] = all; rows[t] = all.length;
  }
  const name = `backup-${istToday()}.json`, body = JSON.stringify(out);
  const { error } = await db.storage.from("backups").upload(name, new Blob([body], { type: "application/json" }), { upsert: true, contentType: "application/json" }); if (error) throw error;
  const { data: files } = await db.storage.from("backups").list("", { limit: 100, sortBy: { column: "name", order: "desc" } });
  const drop = (files ?? []).filter((f) => /^backup-\d{4}-\d\d-\d\d\.json$/.test(f.name)).slice(8).map((f) => f.name); if (drop.length) await db.storage.from("backups").remove(drop);
  return { file: name, kb: Math.round(body.length / 1024), rows, missing };
}

async function links() {
  const until = Date.now() + 110e3, bad: { url: string; status: number | string; on: string }[] = [], seen = new Map<string, string>(), ext = new Map<string, string>(), notes: string[] = [];
  const get = async (u: string, method = "GET") => { const c = new AbortController(), t = setTimeout(() => c.abort(), 12000); try { return await fetch(u, { method, redirect: "follow", signal: c.signal, headers: { "User-Agent": "marketerr-link-check (bot)" } }); } finally { clearTimeout(t); } };
  const pool = async (list: string[], size: number, fn: (u: string) => Promise<void>) => { let i = 0; await Promise.all(Array.from({ length: size }, async () => { while (i < list.length && Date.now() < until) await fn(list[i++]); })); return i; };
  const map = await (await get(SITE + "/sitemap.xml")).text(), pages = [...map.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  let noTitle = 0;
  const done = await pool(pages, 8, async (u) => {
    try {
      const r = await get(u); if (!r.ok) { bad.push({ url: u, status: r.status, on: "sitemap" }); return; }
      const h = await r.text(); if (!/<title>[^<]{5,}/.test(h) || !/name="description" content="[^"]{40,}/.test(h)) noTitle++;
      for (const m of h.matchAll(/(?:href|src)="([^"#]+)/g)) { let x: URL; try { x = new URL(m[1].replace(/&amp;/g, "&"), u); } catch { continue; } if (!/^https?:$/.test(x.protocol)) continue; const k = x.origin + x.pathname; if (x.origin === SITE) { if (!seen.has(k)) seen.set(k, u); } else if (!ext.has(k) && !/wa\.me|instagram|linkedin|facebook|supabase\.co|googletagmanager|gstatic|googleapis/.test(x.hostname)) ext.set(k, u); }
    } catch (e) { bad.push({ url: u, status: String((e as Error).name), on: "sitemap" }); }
  });
  const rest = [...seen.keys()].filter((k) => !pages.includes(k) && !pages.includes(k.replace(/\/$/, "")) && !/\/(admin|portal)/.test(k));
  await pool(rest, 10, async (u) => { try { const r = await get(u, "HEAD"); if (r.status >= 400) bad.push({ url: u, status: r.status, on: seen.get(u)! }); } catch (e) { bad.push({ url: u, status: String((e as Error).name), on: seen.get(u)! }); } });
  const outside = [...ext.keys()].slice(0, 60);
  await pool(outside, 8, async (u) => { try { const r = await get(u); if (r.status === 404 || r.status === 410) bad.push({ url: u, status: r.status, on: ext.get(u)! }); await r.body?.cancel(); } catch { /* a slow outside site is not our broken link */ } });
  if (done < pages.length) notes.push("Ran out of time after " + done + " pages");
  return { pages: done, links: rest.length + outside.length, bad: bad.slice(0, 60), badCount: bad.length, noTitle, notes };
}

async function search() {
  const raw = Deno.env.get("GSC_SERVICE_ACCOUNT"); if (!raw) return { skipped: "not connected" };
  const acc = JSON.parse(raw), b64 = (x: string | ArrayBuffer) => btoa(typeof x === "string" ? x : String.fromCharCode(...new Uint8Array(x))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const now = Math.floor(Date.now() / 1000), head = b64(JSON.stringify({ alg: "RS256", typ: "JWT" })) + "." + b64(JSON.stringify({ iss: acc.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token", iat: now, exp: now + 3000 }));
  const der = Uint8Array.from(atob(acc.private_key.replace(/-----[^-]+-----|\s/g, "")), (c) => c.charCodeAt(0));
  const key = await crypto.subtle.importKey("pkcs8", der, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"]);
  const jwt = head + "." + b64(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(head)));
  const tok = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: "grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=" + jwt })).json();
  if (!tok.access_token) throw new Error("Google did not accept the key: " + (tok.error_description || tok.error));
  const d = (n: number) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10), end = d(2), out: Record<string, number> = {};
  for (const kind of ["query", "page"]) {
    const r = await fetch("https://searchconsole.googleapis.com/webmasters/v3/sites/" + encodeURIComponent(SITE + "/") + "/searchAnalytics/query", { method: "POST", headers: { Authorization: "Bearer " + tok.access_token, "Content-Type": "application/json" }, body: JSON.stringify({ startDate: d(29), endDate: end, dimensions: [kind], rowLimit: 500 }) });
    const j = await r.json(); if (!r.ok) throw new Error("Search Console: " + (j.error?.message || r.status));
    const rows = (j.rows ?? []).map((x: { keys: string[]; clicks: number; impressions: number; position: number }) => ({ period_end: end, kind, label: x.keys[0].slice(0, 300), clicks: Math.round(x.clicks), impressions: Math.round(x.impressions), position: Math.round(x.position * 10) / 10 }));
    if (rows.length) { const { error } = await db.from("search_stats").upsert(rows); if (error) throw error; } out[kind] = rows.length;
  }
  return out;
}

const JOBS: Record<string, () => Promise<Record<string, unknown>>> = { reminders, weekly, backup, links, search };
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "", cors = { "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : SITE, "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "POST", Vary: "Origin" };
  const say = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const { job } = await req.json().catch(() => ({ job: "" })); if (!Object.hasOwn(JOBS, job)) return say({ error: "unknown job" }, 400);
    let who = "";
    const given = req.headers.get("x-job-key");
    if (given) { const { data } = await db.from("admin_prefs").select("value").eq("key", "job_key").single(); if (data && given.length === String(data.value).length && given === data.value) who = "schedule"; }
    else { const { data } = await db.auth.getUser((req.headers.get("authorization") || "").replace(/^Bearer /i, "")); if (data?.user) { const { data: a } = await db.from("admins").select("role").eq("user_id", data.user.id).eq("active", true).maybeSingle(); if (a?.role === "owner") who = "owner"; } }
    if (!who) return say({ error: "not allowed" }, 401);
    // the 8:30 run also starts the client site watch, which checks by itself whether today's check is still due
    if (who === "schedule" && job === "reminders") EdgeRuntime.waitUntil(fetch(Deno.env.get("SUPABASE_URL") + "/functions/v1/site-watch", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" }).then((r) => r.body?.cancel()).catch((e) => console.error("site-watch", e)));
    if (who === "schedule") { const { data: p } = await db.from("admin_prefs").select("value").eq("key", "jobs").maybeSingle(); if (p?.value && p.value[job] === false) return say({ skipped: "switched off" }); }
    else { const { count } = await db.from("job_runs").select("id", { count: "exact", head: true }).eq("job", job).gte("at", new Date(Date.now() - 60e3).toISOString()); if (count) return say({ error: "This ran less than a minute ago." }, 429); }
    let ok = true, summary: Record<string, unknown>;
    try { summary = await JOBS[job](); } catch (e) { ok = false; summary = { error: String((e as Error).message || e).slice(0, 300) }; console.error(job, e); }
    if (!(job === "search" && summary.skipped)) await db.from("job_runs").insert({ job, ok, summary });
    await db.from("job_runs").delete().lt("at", new Date(Date.now() - 180 * 864e5).toISOString());
    return say({ ok, summary });
  } catch (e) { console.error(e); return say({ error: "failed" }, 500); }
});
