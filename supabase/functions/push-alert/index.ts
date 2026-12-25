// Phone alerts for new enquiries. The message itself carries no name or text: it only wakes the phone, which then shows
// "New enquiry". GET gives the public key. POST {id} comes from the database when an enquiry is saved. POST {test:true} is a signed-in admin.
import { createClient } from "jsr:@supabase/supabase-js@2";

const SITE = "https://marketerr.divinegamingblogspot.workers.dev";
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const b64 = (x: ArrayBuffer | Uint8Array | string) => btoa(typeof x === "string" ? x : String.fromCharCode(...new Uint8Array(x))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

async function keys(): Promise<{ public_key: string; private_jwk: JsonWebKey }> {   // made once, on first use
  const get = async () => (await db.from("push_keys").select("public_key,private_jwk").eq("id", 1).maybeSingle()).data;
  const have = await get(); if (have) return have as { public_key: string; private_jwk: JsonWebKey };
  const pair = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  await db.from("push_keys").upsert({ id: 1, public_key: b64(await crypto.subtle.exportKey("raw", pair.publicKey)), private_jwk: await crypto.subtle.exportKey("jwk", pair.privateKey) }, { onConflict: "id", ignoreDuplicates: true });
  const made = await get(); if (!made) throw new Error("no key"); return made as { public_key: string; private_jwk: JsonWebKey };
}
async function send(endpoints: string[]) {
  const k = await keys(), key = await crypto.subtle.importKey("jwk", k.private_jwk, { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
  let sent = 0;
  for (const to of endpoints) {
    const head = b64(JSON.stringify({ typ: "JWT", alg: "ES256" })) + "." + b64(JSON.stringify({ aud: new URL(to).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "mailto:demonicspirit888@gmail.com" }));
    const sign = b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, key, new TextEncoder().encode(head)));
    try {
      const r = await fetch(to, { method: "POST", signal: AbortSignal.timeout(10000), headers: { TTL: "86400", Urgency: "high", "Content-Length": "0", Authorization: `vapid t=${head}.${sign}, k=${k.public_key}` } });
      if (r.ok) sent++; else { console.error("push", new URL(to).host, r.status, (await r.text()).slice(0, 120)); if (r.status === 404 || r.status === 410) await db.from("push_subs").delete().eq("endpoint", to); }
    } catch (e) { console.error("push", (e as Error).message); }
  }
  return sent;
}
Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "", cors = { "Access-Control-Allow-Origin": SITE, "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info", "Access-Control-Allow-Methods": "GET, POST, OPTIONS", Vary: "Origin" };
  const say = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  try {
    if (req.method === "GET") return say({ key: (await keys()).public_key });
    const b = await req.json().catch(() => ({}));
    if (b.test === true) {
      const { data } = await db.auth.getUser((req.headers.get("authorization") || "").replace(/^Bearer /i, "")); if (!data?.user) return say({ error: "Sign in first." }, 401);
      const { data: a } = await db.from("admins").select("role").eq("user_id", data.user.id).eq("active", true).maybeSingle(); if (!a) return say({ error: "not allowed" }, 403);
      const { data: s } = await db.from("push_subs").select("endpoint").eq("user_id", data.user.id); return say({ sent: await send((s ?? []).map((x) => x.endpoint)), devices: s?.length ?? 0 });
    }
    if (origin || !/^[0-9a-f-]{36}$/i.test(String(b.id || ""))) return say({ error: "bad request" }, 400);
    // only a real enquiry from the last ten minutes, and only once
    const { data: lead } = await db.from("leads").select("id,service,status").eq("id", b.id).gte("created_at", new Date(Date.now() - 600e3).toISOString()).maybeSingle();
    if (!lead || lead.status === "spam") return say({ skipped: true });
    const { error } = await db.from("push_log").insert({ lead_id: lead.id }); if (error) return say({ skipped: true });
    const { data: ok } = await db.from("admins").select("user_id,role,tabs").eq("active", true), who = (ok ?? []).filter((x) => x.role === "owner" || (x.tabs ?? []).includes("leads")).map((x) => x.user_id).filter(Boolean);
    const { data: subs } = await db.from("push_subs").select("endpoint").in("user_id", who); return say({ sent: await send((subs ?? []).map((x) => x.endpoint)) });
  } catch (e) { console.error(e); return say({ error: "failed" }, 500); }
});
