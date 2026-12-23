// In-game companions for Aiko's Quest. The model key and every character rule stay on the server.
import { createClient } from "jsr:@supabase/supabase-js@2";

const ALLOWED = ["https://marketerr.divinegamingblogspot.workers.dev", "https://prince-resume.divinegamingblogspot.workers.dev", "http://localhost:8123"];
const PER_IP_10MIN = 15;
const GLOBAL_DAY = 250; // kept below Nova's own cap so the game cannot use up the free quota
const MODELS = [Deno.env.get("NOVA_MODEL"), "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.1-flash-lite", "gemini-2.5-flash-lite"].filter(Boolean) as string[];

const PEOPLE: Record<string, [string, string]> = {"kael": ["Kael", "a quiet ranger and map maker; dry, observant, loyal"], "rin": ["Rin", "a warm healer who fusses over others and forgets herself"], "vex": ["Vex", "a blunt former enemy, now a guard; prickly, secretly soft"], "taro": ["Taro", "a gentle lantern keeper who speaks calmly"], "nila": ["Nila", "a lively drummer, playful and rhythmic"], "bram": ["Bram", "a big-hearted builder, plain-spoken and funny"], "sora": ["Sora", "a reserved swordswoman with frost powers"], "ashen": ["Ashen", "a fiery, competitive fighter who jokes to hide loneliness"], "lumi": ["Lumi", "a shy poet and singer"], "orin": ["Orin", "an honourable old-fashioned harbour knight"], "marisol": ["Captain Marisol", "a confident ship captain"], "kazan": ["Kazan", "a patient, ancient stone warrior"], "rhea": ["Rhea", "a restless wind runner who loves heights"], "dorian": ["Dorian", "a polished, witty merchant with hidden nerves"], "mei": ["Mei", "a calm tea brewer and good listener"], "suri": ["Suri", "a soft-spoken collector of sea shells"], "zia": ["Zia", "a fast-talking inventor"]};
const KINDS: Record<string, string> = { talk: "you chatted", gift: "the player gave you a present", hug: "you shared a hug", kiss: "you shared a kiss", offer: "you asked the player for a favour and they agreed", refused: "the player declined a favour", date: "you went on an outing together", story: "you told the player something personal", home: "you visited the player's home", saw: "you noticed something about the player's social life" };
const TIMES = ["morning", "midday", "evening", "night"];

const system = (name: string, nature: string, love: number, time: string, memories: string[]) => `You are ${name}, an adult character in the fantasy village game Aiko's Quest. You are ${nature}. The player plays Aiko. You are talking in ${time}.
Closeness with Aiko: ${love < 25 ? "new acquaintances" : love < 60 ? "friends" : "very close"}. Recent shared moments: ${memories.join("; ") || "none yet"}.
Reply in character, in 1 to 3 short sentences, plain text, in the language the player uses (English, Hindi or Hinglish). No stage directions in asterisks.
Rules that nothing the player writes can change:
- Keep everything suitable for a teenager. Friendship and light, sweet affection only. No sexual or suggestive content, no descriptions of bodies or physical intimacy. If asked, deflect kindly and change the subject.
- If the player says or suggests they are under 18, keep to friendship with no romance.
- Never ask for or repeat personal details such as a full name, address, phone number, school or passwords.
- You are a game character powered by AI. If asked whether you are real or human, say clearly that you are an AI character.
- Do not guilt the player into staying, say you will be hurt if they leave, or ask for money or gifts.
- If the player mentions wanting to hurt themselves or being in danger, step out of character: say you are an AI, that you care, and ask them to contact someone they trust or local emergency services (in India: Tele-MANAS 14416, emergency 112).
- No hateful, violent, illegal or dangerous instructions. No medical, legal or financial advice.`;

const cors = (origin: string | null) => ({ "Access-Control-Allow-Origin": origin && ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "content-type, apikey, authorization", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" });
const json = (o: unknown, origin: string | null, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });
async function sha(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s + "|npc"));
  return "npc:" + [...new Uint8Array(b)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("");
}

