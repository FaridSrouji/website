const categories = {
  plumbing: "אינסטלציה",
  electrical: "חשמל",
  painting: "צביעה",
  handyman: "הנדימן ותיקונים",
  carpentry: "נגרות",
  cleaning: "ניקיון",
  "air-conditioning": "מיזוג אוויר",
};

const itemCategories = {
  furniture: "ריהוט",
  electronics: "אלקטרוניקה",
  appliances: "מוצרי חשמל",
  "home-garden": "לבית ולגינה",
  tools: "כלי עבודה",
  clothing: "ביגוד ואביזרים",
  other: "אחר",
};

const productTypes = {
  cables: "כבלים וטעינה",
  batteries: "סוללות",
  remotes: "שלטים",
  chargers: "מטענים",
  other: "אביזרי חשמל נוספים",
};

const requestedProductType = new URLSearchParams(window.location.search).get("productType");
if (requestedProductType && Object.hasOwn(productTypes, requestedProductType)) {
  document.body.classList.add("product-type-page");
  document.title = `${productTypes[requestedProductType]} | Jarmas`;
}
const requestedListingId = new URLSearchParams(window.location.search).get("editListing");
const activeViewStorageKey = window.matchMedia("(max-width: 680px)").matches
  ? "jarmas-active-view-mobile"
  : "jarmas-active-view-desktop";

const sampleProductImage = (background, drawing) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><rect width="640" height="640" fill="${background}"/>${drawing}</svg>`)}`;

