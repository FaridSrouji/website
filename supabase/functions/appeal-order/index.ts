import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("SITE_ORIGIN") ?? "",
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

  const authorization = request.headers.get("Authorization");
  if (!authorization) {
    return jsonResponse({ error: "Sign in before requesting an appeal." }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !anonKey) {
    console.error("Supabase function environment is not configured.");
    return jsonResponse({ error: "Payment appeals are not configured yet." }, 503);
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await authClient.auth.getUser();
  if (userError || !userData.user) {
    return jsonResponse({ error: "Your session is invalid or has expired." }, 401);
  }

  let input: { orderId?: unknown; reason?: unknown };
  try {
    input = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }
  if (
    typeof input.orderId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input.orderId) ||
    typeof input.reason !== "string" ||
    input.reason.trim().length < 10 ||
    input.reason.trim().length > 2000
  ) {
    return jsonResponse({ error: "Enter the order ID and an appeal reason between 10 and 2000 characters." }, 400);
  }

  const { data: order, error: orderError } = await authClient
    .from("orders")
    .select("id, buyer_id, order_type, payment_status, service_status")
    .eq("id", input.orderId)
    .eq("buyer_id", userData.user.id)
    .maybeSingle();

  if (orderError) {
    console.error("Could not look up appeal order.", orderError);
    return jsonResponse({ error: "Could not verify the order right now." }, 500);
  }
  if (
    !order ||
    order.order_type !== "service" ||
    order.payment_status !== "paid" ||
    !["accepted", "in_progress", "completed"].includes(order.service_status)
  ) {
    return jsonResponse({ error: "Appeals are available for your paid service orders." }, 403);
  }

  const { error: appealError } = await authClient.from("payment_appeals").insert({
    order_id: input.orderId,
    customer_id: userData.user.id,
    reason: input.reason.trim(),
  });
  if (appealError) {
    if (appealError.code === "23505") {
      return jsonResponse({ error: "This order already has an open appeal." }, 409);
    }
    console.error("Could not save payment appeal.", appealError);
    return jsonResponse({ error: "Could not submit the appeal." }, 500);
  }

  return jsonResponse({
    ok: true,
    message: "Your appeal was submitted for manual Jarmas review. No automatic refund was issued.",
  });
});
