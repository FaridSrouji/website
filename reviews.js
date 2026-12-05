const accountButton = document.querySelector("#account-button");
const accountDialog = document.querySelector("#account-dialog");
const accountForm = document.querySelector("#account-form");
const accountMessage = document.querySelector("#account-message");
const ordersDialog = document.querySelector("#orders-dialog");
const ordersList = document.querySelector("#orders-list");
const detailContent = document.querySelector("#detail-content");
const adminButton = document.querySelector("#admin-dashboard-button");
const adminDialog = document.querySelector("#admin-dialog");
const adminStatus = document.querySelector("#admin-status");
const config = window.JARMAS_SUPABASE_CONFIG;
let client;
let currentUser;
let backendReady = false;
let adminAccess = false;
let adminPage = 1;
let adminSection = "users";

function getAccountContext() {
  return {
    configured: Boolean(config?.url && config?.anonKey),
    ready: backendReady,
    userId: currentUser?.id || null,
    isProfessional: currentUser?.user_metadata?.account_type === "professional",
    isAdmin: adminAccess,
  };
}

function announceAccountContext() {
  window.dispatchEvent(new CustomEvent("jarmas:auth", {
    detail: getAccountContext(),
  }));
}

function mapMarketplaceItem(row) {
  return {
    id: row.id,
    ownerId: row.owner_id,
    title: row.title,
    type: row.type,
    category: row.category,
    price: Number(row.price),
    phone: row.phone,
    description: row.description,
    photo: row.photo_data_url,
  };
}

function mapProfessionalProfile(row) {
  return {
    id: row.id,
    ownerId: row.owner_id,
    name: row.name,
    category: row.category,
    city: row.city,
    phone: row.phone,
    description: row.description,
    services: row.services,
    photo: row.photo_data_url,
  };
}

async function loadCatalog() {
  if (!client) return;
  const [itemsResult, professionalsResult] = await Promise.all([
    client.from("marketplace_items").select("*").order("created_at", { ascending: false }),
    client.from("professional_profiles").select("*").order("created_at", { ascending: false }),
  ]);
  if (itemsResult.error || professionalsResult.error) {
    const error = itemsResult.error || professionalsResult.error;
    console.error("Could not load Jarmas catalog from Supabase.", error);
    window.dispatchEvent(new CustomEvent("jarmas:catalog-error", { detail: { error } }));
    return;
  }
  window.dispatchEvent(new CustomEvent("jarmas:catalog-loaded", {
    detail: {
      listings: itemsResult.data.map(mapMarketplaceItem),
      professionals: professionalsResult.data.map(mapProfessionalProfile),
    },
  }));
}

async function saveMarketplaceItem(item) {
  if (!client || !currentUser || !adminAccess) {
    throw new Error("רק מנהל אתר מחובר יכול לנהל מוצרים.");
  }
  const values = {
    title: item.title,
    type: item.type,
    category: item.category,
    price: item.price,
    phone: item.phone,
    description: item.description,
    photo_data_url: item.photo,
    updated_at: new Date().toISOString(),
  };
  const query = item.id
    ? client.from("marketplace_items").update(values).eq("id", item.id)
    : client.from("marketplace_items").insert({ ...values, owner_id: currentUser.id });
  const { data, error } = await query.select("*").single();
  if (error) throw error;
  await loadCatalog();
  return mapMarketplaceItem(data);
}

async function deleteMarketplaceItem(itemId) {
  if (!client || !currentUser || !adminAccess) {
    throw new Error("רק מנהל אתר מחובר יכול לנהל מוצרים.");
  }
  const { data, error } = await client
    .from("marketplace_items")
    .delete()
    .eq("id", itemId)
    .select("id")
    .single();
  if (error) throw error;
  await loadCatalog();
  return data;
}