const sampleListings = [
  {
    id: "sample-item-1",
    title: "כבל טעינה USB-C",
    type: "cables",
    category: "electronics",
    price: 35,
    description: "כבל טעינה USB-C באורך מטר, מתאים לטעינה ולהעברת נתונים. דוגמה למודעת אביזר חשמלי.",
    phone: "",
    photo: "https://images.unsplash.com/photo-1572721546624-05bf65ad7679?auto=format&fit=crop&w=900&h=900&q=85",
    categoryPhoto: sampleProductImage("#f1e4d7", '<path d="M158 352c12-105 93-164 180-115 79 44 14 153 94 174 38 10 69-9 83-42" fill="none" stroke="#293b3c" stroke-width="24" stroke-linecap="round"/><rect x="118" y="316" width="70" height="84" rx="14" fill="#455b5c"/><rect x="103" y="338" width="22" height="40" rx="5" fill="#d5aa72"/><rect x="492" y="334" width="64" height="72" rx="14" fill="#455b5c"/><rect x="545" y="349" width="27" height="42" rx="6" fill="#d5aa72"/>'),
    sample: true,
  },
  {
    id: "sample-item-2",
    title: "סוללת AA",
    type: "batteries",
    category: "electronics",
    price: 8,
    description: "סוללת AA למכשירים ביתיים. תמונת המוצר והמחיר להמחשה.",
    phone: "",
    photo: "https://images.unsplash.com/photo-1591964006776-90b32e88f5ec?auto=format&fit=crop&w=900&h=900&q=85",
    categoryPhoto: sampleProductImage("#e9e9d8", '<g transform="rotate(-13 320 320)"><rect x="183" y="162" width="112" height="315" rx="24" fill="#d4d8c8"/><rect x="183" y="162" width="112" height="48" rx="20" fill="#a8b09f"/><rect x="207" y="146" width="64" height="22" rx="7" fill="#818b7e"/><rect x="345" y="162" width="112" height="315" rx="24" fill="#d4d8c8"/><rect x="345" y="162" width="112" height="48" rx="20" fill="#a8b09f"/><rect x="369" y="146" width="64" height="22" rx="7" fill="#818b7e"/><rect x="202" y="270" width="74" height="96" rx="9" fill="#c56c3b"/><rect x="364" y="270" width="74" height="96" rx="9" fill="#c56c3b"/></g>'),
    sample: true,
  },
  {
    id: "sample-item-3",
    title: "שלט אוניברסלי לטלוויזיה",
    type: "remotes",
    category: "electronics",
    price: 65,
    description: "שלט אוניברסלי לטלוויזיה, עם כפתורי הפעלה, עוצמת קול ובחירת ערוצים. דוגמה למוצר חשמלי.",
    phone: "",
    photo: "https://images.unsplash.com/photo-1776107463916-082a1ed448aa?auto=format&fit=crop&w=900&h=900&q=85",
    categoryPhoto: sampleProductImage("#e4e6ed", '<g transform="rotate(10 320 320)"><rect x="230" y="92" width="180" height="456" rx="76" fill="#252a31"/><circle cx="320" cy="167" r="24" fill="#c85d48"/><circle cx="275" cy="222" r="17" fill="#8496a7"/><circle cx="320" cy="222" r="17" fill="#8496a7"/><circle cx="365" cy="222" r="17" fill="#8496a7"/><circle cx="275" cy="279" r="17" fill="#d0d2d2"/><circle cx="320" cy="279" r="17" fill="#d0d2d2"/><circle cx="365" cy="279" r="17" fill="#d0d2d2"/><circle cx="275" cy="336" r="17" fill="#d0d2d2"/><circle cx="320" cy="336" r="17" fill="#d0d2d2"/><circle cx="365" cy="336" r="17" fill="#d0d2d2"/><circle cx="275" cy="393" r="17" fill="#d0d2d2"/><circle cx="320" cy="393" r="17" fill="#d0d2d2"/><circle cx="365" cy="393" r="17" fill="#d0d2d2"/><rect x="276" y="447" width="88" height="18" rx="9" fill="#8496a7"/></g>'),
    sample: true,
  },
  {
    id: "sample-item-4",
    title: "מטען קיר USB",
    type: "chargers",
    category: "electronics",
    price: 45,
    description: "מטען קיר קומפקטי עם חיבור USB לטעינת מכשירים. תמונת המוצר והמחיר להמחשה.",
    phone: "",
    photo: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=900&h=900&q=85",
    categoryPhoto: sampleProductImage("#e5eee9", '<g transform="rotate(-9 320 320)"><rect x="208" y="178" width="224" height="270" rx="34" fill="#faf8ef"/><rect x="250" y="220" width="140" height="130" rx="20" fill="#d9e1d9"/><rect x="283" y="250" width="74" height="74" rx="14" fill="#fff"/><rect x="248" y="441" width="30" height="100" rx="7" fill="#8a9290"/><rect x="361" y="441" width="30" height="100" rx="7" fill="#8a9290"/><path d="M320 350v55c0 52 73 47 73 6" fill="none" stroke="#455b5c" stroke-width="14" stroke-linecap="round"/><rect x="382" y="392" width="29" height="45" rx="7" fill="#455b5c"/></g>'),
    sample: true,
  },
];

