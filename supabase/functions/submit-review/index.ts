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
    return jsonResponse({ error: "Sign in before submitting a review." }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  if (!supabaseUrl || !anonKey) {
    console.error("Supabase function environment is not configured.");
    return jsonResponse({ error: "Verified reviews are not configured yet." }, 503);
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await authClient.auth.getUser();
  if (userError || !userData.user) {
    return jsonResponse({ error: "Your session is invalid or has expired." }, 401);
  }

  let input: {
    orderId?: unknown;
    targetType?: unknown;
    targetId?: unknown;
    rating?: unknown;
  };
  try {
    input = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }

  if (
    typeof input.orderId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input.orderId) ||
    (input.targetType !== "product" && input.targetType !== "professional") ||
    typeof input.targetId !== "string" ||
    input.targetId.length < 1 ||
    input.targetId.length > 120 ||
    typeof input.rating !== "number" ||
    !Number.isInteger(input.rating) ||
    input.rating < 0 ||
    input.rating > 5
  ) {
    return jsonResponse({ error: "Choose an order, item, and a rating from 0 to 5 stars." }, 400);
  }

  const { data: order, error: orderError } = await authClient
    .from("orders")
    .select("id, buyer_id, order_type, payment_status, professional_id, service_status")
    .eq("id", input.orderId)
    .eq("buyer_id", userData.user.id)
    .maybeSingle();
  if (orderError) {
    console.error("Could not verify review order.", orderError);
    return jsonResponse({ error: "Could not verify the order right now." }, 500);
  }

  const { data: appeal, error: appealError } = await authClient
    .from("payment_appeals")
    .select("id")
    .eq("order_id", input.orderId)
    .eq("status", "open")
    .maybeSingle();
  if (appealError) {
    console.error("Could not check review appeal status.", appealError);
    return jsonResponse({ error: "Could not verify the order right now." }, 500);
  }

  let targetMatches = order?.order_type === "service" &&
    input.targetType === "professional" &&
    order.professional_id === input.targetId &&
    order.service_status === "completed";
  if (order?.order_type === "product" && input.targetType === "product") {
    const { data: item, error: itemError } = await authClient
      .from("order_items")
      .select("id")
      .eq("order_id", order.id)
      .eq("product_id", input.targetId)
      .maybeSingle();
    if (itemError) {
      console.error("Could not verify product review order item.", itemError);
      return jsonResponse({ error: "Could not verify the order right now." }, 500);
    }
    targetMatches = Boolean(item);
  }
  if (!order || order.payment_status !== "paid" || appeal || !targetMatches) {
    return jsonResponse({ error: "Only a paid order without an open appeal can be reviewed; service orders must also be completed." }, 403);
  }

  const { error: insertError } = await authClient.from("reviews").insert({
    order_id: input.orderId,
    reviewer_id: userData.user.id,
    target_type: input.targetType,
    target_id: input.targetId,
    rating: input.rating,
  });
  if (insertError) {
    if (insertError.code === "23505") {
      return jsonResponse({ error: "You have already reviewed this item for this order." }, 409);
    }
    console.error("Could not save verified review.", insertError);
    return jsonResponse({ error: "Could not save the review." }, 500);
  }

  return jsonResponse({ ok: true });
});