async function saveProfessionalProfile(profile) {
  if (!client || !currentUser || !getAccountContext().isProfessional) {
    throw new Error("יש להתחבר לחשבון בעל/ת מקצוע כדי לנהל פרופיל.");
  }
  const { data, error } = await client
    .from("professional_profiles")
    .upsert({
      owner_id: currentUser.id,
      name: profile.name,
      category: profile.category,
      city: profile.city,
      phone: profile.phone,
      description: profile.description,
      services: profile.services,
      photo_data_url: profile.photo,
      updated_at: new Date().toISOString(),
    }, { onConflict: "owner_id" })
    .select("*")
    .single();
  if (error) throw error;
  await loadCatalog();
  return mapProfessionalProfile(data);
}

async function deleteProfessionalProfile(profileId) {
  if (!client || !currentUser || !getAccountContext().isProfessional) {
    throw new Error("יש להתחבר לחשבון בעל/ת מקצוע כדי לנהל פרופיל.");
  }
  const { data, error } = await client
    .from("professional_profiles")
    .delete()
    .eq("id", profileId)
    .eq("owner_id", currentUser.id)
    .select("id")
    .single();
  if (error) throw error;
  await loadCatalog();
  return data;
}

window.JARMAS_CATALOG = {
  getContext: getAccountContext,
  reload: loadCatalog,
  saveItem: saveMarketplaceItem,
  deleteItem: deleteMarketplaceItem,
  saveProfessional: saveProfessionalProfile,
  deleteProfessional: deleteProfessionalProfile,
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function showAccountMessage(message, isSuccess = false) {
  accountMessage.textContent = message;
  accountMessage.classList.toggle("success", isSuccess);
}

function renderDemoRating(summary) {
  const rawRating = summary.dataset.demoRating;
  const rating = Number(rawRating);
  if (!rawRating || !Number.isFinite(rating) || rating < 0 || rating > 5) return false;
  const stars = "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
  summary.innerHTML = `<span class="rating-stars" aria-label="דירוג הדגמה: ${rating} מתוך 5">${stars}</span><strong>${rating.toFixed(1)} / 5</strong><span class="rating-demo-label">דוגמה</span>`;
  return true;
}

function setRatingSummaries(message) {
  for (const summary of document.querySelectorAll("[data-rating-summary]")) {
    if (renderDemoRating(summary)) continue;
    summary.innerHTML = `<span class="rating-stars" aria-hidden="true">☆☆☆☆☆</span><strong>${message}</strong>`;
  }
}

async function loadRatingSummaries() {
  if (!client) return;
  const { data, error } = await client
    .from("review_summaries")
    .select("target_type,target_id,review_count,average_rating");
  if (error) {
    console.error("Could not load verified Jarmas ratings.", error);
    setRatingSummaries("לא ניתן לטעון דירוגים");
    return;
  }

  const summaries = new Map(
    data.map((entry) => [`${entry.target_type}:${entry.target_id}`, entry]),
  );
  for (const summary of document.querySelectorAll("[data-rating-summary]")) {
    const key = `${summary.dataset.ratingTargetType}:${summary.dataset.ratingTargetId}`;
    const result = summaries.get(key);
    if (!result) {
      if (renderDemoRating(summary)) continue;
      summary.innerHTML = '<span class="rating-stars" aria-label="אין דירוגים">☆☆☆☆☆</span><strong>ללא דירוגים</strong>';
      continue;
    }
    const rating = Number(result.average_rating);
    const stars = "★".repeat(Math.round(rating)) + "☆".repeat(5 - Math.round(rating));
    summary.innerHTML = `<span class="rating-stars" aria-label="ממוצע ${rating} מתוך 5">${stars}</span><strong>${rating.toFixed(1)} / 5</strong><span class="rating-count">${result.review_count} דירוגים</span>`;
  }
}

async function getEligibleOrders(targetType, targetId) {
  const { data: orders, error: ordersError } = await client
    .from("orders")
    .select("id,order_type,professional_id,service_status")
    .eq("payment_status", "paid");
  if (ordersError) throw ordersError;

  const { data: appeals, error: appealsError } = await client
    .from("payment_appeals")
    .select("order_id")
    .eq("status", "open");
  if (appealsError) throw appealsError;
  const appealedOrders = new Set(appeals.map((appeal) => appeal.order_id));

  let eligible = [];
  if (targetType === "professional") {
    eligible = orders.filter((order) =>
      order.order_type === "service" &&
      order.professional_id === targetId &&
      order.service_status === "completed"
    );
  } else {
    const { data: items, error: itemsError } = await client
      .from("order_items")
      .select("order_id")
      .eq("product_id", targetId);
    if (itemsError) throw itemsError;
    const eligibleIds = new Set(items.map((item) => item.order_id));
    eligible = orders.filter((order) =>
      order.order_type === "product" && eligibleIds.has(order.id)
    );
  }

  const { data: existingReviews, error: reviewError } = await client
    .from("reviews")
    .select("order_id")
    .eq("target_type", targetType)
    .eq("target_id", targetId);
  if (reviewError) throw reviewError;
  const reviewedOrders = new Set(existingReviews.map((review) => review.order_id));
  return eligible.filter((order) =>
    !appealedOrders.has(order.id) && !reviewedOrders.has(order.id)
  );
}

async function renderRatingForms() {
  const panels = document.querySelectorAll("[data-rating-panel]");
  for (const panel of panels) {
    const slot = panel.querySelector("[data-rating-form-slot]");
    if (!backendReady) {
      slot.innerHTML = '<p class="rating-notice">שליחת דירוג תתאפשר לאחר חיבור Supabase, אימות תשלום והזמנה מאומתת.</p>';
      continue;
    }
    if (!currentUser) {
      slot.innerHTML = '<p class="rating-notice">התחברו כדי לדרג לאחר רכישה מאומתת.</p>';
      continue;
    }

    slot.innerHTML = '<p class="rating-notice">בודקים הזמנות מאומתות…</p>';
    try {
      const eligible = await getEligibleOrders(
        panel.dataset.ratingTargetType,
        panel.dataset.ratingTargetId,
      );
      if (eligible.length === 0) {
        slot.innerHTML = '<p class="rating-notice">אין הזמנה זמינה לדירוג. ניתן לדרג אחרי תשלום מאומת, שירות רק לאחר השלמה, וערעור פתוח או דירוג קודם מונעים דירוג נוסף.</p>';
        continue;
      }

      slot.innerHTML = `
        <form class="verified-rating-form">
          <label class="form-field">ההזמנה
            <select name="orderId" required>
              <option value="" selected disabled>בחירת הזמנה מאומתת</option>
              ${eligible.map((order) => `<option value="${escapeHTML(order.id)}">${escapeHTML(order.id.slice(0, 8))}</option>`).join("")}
            </select>
          </label>
          <fieldset class="rating-choices">
            <legend>הדירוג שלכם (0 עד 5 כוכבים)</legend>
            ${[0, 1, 2, 3, 4, 5].map((rating) => `
              <label>
                <input type="radio" name="rating" value="${rating}" required />
                <span aria-hidden="true">${"★".repeat(rating)}${"☆".repeat(5 - rating)}</span>
                <span class="visually-hidden">${rating} כוכבים</span>
              </label>
            `).join("")}
          </fieldset>
          <p class="rating-message" role="status" aria-live="polite"></p>
          <button class="publish-button" type="submit">שליחת דירוג</button>
        </form>
      `;
    } catch (error) {
      console.error("Could not check verified Jarmas orders.", error);
      slot.innerHTML = '<p class="rating-notice">לא ניתן לבדוק הזמנות כרגע. נסו שוב מאוחר יותר.</p>';
    }
  }
}

async function loadOrders() {
  if (!currentUser) {
    ordersList.innerHTML = '<p class="cart-empty">יש להתחבר כדי לראות הזמנות.</p>';
    return;
  }
  ordersList.innerHTML = '<p class="rating-notice">טוענים הזמנות…</p>';
  const { data: orders, error } = await client
    .from("orders")
    .select("id,order_type,professional_id,amount_agorot,payment_status,service_status,created_at")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("Could not load Jarmas orders.", error);
    ordersList.innerHTML = '<p class="rating-notice">לא ניתן לטעון הזמנות כרגע.</p>';
    return;
  }
  if (orders.length === 0) {
    ordersList.innerHTML = '<p class="cart-empty">אין הזמנות בחשבון הזה.</p>';
    return;
  }

  const { data: appeals, error: appealsError } = await client
    .from("payment_appeals")
    .select("order_id,status");
  if (appealsError) {
    console.error("Could not load Jarmas payment appeals.", appealsError);
    ordersList.innerHTML = '<p class="rating-notice">לא ניתן לטעון סטטוס ערעורים כרגע.</p>';
    return;
  }
  const appealByOrder = new Map(appeals.map((appeal) => [appeal.order_id, appeal.status]));
  ordersList.innerHTML = orders.map((order) => {
    const appealStatus = appealByOrder.get(order.id);
    const canAppeal = order.order_type === "service" &&
      order.payment_status === "paid" &&
      !appealStatus;
    const appealText = appealStatus === "open"
      ? "הערעור בטיפול ידני של Jarmas."
      : appealStatus
        ? "הערעור טופל."
        : "";
    return `
      <article class="order-card">
        <strong>${order.order_type === "service" ? "שירות מקצועי" : "רכישת מוצר"} · ${new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(order.amount_agorot / 100)}</strong>
        <span>מספר הזמנה: ${escapeHTML(order.id.slice(0, 8))}</span>
        <span>סטטוס תשלום: ${escapeHTML(order.payment_status)}${order.service_status ? ` · סטטוס שירות: ${escapeHTML(order.service_status)}` : ""}</span>
        ${appealText ? `<p>${escapeHTML(appealText)}</p>` : ""}
        ${canAppeal ? `
          <form class="appeal-form" data-order-id="${escapeHTML(order.id)}">
            <label class="form-field">בקשת ערעור על תשלום
              <textarea name="reason" minlength="10" maxlength="2000" rows="3" required placeholder="תארו מה לא הושלם כמצופה"></textarea>
            </label>
            <p class="appeal-message" role="status" aria-live="polite"></p>
            <button class="text-button" type="submit">שליחת ערעור לבדיקה ידנית</button>
          </form>` : ""}
      </article>
    `;
  }).join("");
}