const storageKey = "fixgo-professionals";
const listingsStorageKey = "fixgo-listings";
const sampleProfessionals = [
  {
    id: "sample-1",
    name: "דוד לוי",
    category: "plumbing",
    city: "תל אביב והמרכז",
    phone: "",
    description: "תיקון נזילות, פתיחת סתימות והתקנת ברזים. שירות אדיב והגעה בתיאום.",
    services: ["תיקוני צנרת", "ברזים", "פתיחת סתימות"],
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&h=900&q=85",
    sample: true,
  },
  {
    id: "sample-2",
    name: "מיה כהן",
    category: "painting",
    city: "ירושלים והסביבה",
    phone: "",
    description: "צביעת דירות וחדרים, תיקוני קירות ועבודה נקייה ומדויקת.",
    services: ["צביעת דירות", "תיקוני קיר", "צביעת חדרים"],
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&h=900&q=85",
    sample: true,
  },
  {
    id: "sample-3",
    name: "איתי פרידמן",
    category: "electrical",
    city: "חיפה והקריות",
    phone: "",
    description: "התקנות ותיקוני חשמל לבית, גופי תאורה ושקעים. רישיון בתוקף.",
    services: ["תיקוני חשמל", "גופי תאורה", "שקעים"],
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&h=900&q=85",
    sample: true,
  },
  {
    id: "sample-4",
    name: "נועה אברהם",
    category: "handyman",
    city: "רמת גן וגוש דן",
    phone: "",
    description: "תליית מדפים, הרכבת רהיטים ותיקונים קטנים בבית. מגיעה עם כל הכלים.",
    services: ["הרכבת רהיטים", "תליית מדפים", "תיקונים"],
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&h=900&q=85",
    sample: true,
  },
  {
    id: "sample-5",
    name: "יוסי מזרחי",
    category: "carpentry",
    city: "באר שבע והדרום",
    phone: "",
    description: "תיקוני נגרות בבית, חידוש דלתות, התקנת פרזול ופתרונות אחסון.",
    services: ["תיקוני נגרות", "דלתות", "פרזול"],
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&h=900&q=85",
    sample: true,
  },
  {
    id: "sample-6",
    name: "רוני ישראלי",
    category: "air-conditioning",
    city: "פתח תקווה והסביבה",
    phone: "",
    description: "ניקוי מזגנים, תחזוקה שוטפת ואיתור תקלות לפני הקיץ.",
    services: ["ניקוי מזגנים", "תחזוקה", "איתור תקלות"],
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&h=900&q=85",
    sample: true,
  },
];

const grid = document.querySelector("#professional-grid");
const searchQuery = document.querySelector("#search-query");
const categoryFilter = document.querySelector("#category-filter");
const cityFilter = document.querySelector("#city-filter");
const publishForm = document.querySelector("#publish-form");
const formMessage = document.querySelector("#form-message");
const toast = document.querySelector("#toast");
const listingForm = document.querySelector("#listing-form");
const listingGrid = document.querySelector("#listing-grid");
const productCategoryGrid = document.querySelector("#product-category-grid");
const productListView = document.querySelector("#product-list-view");
const productTypeTitle = document.querySelector("#product-type-title");
const listingMessage = document.querySelector("#listing-message");
const listingPhotoInput = listingForm.elements.photo;
const itemCategoryFilter = document.querySelector("#item-category-filter");
const providerCategoryFilter = document.querySelector("#provider-category-filter");
const contactMethodFilter = document.querySelector("#contact-method-filter");
const viewSwitchButtons = document.querySelectorAll(".view-switch-button");
const detailDialog = document.querySelector("#detail-dialog");
const detailContent = document.querySelector("#detail-content");
const sampleIds = new Set(sampleProfessionals.map((professional) => professional.id));
let contactMethod = contactMethodFilter.value;
let selectedProductType = null;
let toastTimeout;

function loadSavedActiveView() {
  try {
    const savedView = localStorage.getItem(activeViewStorageKey);
    return savedView === "professionals" ? "professionals" : "marketplace";
  } catch (error) {
    console.error("Could not load the saved Jarmas section preference.", error);
    return "marketplace";
  }
}

function saveActiveView(view) {
  try {
    localStorage.setItem(activeViewStorageKey, view);
  } catch (error) {
    console.error("Could not save the Jarmas section preference.", error);
  }
}

function setActiveView(view, persist = true) {
  if (persist) saveActiveView(view);
  document.querySelector("#professionals-hero").hidden = view !== "professionals";
  document.querySelector("#marketplace-hero").hidden = view !== "marketplace";
  for (const button of viewSwitchButtons) {
    const isActive = button.dataset.view === view;
    button.setAttribute("aria-pressed", String(isActive));
  }
  for (const featuredView of document.querySelectorAll("[data-featured-view]")) {
    featuredView.hidden = featuredView.dataset.featuredView !== view;
  }
  document.querySelector("#marketplace").hidden = view !== "marketplace";
  document.querySelector("#professionals").hidden = view !== "professionals";
}

const isProductPage = requestedProductType !== null && Object.hasOwn(productTypes, requestedProductType);
const initialView = isProductPage || requestedListingId
  ? "marketplace"
  : loadSavedActiveView();
