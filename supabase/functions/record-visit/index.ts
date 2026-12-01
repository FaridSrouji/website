import { createClient } from "npm:@supabase/supabase-js@2";

const siteOrigin = Deno.env.get("SITE_ORIGIN") ?? "";
const corsHeaders = {
  "Access-Control-Allow-Origin": siteOrigin,
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405);
  }
  if (!siteOrigin || request.headers.get("Origin") !== siteOrigin) {
    return jsonResponse({ error: "Origin is not allowed." }, 403);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    console.error("Supabase visit function environment is not configured.");
    return jsonResponse({ error: "Visit analytics are not configured." }, 503);
  }

  let input: { sessionId?: unknown; loadDurationMs?: unknown };
  try {
    input = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }
  if (
    typeof input.sessionId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.sessionId) ||
    typeof input.loadDurationMs !== "number" ||
    !Number.isInteger(input.loadDurationMs) ||
    input.loadDurationMs < 0 ||
    input.loadDurationMs > 120000
  ) {
    return jsonResponse({ error: "Invalid anonymous visit measurement." }, 400);
  }

  const serviceClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const retentionCutoff = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
  const { error: retentionError } = await serviceClient
    .from("site_visits")
    .delete()
    .lt("created_at", retentionCutoff);
  if (retentionError) {
    console.error("Could not remove expired anonymous site visits.", retentionError);
    return jsonResponse({ error: "Could not maintain visit analytics." }, 500);
  }

  const { error } = await serviceClient.from("site_visits").upsert(
    {
      session_id: input.sessionId,
      load_duration_ms: input.loadDurationMs,
      created_at: new Date().toISOString(),
    },
    { onConflict: "session_id" },
  );
  if (error) {
    console.error("Could not save anonymous site visit.", error);
    return jsonResponse({ error: "Could not save the visit measurement." }, 500);
  }

  return jsonResponse({ ok: true });
});