async function submitReview(form) {
  const panel = form.closest("[data-rating-panel]");
  const message = form.querySelector(".rating-message");
  const formData = new FormData(form);
  const rating = Number(formData.get("rating"));
  const { error } = await client.functions.invoke("submit-review", {
    body: {
      orderId: formData.get("orderId"),
      targetType: panel.dataset.ratingTargetType,
      targetId: panel.dataset.ratingTargetId,
      rating,
    },
  });
  if (error) {
    message.textContent = error.message || "לא ניתן לשלוח את הדירוג.";
    return;
  }
  message.textContent = "הדירוג המאומת נשמר.";
  await loadRatingSummaries();
  await renderRatingForms();
}

async function submitAppeal(form) {
  const message = form.querySelector(".appeal-message");
  const data = new FormData(form);
  const { error } = await client.functions.invoke("appeal-order", {
    body: { orderId: form.dataset.orderId, reason: data.get("reason") },
  });
  if (error) {
    message.textContent = error.message || "לא ניתן לשלוח את הערעור.";
    return;
  }
  message.textContent = "הערעור נשלח לבדיקה ידנית. לא בוצע החזר אוטומטי.";
  await loadOrders();
}

function showAdminStatus(message, state) {
  adminStatus.textContent = message;
  adminStatus.dataset.state = state;
}