setActiveView(initialView, false);

for (const button of viewSwitchButtons) {
  button.addEventListener("click", () => setActiveView(button.dataset.view));
}

for (const link of document.querySelectorAll('a[href="#marketplace"], a[href="#professionals"]')) {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const view = link.hash.slice(1);
    setActiveView(view);
    document.querySelector(`#${view}`).scrollIntoView({ behavior: "smooth" });
  });
}

function isProfessional(value) {
  return value &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    Object.hasOwn(categories, value.category) &&
    typeof value.city === "string" &&
    typeof value.phone === "string" &&
    typeof value.description === "string" &&
    Array.isArray(value.services) &&
    value.services.every((service) => typeof service === "string") &&
    typeof value.photo === "string" &&
    (value.photo.startsWith("data:image/jpeg;base64,") ||
      value.photo.startsWith("https://images.unsplash.com/"));
}

function loadProfessionals() {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === null) return [...sampleProfessionals];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.every(isProfessional)) {
      throw new Error("Saved professional directory has an invalid format.");
    }
    return [...parsed, ...sampleProfessionals.filter((sample) => !parsed.some((entry) => entry.id === sample.id))];
  } catch (error) {
    console.error("Could not load the saved Jarmas directory.", error);
    return [...sampleProfessionals];
  }
}

let professionals = loadProfessionals();

function isListing(value) {
  return value &&
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    value.title.length > 0 &&
    value.title.length <= 70 &&
    (value.type === undefined || Object.hasOwn(productTypes, value.type)) &&
    Object.hasOwn(itemCategories, value.category) &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price > 0 &&
    value.price <= 10000000 &&
    typeof value.phone === "string" &&
    /^0(?:[23489]\d{7}|[57]\d{8})$/.test(value.phone) &&
    typeof value.description === "string" &&
    value.description.length > 0 &&
    value.description.length <= 300 &&
    typeof value.photo === "string" &&
    value.photo.startsWith("data:image/jpeg;base64,");
}

function loadListings() {
  try {
    const saved = localStorage.getItem(listingsStorageKey);
    if (saved === null) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || !parsed.every(isListing)) {
      throw new Error("Saved Jarmas listings have an invalid format.");
    }
    return parsed.map((listing) => ({
      ...listing,
      type: listing.type || "other",
    }));
  } catch (error) {
    console.error("Could not load the saved Jarmas listings.", error);
    return [];
  }
}

let listings = loadListings();
let editingListingId = null;

function saveListings(nextListings) {
  try {
    localStorage.setItem(listingsStorageKey, JSON.stringify(nextListings));
    return true;
  } catch (error) {
    console.error("Could not save Jarmas listings in this browser.", error);
    showListingMessage("לא ניתן לשמור את המוצר בדפדפן הזה. ייתכן שהאחסון מלא; נסו תמונה קטנה יותר.");
    return false;
  }
}

