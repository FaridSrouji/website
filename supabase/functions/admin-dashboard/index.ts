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

  let input: { action?: unknown; page?: unknown; section?: unknown };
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
  const section = input.section === undefined ? "users" : input.section;
  if (
    input.action === "dashboard" &&
    section !== "users" &&
    section !== "items" &&
    section !== "professionals"
  ) {
    return jsonResponse({ error: "Unknown admin data section." }, 400);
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
    return jsonResponse({ error: "Invalid page." }, 400);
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

  const [metricsResult, userCountResult, itemCountResult, professionalCountResult, reviewCountResult] = await Promise.all([
    serviceClient.rpc("admin_visit_metrics", { days_back: 14 }),
    serviceClient.rpc("admin_registered_user_count"),
    serviceClient.from("marketplace_items").select("id", { count: "exact", head: true }),
    serviceClient.from("professional_profiles").select("id", { count: "exact", head: true }),
    serviceClient.from("reviews").select("id", { count: "exact", head: true }),
  ]);
  if (
    metricsResult.error ||
    userCountResult.error ||
    itemCountResult.error ||
    professionalCountResult.error ||
    reviewCountResult.error
  ) {
    console.error("Could not load Jarmas admin dashboard data.", {
      metrics: metricsResult.error,
      userCount: userCountResult.error,
      itemCount: itemCountResult.error,
      professionalCount: professionalCountResult.error,
      reviewCount: reviewCountResult.error,
    });
    return jsonResponse({ error: "Could not load dashboard data." }, 500);
  }
  if (
    !metricsResult.data ||
    userCountResult.data === null ||
    itemCountResult.count === null ||
    professionalCountResult.count === null ||
    reviewCountResult.count === null
  ) {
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
  const totalUsers = Number(userCountResult.data);
  const totalItems = itemCountResult.count;
  const totalProfessionals = professionalCountResult.count;
  const totalReviews = reviewCountResult.count;
  if (![totalUsers, totalItems, totalProfessionals, totalReviews].every(
    (count) => Number.isSafeInteger(count) && count >= 0,
  )) {
    console.error("Supabase returned an invalid admin record count.", {
      totalUsers,
      totalItems,
      totalProfessionals,
      totalReviews,
    });
    return jsonResponse({ error: "Could not load dashboard data." }, 500);
  }

  const pageSize = section === "users" ? 25 : 10;
  let records: Array<Record<string, unknown>>;
  if (section === "users") {
    const { data: userList, error: userListError } = await serviceClient.auth.admin.listUsers({
      page,
      perPage: pageSize,
    });
    if (userListError || !userList) {
      console.error("Could not load Jarmas admin user records.", userListError);
      return jsonResponse({ error: "Could not load registered users." }, 500);
    }
    records = userList.users.map((user) => ({
      id: user.id,
      email: user.email ?? "",
      phone: user.phone ?? "",
      accountType: user.user_metadata?.account_type === "professional" ? "בעל מקצוע" : "לקוח",
      createdAt: user.created_at,
      emailConfirmedAt: user.email_confirmed_at,
      phoneConfirmedAt: user.phone_confirmed_at,
      lastSignInAt: user.last_sign_in_at,
    }));
  } else {
    const table = section === "items" ? "marketplace_items" : "professional_profiles";
    const { data: rows, error: recordsError } = await serviceClient
      .from(table)
      .select("*")
      .order("created_at", { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);
    if (recordsError || !rows) {
      console.error(`Could not load Jarmas admin ${section} records.`, recordsError);
      return jsonResponse({ error: `Could not load ${section} records.` }, 500);
    }
    records = rows;
  }
  const totalRecords = section === "users"
    ? totalUsers
    : section === "items"
      ? totalItems
      : totalProfessionals;

  return jsonResponse({
    status: "ok",
    generatedAt: new Date().toISOString(),
    totalVisits,
    averageLoadMs,
    metrics,
    totalUsers,
    totalItems,
    totalProfessionals,
    totalReviews,
    section,
    records,
    page,
    pageSize,
    totalRecords,
    totalPages: Math.max(1, Math.ceil(totalRecords / pageSize)),
  });
});
