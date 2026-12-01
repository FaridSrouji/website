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
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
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

  const authorization = request.headers.get("Authorization");
  if (!authorization) {
    return jsonResponse({ error: "Sign in to access the admin dashboard." }, 401);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    console.error("Supabase admin function environment is not configured.");
    return jsonResponse({ error: "The admin dashboard is not configured." }, 503);
  }

  const authClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: userData, error: userError } = await authClient.auth.getUser();
  if (userError || !userData.user) {
    return jsonResponse({ error: "Your session is invalid or has expired." }, 401);
  }

  let input: { action?: unknown; page?: unknown };
  try {
    input = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid request body." }, 400);
  }
  if (
    input.action !== "check" &&
    input.action !== "dashboard"
  ) {
    return jsonResponse({ error: "Unknown admin dashboard action." }, 400);
  }
  const page = input.page === undefined
    ? 1
    : typeof input.page === "number"
      ? input.page
      : Number.NaN;
  if (
    input.action === "dashboard" &&
    (!Number.isInteger(page) || page < 1 || page > 10000)
  ) {
    return jsonResponse({ error: "Invalid user page." }, 400);
  }

  const serviceClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data: admin, error: adminError } = await serviceClient
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userData.user.id)
    .maybeSingle();
  if (adminError) {
    console.error("Could not verify Jarmas admin access.", adminError);
    return jsonResponse({ error: "Could not verify admin access." }, 500);
  }
  if (!admin) {
    if (input.action === "check") return jsonResponse({ isAdmin: false });
    return jsonResponse({ error: "This account does not have admin access." }, 403);
  }
  if (input.action === "check") {
    return jsonResponse({ isAdmin: true });
  }

  const [metricsResult, userCountResult, userListResult] = await Promise.all([
    serviceClient.rpc("admin_visit_metrics", { days_back: 14 }),
    serviceClient.rpc("admin_registered_user_count"),
    serviceClient.auth.admin.listUsers({ page, perPage: 25 }),
  ]);
  if (metricsResult.error || userCountResult.error || userListResult.error) {
    console.error("Could not load Jarmas admin dashboard data.", {
      metrics: metricsResult.error,
      userCount: userCountResult.error,
      userList: userListResult.error,
    });
    return jsonResponse({ error: "Could not load dashboard data." }, 500);
  }
  if (!metricsResult.data || userCountResult.data === null || !userListResult.data) {
    console.error("Supabase returned incomplete Jarmas admin dashboard data.");
    return jsonResponse({ error: "Could not load dashboard data." }, 500);
  }

  const metrics = metricsResult.data.map((entry) => ({
    day: entry.visit_day,
    visits: Number(entry.visit_count),
    averageLoadMs: Number(entry.average_load_ms),
  }));
  const totalVisits = metrics.reduce((sum, entry) => sum + entry.visits, 0);
  const averageLoadMs = totalVisits === 0
    ? null
    : Math.round(
      metrics.reduce((sum, entry) => sum + entry.averageLoadMs * entry.visits, 0) /
        totalVisits,
    );
  const users = userListResult.data.users.map((user) => ({
    email: user.email ?? "",
    createdAt: user.created_at,
    lastSignInAt: user.last_sign_in_at,
  }));
  const totalUsers = Number(userCountResult.data);
  if (!Number.isSafeInteger(totalUsers) || totalUsers < 0) {
    console.error("Supabase returned an invalid registered-user count.", userCountResult.data);
    return jsonResponse({ error: "Could not load dashboard data." }, 500);
  }

  return jsonResponse({
    status: "ok",
    generatedAt: new Date().toISOString(),
    totalVisits,
    averageLoadMs,
    metrics,
    totalUsers,
    users,
    page,
    pageSize: 25,
    totalPages: Math.max(1, Math.ceil(totalUsers / 25)),
  });
});