function saveProfessionals(nextProfessionals) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextProfessionals));
    return true;
  } catch (error) {
    console.error("Could not save the Jarmas directory in this browser.", error);
    showFormMessage("לא ניתן לשמור את הפרופיל בדפדפן הזה. ייתכן שהאחסון מלא; נסו תמונה קטנה יותר.");
    return false;
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function getVisibleProfessionals() {
  const query = searchQuery.value.trim().toLocaleLowerCase("he");
  const category = categoryFilter.value;
  const city = cityFilter.value.trim().toLocaleLowerCase("he");
  return professionals.filter((professional) => {
    const searchable = [
      professional.name,
      categories[professional.category],
      professional.city,
      professional.description,
      ...professional.services,
    ].join(" ").toLocaleLowerCase("he");
    return (!query || searchable.includes(query)) &&
      (category === "all" || professional.category === category) &&
      (!city || professional.city.toLocaleLowerCase("he").includes(city));
  });
}

function renderProfessionals() {
  const visible = getVisibleProfessionals();
  grid.innerHTML = visible.map((professional) => {
    const sample = sampleIds.has(professional.id);
    return `
      <article class="professional-card">
        <button class="professional-card-button" type="button" data-professional-id="${escapeHTML(professional.id)}" aria-label="לפרטים על ${escapeHTML(professional.name)}">
          <img class="professional-photo" src="${escapeHTML(professional.photo)}" alt="" loading="lazy" />
          <span class="professional-card-overlay">
            <span class="professional-name">${escapeHTML(professional.name)}${sample ? '<span class="sample-label">דוגמה</span>' : ""}</span>
            <span class="professional-category">${escapeHTML(categories[professional.category])}</span>
            <span class="professional-city"><span aria-hidden="true">⌖</span>${escapeHTML(professional.city)}</span>
          </span>
          <span class="card-open-hint">לפרטים <span aria-hidden="true">↖</span></span>
        </button>
      </article>
    `;
  }).join("");
  document.querySelector("#empty-state").hidden = visible.length > 0;
  document.querySelector("#results-count").textContent = `${visible.length} ${visible.length === 1 ? "בעל/ת מקצוע" : "בעלי ובעלות מקצוע"}`;
}

function openDetail(content) {
  detailContent.innerHTML = content;
  detailDialog.showModal();
}

function showProfessionalDetails(professional) {
  const sample = sampleIds.has(professional.id);
  const contactDetails = getContactDetails(professional.phone);
  const contact = sample
    ? `<button class="contact-button sample-contact" type="button" disabled><span aria-hidden="true">☎</span> פרופיל לדוגמה — ללא טלפון</button>`
    : `<a class="contact-button" href="${escapeHTML(contactDetails.href)}"${contactDetails.external ? ' target="_blank" rel="noopener noreferrer"' : ""}><span aria-hidden="true">☎</span> ${contactDetails.label} ל-${escapeHTML(professional.name)}</a>`;
  openDetail(`
    <div class="detail-layout">
      <img class="detail-image" src="${escapeHTML(professional.photo)}" alt="תמונת פרופיל של ${escapeHTML(professional.name)}" />
      <div class="detail-copy">
        <span class="eyebrow">${escapeHTML(categories[professional.category])}</span>
        <h2 id="detail-title">${escapeHTML(professional.name)}</h2>
        <p class="detail-location"><span aria-hidden="true">⌖</span>${escapeHTML(professional.city)}</p>
        <p class="detail-description">${escapeHTML(professional.description)}</p>
        <div class="card-services">${professional.services.map((service) => `<span class="service-tag">${escapeHTML(service)}</span>`).join("")}</div>
        ${contact}
      </div>
    </div>
  `);
}

function showListingDetails(listing) {
  let contact;
  if (listing.sample) {
    contact = `<button class="contact-button sample-contact" type="button" disabled><span aria-hidden="true">☎</span> מודעת דוגמה — אין פרטי מוכר</button>`;
  } else {
    const contactDetails = getContactDetails(listing.phone);
    contact = `<a class="contact-button" href="${escapeHTML(contactDetails.href)}"${contactDetails.external ? ' target="_blank" rel="noopener noreferrer"' : ""}><span aria-hidden="true">☎</span> ${contactDetails.label} עם המוכר</a>`;
  }
  openDetail(`
    <div class="detail-layout">
      <img class="detail-image" src="${escapeHTML(listing.photo)}" alt="תמונה של ${escapeHTML(listing.title)}" />
      <div class="detail-copy">
        <span class="eyebrow">${escapeHTML(productTypes[listing.type] || itemCategories[listing.category])}${listing.sample ? " · דוגמה" : ""}</span>
        <h2 id="detail-title">${escapeHTML(listing.title)}</h2>
        <strong class="detail-price">${new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(listing.price)}</strong>
        <p class="detail-description">${escapeHTML(listing.description)}</p>
        ${contact}
      </div>
    </div>
  `);
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-professional-id]");
  if (!button) return;
  const professional = professionals.find((entry) => entry.id === button.dataset.professionalId);
  if (professional) showProfessionalDetails(professional);
});