async function refreshAdminAccess() {
  adminAccess = false;
  adminButton.hidden = true;
  if (!client || !currentUser) return;

  const userId = currentUser.id;
  const { data, error } = await client.functions.invoke("admin-dashboard", {
    body: { action: "check" },
  });
  if (error) {
    console.error("Could not check Jarmas admin access.", error);
    announceAccountContext();
    return;
  }
  if (currentUser?.id !== userId) return;
  adminAccess = data?.isAdmin === true;
  adminButton.hidden = !adminAccess;
  announceAccountContext();
}

function recordAnonymousVisit() {
  let sessionId;
  try {
    sessionId = sessionStorage.getItem("jarmas-anonymous-visit");
    if (!sessionId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(sessionId)) {
      sessionId = crypto.randomUUID();
      sessionStorage.setItem("jarmas-anonymous-visit", sessionId);
    }
  } catch (error) {
    console.error("Could not create an anonymous analytics session.", error);
    return;
  }

  const saveVisit = async () => {
    const navigation = performance.getEntriesByType("navigation")[0];
    const measuredMs = navigation?.loadEventEnd > 0
      ? navigation.loadEventEnd - navigation.startTime
      : performance.now();
    const loadDurationMs = Math.max(0, Math.min(120000, Math.round(measuredMs)));
    const { error } = await client.functions.invoke("record-visit", {
      body: { sessionId, loadDurationMs },
    });
    if (error) console.error("Could not record anonymous site visit.", error);
  };

  if (document.readyState === "complete") {
    void saveVisit();
  } else {
    window.addEventListener("load", () => void saveVisit(), { once: true });
  }
}

function formatAdminDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("he-IL", {
    dateStyle: "medium",
    ...(value.includes("T") ? { timeStyle: "short" } : {}),
  }).format(date);
}

function renderAdminChart(metrics) {
  const svg = document.querySelector("#admin-visits-chart");
  const namespace = "http://www.w3.org/2000/svg";
  svg.replaceChildren();
  const baseline = 174;
  const plotHeight = 132;
  const maxVisits = Math.max(1, ...metrics.map((entry) => entry.visits));
  const step = 620 / Math.max(metrics.length, 1);

  const axis = document.createElementNS(namespace, "line");
  axis.setAttribute("x1", "40");
  axis.setAttribute("x2", "660");
  axis.setAttribute("y1", String(baseline));
  axis.setAttribute("y2", String(baseline));
  axis.setAttribute("stroke", "#ece1d8");
  svg.append(axis);

  metrics.forEach((entry, index) => {
    const height = entry.visits === 0 ? 1 : Math.max(3, (entry.visits / maxVisits) * plotHeight);
    const x = 40 + step * index + (step - 22) / 2;
    const bar = document.createElementNS(namespace, "rect");
    bar.setAttribute("x", String(x));
    bar.setAttribute("y", String(baseline - height));
    bar.setAttribute("width", "22");
    bar.setAttribute("height", String(height));
    bar.setAttribute("rx", "3");
    bar.setAttribute("fill", "#c45b2e");
    svg.append(bar);

    const value = document.createElementNS(namespace, "text");
    value.setAttribute("x", String(x + 11));
    value.setAttribute("y", String(Math.max(16, baseline - height - 6)));
    value.setAttribute("text-anchor", "middle");
    value.setAttribute("font-size", "9");
    value.setAttribute("fill", "#756b64");
    value.textContent = String(entry.visits);
    svg.append(value);

    const date = document.createElementNS(namespace, "text");
    date.setAttribute("x", String(x + 11));
    date.setAttribute("y", "199");
    date.setAttribute("text-anchor", "middle");
    date.setAttribute("font-size", "8");
    date.setAttribute("fill", "#756b64");
    date.textContent = String(entry.day).slice(5, 10).split("-").reverse().join("/");
    svg.append(date);
  });
}

