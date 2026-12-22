import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

// A normal-looking reply for suspected bots: no error to learn from, nothing saved.
const fakeSuccess = () => json(200, { ok: true });

const GENERIC_ERROR = "Something went wrong while sending your message. Please try again later.";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX = { name: 100, email: 254, message: 2000 };

async function hashIp(ip: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 200, headers: corsHeaders });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") return fakeSuccess();

    // Honeypot: humans never fill the hidden "website" field.
    if (typeof body.website === "string" && body.website.length > 0) return fakeSuccess();

    // Bots submit instantly; real visitors take at least a moment to type.
    if (typeof body.loadedAt === "number" && Date.now() - body.loadedAt < 3000) return fakeSuccess();

    const name = typeof body.name === "string" ? body.name.trim().slice(0, MAX.name) : "";
    const email = typeof body.email === "string" ? body.email.trim().slice(0, MAX.email) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, MAX.message) : "";

    if (!name || !EMAIL_RE.test(email) || !message) {
      return json(400, { error: "Please fill in your name, a valid email and a message." });
    }

    // Rate limit: max 3 messages per 10 minutes per IP, tracked by IP hash only.
    const forwardedFor = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const ipHash = await hashIp(forwardedFor);
    const WINDOW_MS = 10 * 60 * 1000;
    const now = Date.now();
    let windowStart = new Date(Math.floor(now / WINDOW_MS) * WINDOW_MS);

    for (let attempt = 0; attempt < 2; attempt++) {
      const { data: existing } = await supabase
        .from("contact_rate_limits")
        .select("window_start, message_count")
        .eq("ip_hash", ipHash)
        .gte("window_start", new Date(now - WINDOW_MS).toISOString())
        .order("window_start", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (existing) {
        const { data: updated, error } = await supabase
          .from("contact_rate_limits")
          .update({ message_count: existing.message_count + 1 })
          .eq("ip_hash", ipHash)
          .eq("window_start", existing.window_start)
          .lt("message_count", existing.message_count) // only wins if nobody else advanced it
          .select();

        if (!error && updated && updated.length > 0) break;
        if (error) break;
      } else {
        const { error } = await supabase
          .from("contact_rate_limits")
          .upsert({ ip_hash: ipHash, window_start: windowStart.toISOString(), message_count: 1 }, { ignoreDuplicates: true });
        if (!error) break;
        // A concurrent request created the row first: loop once to land in the update path.
        windowStart = new Date(Math.floor(now / WINDOW_MS) * WINDOW_MS);
      }
      if (attempt === 1) break;
    }

    // Delete long-expired windows so the table stays small.
    EdgeRuntime.waitUntil(
      supabase
        .from("contact_rate_limits")
        .delete()
        .lt("window_start", new Date(now - 24 * 60 * 60 * 1000).toISOString())
        .then(() => undefined),
    );

    const { error: insertError } = await supabase.from("contact_messages").insert({
      name,
      email,
      message,
      ip_hash: ipHash,
    });

    if (insertError) {
      console.error("contact: insert failed", insertError.message);
      return json(500, { error: GENERIC_ERROR });
    }

    return json(200, { ok: true });
  } catch (err) {
    console.error("contact: unexpected error", err instanceof Error ? err.message : err);
    return json(500, { error: GENERIC_ERROR });
  }
});