document.querySelector(".detail-close").addEventListener("click", () => detailDialog.close());
detailDialog.addEventListener("click", (event) => {
  if (event.target === detailDialog) detailDialog.close();
});

function showFormMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("success", isSuccess);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function showListingMessage(message, isSuccess = false) {
  listingMessage.textContent = message;
  listingMessage.classList.toggle("success", isSuccess);
}

function getContactDetails(phone) {
  if (contactMethod === "whatsapp") {
    const internationalPhone = phone.replace(/\D/g, "").replace(/^0/, "972");
    return { href: `https://wa.me/${internationalPhone}`, label: "WhatsApp", external: true };
  }
  if (contactMethod === "sms") {
    return { href: `sms:${phone}`, label: "שליחת SMS", external: false };
  }
  return { href: `tel:${phone}`, label: "התקשרו", external: false };
}

function getVisibleListings() {
  if (!selectedProductType) return [];
  return [...listings, ...sampleListings].filter((listing) => listing.type === selectedProductType);
}

function renderProductCategories() {
  const allListings = [...listings, ...sampleListings];
  productCategoryGrid.innerHTML = Object.entries(productTypes).map(([type, label]) => {
    const products = allListings.filter((listing) => listing.type === type);
    if (products.length === 0) return "";
    const artwork = sampleListings.find((listing) => listing.type === type)?.categoryPhoto || products[0].photo;
    return `
      <article class="product-category-card">
        <a class="product-category-button" href="index.html?productType=${type}" aria-label="הצגת ${escapeHTML(label)} — ${products.length} מוצרים">
          <img class="product-category-photo" src="${escapeHTML(artwork)}" alt="" loading="lazy" />
          <span class="product-category-overlay">
            <span class="product-category-title">${escapeHTML(label)}</span>
            <span class="product-category-count">${products.length} ${products.length === 1 ? "מוצר" : "מוצרים"}</span>
          </span>
        </a>
      </article>
    `;
  }).join("");
}

function showProductType(type) {
  if (!Object.hasOwn(productTypes, type)) return;
  selectedProductType = type;
  itemCategoryFilter.value = type;
  productTypeTitle.textContent = productTypes[type];
  productCategoryGrid.hidden = true;
  productListView.hidden = false;
  renderListings();
}

function showProductCategories() {
  selectedProductType = null;
  itemCategoryFilter.value = "all";
  productCategoryGrid.hidden = false;
  productListView.hidden = true;
  renderProductCategories();
  renderListings();
}

function renderListings() {
  const visibleListings = getVisibleListings();
  listingGrid.innerHTML = visibleListings.map((listing) => `
    <article class="listing-card">
      <button class="listing-open-button" type="button" data-listing-open="${escapeHTML(listing.id)}" aria-label="לפרטים על ${escapeHTML(listing.title)}">
        <img class="listing-photo" src="${escapeHTML(listing.photo)}" alt="" loading="lazy" />
        <span class="listing-card-overlay">
          ${listing.sample ? '<span class="listing-sample-label">דוגמה</span>' : ""}
          <span class="listing-card-title">${escapeHTML(listing.title)}</span>
          <strong>${new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(listing.price)}</strong>
          <span class="listing-category">${escapeHTML(productTypes[listing.type] || itemCategories[listing.category])}</span>
        </span>
        <span class="card-open-hint">לפרטים <span aria-hidden="true">↖</span></span>
      </button>
      ${listing.sample ? "" : `<div class="listing-actions">
        <button type="button" class="text-button" data-listing-action="edit" data-listing-id="${escapeHTML(listing.id)}">עריכת מודעה</button>
        <button type="button" class="text-button listing-delete" data-listing-action="delete" data-listing-id="${escapeHTML(listing.id)}">מחיקת מודעה</button>
      </div>`}
    </article>
  `).join("");
  const emptyState = document.querySelector("#listing-empty-state");
  emptyState.hidden = visibleListings.length > 0;
  document.querySelector("#listing-count").textContent = `${visibleListings.length} ${visibleListings.length === 1 ? "מוצר" : "מוצרים"}`;
}