const adminColumns = {
  users: [
    ["id", "מזהה"],
    ["email", "אימייל"],
    ["phone", "טלפון"],
    ["accountType", "סוג חשבון"],
    ["createdAt", "תאריך הרשמה"],
    ["emailConfirmedAt", "אימות אימייל"],
    ["phoneConfirmedAt", "אימות טלפון"],
    ["lastSignInAt", "כניסה אחרונה"],
  ],
  items: [
    ["id", "מזהה"],
    ["title", "שם המוצר"],
    ["type", "סוג"],
    ["category", "קטגוריה"],
    ["price", "מחיר"],
    ["phone", "טלפון"],
    ["description", "תיאור"],
    ["owner_id", "מזהה בעלים"],
    ["photo_data_url", "תמונה"],
    ["created_at", "נוצר"],
    ["updated_at", "עודכן"],
  ],
  professionals: [
    ["id", "מזהה"],
    ["name", "שם"],
    ["category", "תחום"],
    ["city", "עיר / אזור"],
    ["phone", "טלפון"],
    ["description", "תיאור"],
    ["services", "שירותים"],
    ["owner_id", "מזהה בעלים"],
    ["photo_data_url", "תמונה"],
    ["created_at", "נוצר"],
    ["updated_at", "עודכן"],
  ],
};

function renderAdminRecords(records) {
  const headers = document.querySelector("#admin-record-headers");
  const body = document.querySelector("#admin-records");
  const columns = adminColumns[adminSection];
  headers.replaceChildren();
  const headerRow = headers.insertRow();
  for (const [, label] of columns) {
    const header = document.createElement("th");
    header.scope = "col";
    header.textContent = label;
    headerRow.append(header);
  }
  body.replaceChildren();
  if (records.length === 0) {
    const row = body.insertRow();
    const cell = row.insertCell();
    cell.colSpan = columns.length;
    cell.textContent = "לא נמצאו רשומות בעמוד הזה.";
    return;
  }

  for (const record of records) {
    const row = body.insertRow();
    for (const [key] of columns) {
      const cell = row.insertCell();
      const value = record[key];
      if (key === "photo_data_url") {
        if (typeof value === "string" && value.startsWith("data:image/jpeg;base64,")) {
          const image = document.createElement("img");
          image.src = value;
          image.alt = "תמונת רשומה";
          image.loading = "lazy";
          image.className = "admin-record-photo";
          cell.append(image);
        } else {
          cell.textContent = value ? "תמונה לא זמינה לתצוגה" : "—";
        }
      } else if (key === "created_at" || key === "updated_at" ||
          key === "createdAt" || key === "emailConfirmedAt" ||
          key === "phoneConfirmedAt" || key === "lastSignInAt") {
        cell.textContent = formatAdminDate(typeof value === "string" ? value : null);
      } else if (Array.isArray(value)) {
        cell.textContent = value.join(" · ") || "—";
      } else if (key === "price" && typeof value === "number") {
        cell.textContent = new Intl.NumberFormat("he-IL", {
          style: "currency",
          currency: "ILS",
        }).format(value);
      } else {
        cell.textContent = value === null || value === undefined || value === ""
          ? "—"
          : String(value);
      }
    }
  }
}

function clearAdminRecords() {
  document.querySelector("#admin-record-headers").replaceChildren();
  document.querySelector("#admin-records").replaceChildren();
}