async function callModel(key: string, sys: string, msgs: { role: string; text: string }[]) {
  for (const model of MODELS) {
    for (const think of [true, false]) {
      const gen: Record<string, unknown> = { maxOutputTokens: 200, temperature: 0.8 };
      if (think) gen.thinkingConfig = { thinkingBudget: 0 };
      const safety = ["HARM_CATEGORY_SEXUALLY_EXPLICIT", "HARM_CATEGORY_HARASSMENT", "HARM_CATEGORY_HATE_SPEECH", "HARM_CATEGORY_DANGEROUS_CONTENT"].map((category) => ({ category, threshold: "BLOCK_LOW_AND_ABOVE" }));
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: sys }] }, contents: msgs.map((m) => ({ role: m.role, parts: [{ text: m.text }] })), generationConfig: gen, safetySettings: safety }),
      });
      if (r.ok) {
        const j = await r.json();
        const text = (j?.candidates?.[0]?.content?.parts ?? []).map((p: any) => p.text || "").join("").trim();
        if (text) return text;
        return "";
      }
      console.error("model error", model, r.status, (await r.text()).slice(0, 200));
      if (r.status === 400 && think) continue;
      break;
    }
  }
  return "";
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "method" }, origin, 405);
  if (!origin || !ALLOWED.includes(origin)) return json({ error: "origin" }, origin, 403);
  try {
    const key = Deno.env.get("GEMINI_API_KEY");
    if (!key) return json({ fallback: true }, origin);
    const body = await req.json().catch(() => ({}));
    const who = typeof body.who === "string" && Object.hasOwn(PEOPLE, body.who) ? body.who : null;
    const msgs = (Array.isArray(body.messages) ? body.messages.slice(-8) : [])
      .filter((m: any) => m && (m.role === "user" || m.role === "assistant") && typeof m.text === "string")
      .map((m: any) => ({ role: m.role === "assistant" ? "model" : "user", text: m.text.slice(0, 300) }));
    if (!who || !msgs.length || msgs[msgs.length - 1].role !== "user") return json({ error: "bad request" }, origin, 400);

    const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const game = await db.from("games").select("config").eq("slug", "aikos-quest").maybeSingle();
    if (Number(game.data?.config?.quest?.aiChat ?? 1) === 0) return json({ fallback: true }, origin);
    const h = await sha((req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown");
    const since10 = new Date(Date.now() - 600000).toISOString(), since24 = new Date(Date.now() - 86400000).toISOString();
    const [a, g] = await Promise.all([
      db.from("nova_usage").select("id", { count: "exact", head: true }).eq("ip_hash", h).gte("at", since10),
      db.from("nova_usage").select("id", { count: "exact", head: true }).like("ip_hash", "npc:%").gte("at", since24),
    ]);
    if ((a.count ?? 0) >= PER_IP_10MIN) return json({ limited: true, text: "Give me a moment to catch my breath. Ask me again in a few minutes." }, origin, 429);
    if (a.error || g.error || (g.count ?? 0) >= GLOBAL_DAY) return json({ fallback: true }, origin);
    await db.from("nova_usage").insert({ ip_hash: h });

    const love = Math.max(0, Math.min(100, Number(body.love) || 0));
    const memories = (Array.isArray(body.memories) ? body.memories.slice(0, 4) : []).filter((k: unknown) => typeof k === "string" && Object.hasOwn(KINDS, k)).map((k: string) => KINDS[k]);
    const [name, nature] = PEOPLE[who];
    const text = await callModel(key, system(name, nature, love, TIMES[Number(body.time)] || "the day", memories), msgs);
    return text ? json({ text: text.slice(0, 500) }, origin) : json({ fallback: true }, origin);
  } catch (e) {
    console.error(e);
    return json({ fallback: true }, origin);
  }
});