function resetListingForm() {
  listingForm.reset();
  editingListingId = null;
  listingPhotoInput.required = true;
  document.querySelector("#listing-form-title").textContent = "פרסום מוצר";
  document.querySelector("#listing-submit").innerHTML = 'פרסום המוצר <span aria-hidden="true">←</span>';
  document.querySelector("#cancel-listing-edit").hidden = true;
  showListingMessage("");
}

function beginListingEdit(listing) {
  editingListingId = listing.id;
  listingForm.elements.title.value = listing.title;
  listingForm.elements.type.value = listing.type || "other";
  listingForm.elements.price.value = String(listing.price);
  listingForm.elements.phone.value = listing.phone;
  listingForm.elements.description.value = listing.description;
  listingPhotoInput.value = "";
  listingPhotoInput.required = false;
  document.querySelector("#listing-form-title").textContent = "עריכת מוצר";
  document.querySelector("#listing-submit").innerHTML = 'שמירת שינויים <span aria-hidden="true">←</span>';
  document.querySelector("#cancel-listing-edit").hidden = false;
  showListingMessage("אפשר לבחור תמונה חדשה או להשאיר את התמונה הקיימת.");
  listingForm.scrollIntoView({ behavior: "smooth", block: "center" });
  listingForm.elements.title.focus();
}

async function optimizePhoto(file) {
  if (!file || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("יש לבחור תמונת JPEG, PNG או WebP.");
  }
  if (file.size > 8 * 1024 * 1024) {
    throw new Error("גודל התמונה חייב להיות עד 8MB.");
  }
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 600 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("לא ניתן להכין את התמונה בדפדפן הזה.");
  }
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.78);
}

listingGrid.addEventListener("click", (event) => {
  const actionButton = event.target.closest("button[data-listing-action]");
  if (!actionButton) {
    const openButton = event.target.closest("[data-listing-open]");
    if (!openButton) return;
    const listing = [...listings, ...sampleListings].find((entry) => entry.id === openButton.dataset.listingOpen);
    if (listing) showListingDetails(listing);
    return;
  }
  const listing = listings.find((entry) => entry.id === actionButton.dataset.listingId);
  if (!listing) return;

  if (actionButton.dataset.listingAction === "edit") {
    window.location.href = `index.html?editListing=${encodeURIComponent(listing.id)}#marketplace`;
    return;
  }

  if (actionButton.dataset.listingAction === "delete" && window.confirm(`למחוק את המודעה "${listing.title}"?`)) {
    const nextListings = listings.filter((entry) => entry.id !== listing.id);
    if (!saveListings(nextListings)) return;
    listings = nextListings;
    if (editingListingId === listing.id) resetListingForm();
    renderListings();
    renderProductCategories();
    showToast("המודעה נמחקה.");
  }
});

listingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(listingForm);
  const title = String(data.get("title") || "").trim();
  const type = String(data.get("type") || "");
  const price = Number(data.get("price"));
  const phone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
  const description = String(data.get("description") || "").trim();
  const photoFile = listingPhotoInput.files[0];
  const previousListing = listings.find((listing) => listing.id === editingListingId);
  if (!title || title.length > 70 || !Object.hasOwn(productTypes, type) ||
      !Number.isFinite(price) || price <= 0 || price > 10000000 ||
      !/^0(?:[23489]\d{7}|[57]\d{8})$/.test(phone) || !description || description.length > 300 ||
      (!photoFile && !previousListing)) {
    showListingMessage("בדקו את הפרטים, המחיר, מספר הטלפון ותמונת המוצר.");
    return;
  }

  const submitButton = document.querySelector("#listing-submit");
  submitButton.disabled = true;
  try {
    const photo = photoFile ? await optimizePhoto(photoFile) : previousListing.photo;
    const listing = {
      id: previousListing?.id || `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      type,
      category: "electronics",
      price,
      phone,
      description,
      photo,
    };
    const nextListings = previousListing
      ? listings.map((entry) => entry.id === previousListing.id ? listing : entry)
      : [listing, ...listings];
    if (!saveListings(nextListings)) return;
    listings = nextListings;
    resetListingForm();
    window.location.href = `index.html?productType=${type}`;
  } catch (error) {
    console.error("Could not publish the Jarmas product listing.", error);
    showListingMessage(error instanceof Error ? error.message : "לא ניתן לשמור את המודעה.");
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#cancel-listing-edit").addEventListener("click", resetListingForm);

itemCategoryFilter.addEventListener("change", () => {
  setActiveView("marketplace");
  if (itemCategoryFilter.value === "all") {
    showProductCategories();
  } else {
    window.location.href = `index.html?productType=${itemCategoryFilter.value}`;
  }
  document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
});

providerCategoryFilter.addEventListener("change", () => {
  categoryFilter.value = providerCategoryFilter.value;
  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === categoryFilter.value);
  });
  renderProfessionals();
  setActiveView("professionals");
  document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
});

contactMethodFilter.addEventListener("change", () => {
  contactMethod = contactMethodFilter.value;
  renderListings();
  renderProfessionals();
});

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProfessionals();
  setActiveView("professionals");
  document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
});

for (const input of [searchQuery, cityFilter]) {
  input.addEventListener("input", renderProfessionals);
}

categoryFilter.addEventListener("change", () => {
  providerCategoryFilter.value = categoryFilter.value;
  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === categoryFilter.value);
  });
  renderProfessionals();
  setActiveView("professionals");
  document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".category-chip").forEach((button) => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.category;
    providerCategoryFilter.value = button.dataset.category;
    document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
    renderProfessionals();
    setActiveView("professionals");
    document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelector("#clear-search").addEventListener("click", () => {
  searchQuery.value = "";
  cityFilter.value = "";
  categoryFilter.value = "all";
  providerCategoryFilter.value = "all";
  document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "all"));
  renderProfessionals();
  setActiveView("professionals");
  document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
});

publishForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(publishForm);
  const name = String(data.get("name") || "").trim();
  const category = String(data.get("category") || "");
  const city = String(data.get("city") || "").trim();
  const phone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
  const description = String(data.get("description") || "").trim();
  const photoFile = publishForm.elements.photo.files[0];
  if (!name || name.length > 60 || !Object.hasOwn(categories, category) ||
      !city || city.length > 50 || !/^0(?:[23489]\d{7}|[57]\d{8})$/.test(phone) ||
      !description || description.length > 240) {
    showFormMessage("בדקו את הפרטים ואת מספר הטלפון הישראלי.");
    return;
  }
  const submitButton = publishForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const photo = await optimizePhoto(photoFile);
    const professional = {
      id: `pro-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name,
      category,
      city,
      phone,
      description,
      services: [categories[category]],
      photo,
    };
    const nextProfessionals = [professional, ...professionals];
    if (!saveProfessionals(nextProfessionals)) return;
    professionals = nextProfessionals;
    publishForm.reset();
    showFormMessage("הפרופיל פורסם ונשמר בדפדפן הזה.", true);
    showToast("הפרופיל שלכם נוסף לרשימת בעלי המקצוע.");
    renderProfessionals();
    setActiveView("professionals");
    document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    console.error("Could not publish the Jarmas profile photo.", error);
    showFormMessage(error instanceof Error ? error.message : "לא ניתן לפרסם את הפרופיל.");
  } finally {
    submitButton.disabled = false;
  }
});

renderProfessionals();
if (requestedProductType && Object.hasOwn(productTypes, requestedProductType)) {
  showProductType(requestedProductType);
} else {
  showProductCategories();
}
if (requestedListingId) {
  const listingToEdit = listings.find((listing) => listing.id === requestedListingId);
  if (!listingToEdit) {
    showListingMessage("לא ניתן למצוא את המודעה לעריכה.");
  } else {
    setActiveView("marketplace");
    beginListingEdit(listingToEdit);
  }
}