async function loadAdminDashboard(page = 1) {
  if (!client || !currentUser || !adminAccess) return;
  const userId = currentUser.id;
  const section = adminSection;
  adminPage = page;
  showAdminStatus("טוענים נתוני מערכת…", "loading");
  const { data, error } = await client.functions.invoke("admin-dashboard", {
    body: { action: "dashboard", page, section },
  });
  if (currentUser?.id !== userId || !adminAccess || section !== adminSection) return;
  if (error || data?.status !== "ok") {
    console.error("Could not load Jarmas admin dashboard.", error || data);
    clearAdminRecords();
    showAdminStatus(data?.error || error?.message || "לא ניתן לטעון נתוני מערכת כרגע.", "error");
    return;
  }

  const formatNumber = new Intl.NumberFormat("he-IL");
  document.querySelector("#admin-visit-total").textContent = formatNumber.format(data.totalVisits);
  document.querySelector("#admin-user-total").textContent = formatNumber.format(data.totalUsers);
  document.querySelector("#admin-item-total").textContent = formatNumber.format(data.totalItems);
  document.querySelector("#admin-professional-total").textContent =
    formatNumber.format(data.totalProfessionals);
  document.querySelector("#admin-review-total").textContent = formatNumber.format(data.totalReviews);
  document.querySelector("#admin-load-average").textContent = data.averageLoadMs === null
    ? "אין נתונים"
    : `${formatNumber.format(data.averageLoadMs)} מ״ש`;
  renderAdminChart(data.metrics);
  renderAdminRecords(data.records);
  document.querySelector("#admin-record-page").textContent =
    `עמוד ${data.page} מתוך ${data.totalPages}`;
  document.querySelector("#admin-record-previous").disabled = data.page <= 1;
  document.querySelector("#admin-record-next").disabled = data.page >= data.totalPages;
  showAdminStatus(`שירותי Supabase תקינים · עודכן ${formatAdminDate(data.generatedAt)}`, "ok");
}

async function initialize() {
  if (!config?.url || !config?.anonKey) {
    announceAccountContext();
    setRatingSummaries("דירוגים יוצגו לאחר חיבור");
    document.querySelectorAll("[data-rating-form-slot]").forEach((slot) => {
      slot.innerHTML = '<p class="rating-notice">שליחת דירוג תתאפשר לאחר חיבור Supabase, אימות תשלום והזמנה מאומתת.</p>';
    });
    showAccountMessage("יש להגדיר פרויקט Supabase לפני הפעלת חשבונות ודירוגים.");
    accountForm.querySelectorAll("input, button").forEach((control) => {
      control.disabled = true;
    });
    return;
  }

  try {
    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    client = createClient(config.url, config.anonKey);
  } catch (error) {
    console.error("Could not load the Supabase client.", error);
    setRatingSummaries("לא ניתן לטעון את שירות הדירוגים.");
    showAccountMessage("לא ניתן לטעון את שירות Supabase. בדקו את הגדרת הפרויקט.");
    accountForm.querySelectorAll("input, button").forEach((control) => {
      control.disabled = true;
    });
    return;
  }

  backendReady = true;
  const { data } = await client.auth.getSession();
  currentUser = data.session?.user || null;
  updateAccountControls();
  announceAccountContext();
  void refreshAdminAccess();
  recordAnonymousVisit();
  await loadCatalog();
  await loadRatingSummaries();
  await renderRatingForms();

  client.auth.onAuthStateChange((_event, session) => {
    currentUser = session?.user || null;
    adminAccess = false;
    if (!currentUser && adminDialog.open) {
      adminDialog.close();
      clearAdminRecords();
    }
    updateAccountControls();
    announceAccountContext();
    void refreshAdminAccess();
    void loadCatalog();
    void loadRatingSummaries();
    void renderRatingForms();
  });
}

function updateAccountControls() {
  document.querySelector("#account-title").textContent = currentUser
    ? `מחוברים כ־${currentUser.email}`
    : "התחברות";
  accountForm.elements.password.required = !currentUser;
  accountForm.querySelector(".account-password-field").hidden = Boolean(currentUser);
  accountForm.querySelector(".account-email-field").hidden = Boolean(currentUser);
  accountForm.querySelector(".account-type-field").hidden = Boolean(currentUser);
  accountForm.querySelector('button[type="submit"]').hidden = Boolean(currentUser);
  document.querySelector("#account-signup").hidden = Boolean(currentUser);
  document.querySelector("#account-signout").hidden = !currentUser;
  document.querySelector("#orders-button").hidden = !currentUser;
  adminButton.hidden = !currentUser || !adminAccess;
  document.querySelector("#account-become-professional").hidden =
    !currentUser || getAccountContext().isProfessional;
  accountButton.textContent = currentUser ? "החשבון שלי" : "התחברות";
  updateAccountAudience();
}

function updateAccountAudience() {
  let audience = accountForm.elements.accountType.value;
  if (currentUser) {
    audience = getAccountContext().isProfessional ? "professional" : "customer";
  }
  for (const intro of document.querySelectorAll("[data-account-audience]")) {
    intro.hidden = intro.dataset.accountAudience !== audience;
  }
}

accountButton.addEventListener("click", () => {
  updateAccountAudience();
  accountDialog.showModal();
});
accountForm.elements.accountType.addEventListener("change", updateAccountAudience);
document.querySelector(".account-close").addEventListener("click", () => accountDialog.close());
accountDialog.addEventListener("click", (event) => {
  if (event.target === accountDialog) accountDialog.close();
});
document.querySelector("#orders-button").addEventListener("click", async () => {
  await loadOrders();
  ordersDialog.showModal();
});
adminButton.addEventListener("click", () => {
  adminDialog.showModal();
  void loadAdminDashboard();
});
document.querySelector(".admin-close").addEventListener("click", () => adminDialog.close());
adminDialog.addEventListener("click", (event) => {
  if (event.target === adminDialog) adminDialog.close();
});
document.querySelector("#admin-record-previous").addEventListener("click", () => {
  if (adminPage > 1) void loadAdminDashboard(adminPage - 1);
});
document.querySelector("#admin-record-next").addEventListener("click", () => {
  void loadAdminDashboard(adminPage + 1);
});
document.querySelectorAll("[data-admin-section]").forEach((button) => {
  button.addEventListener("click", () => {
    adminSection = button.dataset.adminSection;
    adminPage = 1;
    document.querySelectorAll("[data-admin-section]").forEach((tab) => {
      const active = tab === button;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    void loadAdminDashboard();
  });
});
document.querySelector(".orders-close").addEventListener("click", () => ordersDialog.close());
ordersDialog.addEventListener("click", (event) => {
  if (event.target === ordersDialog) ordersDialog.close();
});

accountForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!client || currentUser) return;
  const formData = new FormData(accountForm);
  const { error } = await client.auth.signInWithPassword({
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  });
  showAccountMessage(error ? error.message : "התחברתם בהצלחה.", !error);
});

document.querySelector("#account-signup").addEventListener("click", async () => {
  if (!client) return;
  const formData = new FormData(accountForm);
  const { error } = await client.auth.signUp({
    email: String(formData.get("email") || ""),
    password: String(formData.get("password") || ""),
    options: {
      data: { account_type: String(formData.get("accountType") || "customer") },
    },
  });
  showAccountMessage(error ? error.message : "בדקו את האימייל לאישור פתיחת החשבון.", !error);
});

document.querySelector("#account-signout").addEventListener("click", async () => {
  if (!client) return;
  const { error } = await client.auth.signOut();
  showAccountMessage(error ? error.message : "התנתקתם מהחשבון.", !error);
});

document.querySelector("#account-become-professional").addEventListener("click", async () => {
  if (!client || !currentUser) return;
  const { data, error } = await client.auth.updateUser({
    data: { account_type: "professional" },
  });
  if (error) {
    showAccountMessage(error.message || "לא ניתן להפעיל חשבון בעל/ת מקצוע.");
    return;
  }
  currentUser = data.user;
  updateAccountControls();
  announceAccountContext();
  await loadCatalog();
  showAccountMessage("חשבון בעל/ת מקצוע הופעל. כעת אפשר ליצור ולנהל את הפרופיל שלכם.", true);
});

detailContent.addEventListener("submit", async (event) => {
  const form = event.target.closest(".verified-rating-form");
  if (!form) return;
  event.preventDefault();
  await submitReview(form);
});

ordersList.addEventListener("submit", async (event) => {
  const form = event.target.closest(".appeal-form");
  if (!form) return;
  event.preventDefault();
  await submitAppeal(form);
});

window.addEventListener("jarmas:details-opened", () => {
  void loadRatingSummaries();
  void renderRatingForms();
});
window.addEventListener("jarmas:ratings-render", () => {
  void loadRatingSummaries();
});

initialize();
