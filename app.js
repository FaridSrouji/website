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

const sampleProductImage = (background, drawing) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><rect width="640" height="640" fill="${background}"/>${drawing}</svg>`)}`;

const sampleListings = [
  {
    id: "sample-item-1",
    title: "כבל Anker USB-C 3 מטר",
    type: "cables",
    category: "electronics",
    price: 39,
    description: "כבל USB-C braided באורך 3 מטר, תומך בטעינה מהירה ובהעברת נתונים. מותאם למכשירי אנדרואיד.",
    phone: "",
    categoryPhoto: sampleProductImage("#f1e4d7", '<path d="M158 352c12-105 93-164 180-115 79 44 14 153 94 174 38 10 69-9 83-42" fill="none" stroke="#293b3c" stroke-width="24" stroke-linecap="round"/><rect x="118" y="316" width="70" height="84" rx="14" fill="#455b5c"/><rect x="103" y="338" width="22" height="40" rx="5" fill="#d5aa72"/><rect x="492" y="334" width="64" height="72" rx="14" fill="#455b5c"/><rect x="545" y="349" width="27" height="42" rx="6" fill="#d5aa72"/>'),
    sample: true,
  },
  {
    id: "sample-item-1b",
    title: "כבל Lightning לפלאפון",
    type: "cables",
    category: "electronics",
    price: 49,
    description: "כבל Lightning עם חיבור יציב לטעינה וסנכרון. אורך 1 מטר, מתאים לאייפון ולשימוש יומיומי.",
    phone: "",
    categoryPhoto: sampleProductImage("#f1e4d7", '<path d="M158 352c12-105 93-164 180-115 79 44 14 153 94 174 38 10 69-9 83-42" fill="none" stroke="#293b3c" stroke-width="24" stroke-linecap="round"/>'),
    sample: true,
  },
  {
    id: "sample-item-1c",
    title: "כבל HDMI 4K",
    type: "cables",
    category: "electronics",
    price: 59,
    description: "כבל HDMI גרסה 2.0 באורך 2 מטר לתמונת 4K ו־HDR בין טלוויזיה, מחשב או קונסולת משחק.",
    phone: "",
    categoryPhoto: sampleProductImage("#eee7e0", '<path d="M180 250c35-60 85-60 120 0l40 70c35 60 85 60 120 0" fill="none" stroke="#293b3c" stroke-width="25" stroke-linecap="round"/><path d="M178 250h-48v-58h48zm302 70h48v58h-48z" fill="#455b5c"/><path d="M142 205h24m-24 17h24m-24 17h24m338 71h24m-24 17h24m-24 17h24" stroke="#d5aa72" stroke-width="5"/>'),
    sample: true,
  },
  {
    id: "sample-item-2",
    title: "סוללות Energizer AA — חבילה",
    type: "batteries",
    category: "electronics",
    price: 32,
    description: "חבילת 8 סוללות Energizer AA למגוון מכשירים ביתיים: שלטים, שעונים, משחקים ופנסים.",
    phone: "",
    categoryPhoto: sampleProductImage("#e9e9d8", '<g transform="rotate(-13 320 320)"><rect x="183" y="162" width="112" height="315" rx="24" fill="#d4d8c8"/><rect x="183" y="162" width="112" height="48" rx="20" fill="#a8b09f"/><rect x="207" y="146" width="64" height="22" rx="7" fill="#818b7e"/><rect x="345" y="162" width="112" height="315" rx="24" fill="#d4d8c8"/><rect x="345" y="162" width="112" height="48" rx="20" fill="#a8b09f"/><rect x="369" y="146" width="64" height="22" rx="7" fill="#818b7e"/><rect x="202" y="270" width="74" height="96" rx="9" fill="#c56c3b"/><rect x="364" y="270" width="74" height="96" rx="9" fill="#c56c3b"/></g>'),
    sample: true,
  },
  {
    id: "sample-item-2b",
    title: "סוללות GP CR2032",
    type: "batteries",
    category: "electronics",
    price: 25,
    description: "חבילת 5 סוללות ליתיום 2032 למשקלים, שעונים, שלטים ושלטי רכב.",
    phone: "",
    categoryPhoto: sampleProductImage("#e9e9d8", '<g><circle cx="320" cy="320" r="155" fill="#c56c3b"/><circle cx="320" cy="320" r="105" fill="#f1eadc"/><text x="320" y="340" text-anchor="middle" font-size="54" fill="#455b5c">CR2032</text></g>'),
    sample: true,
  },
  {
    id: "sample-item-2c",
    title: "סוללות Panasonic AAA",
    type: "batteries",
    category: "electronics",
    price: 28,
    description: "חבילת 8 סוללות AAA אלקליין, מתאימות לשלטים, עכברים אלחוטיים ומכשירי בית.",
    phone: "",
    categoryPhoto: sampleProductImage("#e9e9d8", '<g><rect x="155" y="220" width="330" height="200" rx="28" fill="#faf8ef"/><text x="320" y="335" text-anchor="middle" font-size="70" fill="#455b5c">AAA</text></g>'),
    sample: true,
  },
  {
    id: "sample-item-3",
    title: "שלט אוניברסלי לטלוויזיה Samsung/LG",
    type: "remotes",
    category: "electronics",
    price: 69,
    description: "שלט אוניברסלי חדש לטלוויזיות Samsung ו-LG, כולל כפתורי Smart TV, מקורות וערוצים.",
    phone: "",
    categoryPhoto: sampleProductImage("#eee9e4", '<g transform="rotate(10 320 320)"><rect x="230" y="92" width="180" height="456" rx="76" fill="#252a31"/><circle cx="320" cy="167" r="24" fill="#c85d48"/><circle cx="275" cy="222" r="17" fill="#8496a7"/><circle cx="320" cy="222" r="17" fill="#8496a7"/><circle cx="365" cy="222" r="17" fill="#8496a7"/><circle cx="275" cy="279" r="17" fill="#d0d2d2"/><circle cx="320" cy="279" r="17" fill="#d0d2d2"/><circle cx="365" cy="279" r="17" fill="#d0d2d2"/><circle cx="275" cy="336" r="17" fill="#d0d2d2"/><circle cx="320" cy="336" r="17" fill="#d0d2d2"/><circle cx="365" cy="336" r="17" fill="#d0d2d2"/><circle cx="275" cy="393" r="17" fill="#d0d2d2"/><circle cx="320" cy="393" r="17" fill="#d0d2d2"/><circle cx="365" cy="393" r="17" fill="#d0d2d2"/><rect x="276" y="447" width="88" height="18" rx="9" fill="#8496a7"/></g>'),
    sample: true,
  },
  {
    id: "sample-item-3b",
    title: "שלט מקורי למזגן אלקטרה",
    type: "remotes",
    category: "electronics",
    price: 89,
    description: "שלט חלופי למזגן אלקטרה, כולל מצב Auto, קירור, חימום ומהירות מאוורר.",
    phone: "",
    categoryPhoto: sampleProductImage("#f0eee8", '<rect x="235" y="85" width="170" height="470" rx="56" fill="#fdfdf8" stroke="#455b5c" stroke-width="18"/><rect x="270" y="145" width="100" height="70" rx="8" fill="#b7cbd0"/>'),
    sample: true,
  },
  {
    id: "sample-item-3c",
    title: "שלט לטלוויזיה חכמה + תצוגה",
    type: "remotes",
    category: "electronics",
    price: 129,
    description: "שלט חלופי לתלויזיות חכמות עם עכבר קטן, מקלדת קלט ותקשורת אינפרא־אדום.",
    phone: "",
    categoryPhoto: sampleProductImage("#eee9e4", '<g><rect x="230" y="92" width="180" height="456" rx="76" fill="#252a31"/><rect x="270" y="132" width="100" height="55" rx="8" fill="#b7cbd0"/><rect x="278" y="205" width="84" height="58" rx="13" fill="#414952"/><circle cx="320" cy="234" r="12" fill="#8496a7"/><g fill="#d0d2d2"><rect x="262" y="290" width="35" height="17" rx="7"/><rect x="303" y="290" width="35" height="17" rx="7"/><rect x="344" y="290" width="35" height="17" rx="7"/><rect x="262" y="318" width="35" height="17" rx="7"/><rect x="303" y="318" width="35" height="17" rx="7"/><rect x="344" y="318" width="35" height="17" rx="7"/><rect x="262" y="346" width="35" height="17" rx="7"/><rect x="303" y="346" width="35" height="17" rx="7"/><rect x="344" y="346" width="35" height="17" rx="7"/><rect x="280" y="388" width="80" height="18" rx="9"/></g></g>'),
    sample: true,
  },
  {
    id: "sample-item-4",
    title: "מטען קיר Samsung 25W",
    type: "chargers",
    category: "electronics",
    price: 79,
    description: "מטען קיר 25W עם טעינה מהירה ומוצא USB-C. מתאים לסמסונג ולמכשירים תואמים.",
    phone: "",
    categoryPhoto: sampleProductImage("#f0ece5", '<g transform="rotate(-9 320 320)"><rect x="208" y="178" width="224" height="270" rx="34" fill="#faf8ef"/><rect x="250" y="220" width="140" height="130" rx="20" fill="#d9e1d9"/><rect x="283" y="250" width="74" height="74" rx="14" fill="#fff"/><rect x="248" y="441" width="30" height="100" rx="7" fill="#8a9290"/><rect x="361" y="441" width="30" height="100" rx="7" fill="#8a9290"/><path d="M320 350v55c0 52 73 47 73 6" fill="none" stroke="#455b5c" stroke-width="14" stroke-linecap="round"/><rect x="382" y="392" width="29" height="45" rx="7" fill="#455b5c"/></g>'),
    sample: true,
  },
  {
    id: "sample-item-4b",
    title: "מטען לרכב 36W",
    type: "chargers",
    category: "electronics",
    price: 55,
    description: "מטען לרכב עם שני חיבורים USB-C ו-USB-A לטעינת שני מכשירים בו־זמנית.",
    phone: "",
    categoryPhoto: sampleProductImage("#f0ece5", '<rect x="190" y="205" width="260" height="240" rx="38" fill="#293b3c"/><rect x="230" y="250" width="180" height="150" rx="22" fill="#faf8ef"/>'),
    sample: true,
  },
  {
    id: "sample-item-4c",
    title: "מטען אלחוטי MagSafe",
    type: "chargers",
    category: "electronics",
    price: 119,
    description: "משטח טעינה אלחוטי מגנטי לאייפון בקצב 15W, עם פלט USB-C וממשק שולחני קומפקטי.",
    phone: "",
    categoryPhoto: sampleProductImage("#f0ece5", '<circle cx="320" cy="320" r="180" fill="#faf8ef" stroke="#455b5c" stroke-width="24"/><circle cx="320" cy="320" r="115" fill="#dce5df"/>'),
    sample: true,
  },
  {
    id: "sample-item-5",
    title: "ספק כוח Universal 12V",
    type: "other",
    category: "electronics",
    price: 69,
    description: "מתאם חשמל 12V במתח משתנה עם ראשי מתאמים למצלמות, פסי לד ומכשירי בית.",
    phone: "",
    categoryPhoto: sampleProductImage("#eadfd5", '<rect x="190" y="200" width="260" height="230" rx="30" fill="#455b5c"/><path d="M320 430v78" stroke="#455b5c" stroke-width="22"/>'),
    sample: true,
  },
  {
    id: "sample-item-5b",
    title: "מפצל USB לניהול שולחן",
    type: "other",
    category: "electronics",
    price: 39,
    description: "מפצל USB 4 יציאות לשולחן עבודה, מתאים לעכברים, מקלדות, כוננים ודיסקים ניידים.",
    phone: "",
    categoryPhoto: sampleProductImage("#e9e2da", '<rect x="130" y="250" width="380" height="140" rx="30" fill="#455b5c"/><g fill="#d5aa72"><rect x="170" y="310" width="40" height="20"/><rect x="250" y="310" width="40" height="20"/><rect x="330" y="310" width="40" height="20"/><rect x="410" y="310" width="40" height="20"/></g>'),
    sample: true,
  },
  {
    id: "sample-item-5c",
    title: "מגבר להארכת טווח Wi-Fi",
    type: "other",
    category: "electronics",
    price: 149,
    description: "מגבר אות לבית לסיוע במתים עם קליטה חלשה, עם התקנה פשוטה באמצעות אפליקציה.",
    phone: "",
    categoryPhoto: sampleProductImage("#e9e2da", '<rect x="210" y="260" width="220" height="160" rx="24" fill="#faf8ef"/><circle cx="320" cy="340" r="35" fill="#455b5c"/><path d="M250 230c45-45 95-45 140 0M220 190c70-70 130-70 200 0" fill="none" stroke="#455b5c" stroke-width="18"/>'),
    sample: true,
  },
].map((listing) => ({ ...listing, photo: listing.categoryPhoto }));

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
    demoRating: 4.8,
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
    demoRating: 4.6,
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
    demoRating: 4.9,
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
    demoRating: 4.7,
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
    demoRating: 4.5,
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
    demoRating: 4.8,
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

function setActiveView(view) {
  document.querySelector("#professionals-hero").hidden = view !== "professionals";
  document.querySelector("#marketplace-hero").hidden = view !== "marketplace";
  for (const button of viewSwitchButtons) {
    const isActive = button.dataset.view === view;
    button.setAttribute("aria-pressed", String(isActive));
  }
  for (const featuredView of document.querySelectorAll("[data-featured-view]")) {
    featuredView.hidden = featuredView.dataset.featuredView !== view;
  }
  for (const section of document.querySelectorAll("[data-view-section]")) {
    section.hidden = section.dataset.viewSection !== view;
  }
  document.querySelector("#marketplace").hidden = view !== "marketplace";
  document.querySelector("#professionals").hidden = view !== "professionals";
}

const isProductPage = requestedProductType !== null && Object.hasOwn(productTypes, requestedProductType);
const initialView = isProductPage || requestedListingId
  ? "marketplace"
  : "professionals";
setActiveView(initialView);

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

document.querySelector('a[href="#how-it-works"]').addEventListener("click", (event) => {
  event.preventDefault();
  setActiveView("marketplace");
  document.querySelector("#how-it-works").scrollIntoView({ behavior: "smooth" });
});

let professionals = [...sampleProfessionals];

let listings = [];
let editingListingId = null;
let catalogContext = window.JARMAS_CATALOG?.getContext() || {
  configured: false,
  ready: false,
  userId: null,
  isProfessional: false,
  isAdmin: false,
};
let ownProfessionalProfile = null;
let catalogLoaded = false;
const cartStorageKey = "fixgo-cart";
let cart = loadCart();

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(cartStorageKey) || "[]");
    return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === "string" && Number.isInteger(item.quantity) && item.quantity > 0) : [];
  } catch (error) {
    console.error("Could not load the Jarmas shopping cart.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch (error) {
    console.error("Could not save the Jarmas shopping cart.", error);
  }
  updateCartCount();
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
    const demoRating = sample ? professional.demoRating : null;
    const roundedDemoRating = Number.isFinite(demoRating) ? Math.round(demoRating) : 0;
    const initialRating = Number.isFinite(demoRating)
      ? `<span class="rating-stars" aria-label="דירוג הדגמה: ${demoRating} מתוך 5">${"★".repeat(roundedDemoRating)}${"☆".repeat(5 - roundedDemoRating)}</span><strong>${demoRating.toFixed(1)} / 5</strong><span class="rating-demo-label">דוגמה</span>`
      : '<span class="rating-stars" aria-label="אין דירוגים">☆☆☆☆☆</span><strong>ללא דירוגים</strong>';
    return `
      <article class="professional-card">
        <button class="professional-card-button" type="button" data-professional-id="${escapeHTML(professional.id)}" aria-label="לפרטים על ${escapeHTML(professional.name)}">
          <img class="professional-photo" src="${escapeHTML(professional.photo)}" alt="" loading="lazy" />
          <span class="card-rating-badge" data-rating-summary data-rating-target-type="professional" data-rating-target-id="${escapeHTML(professional.id)}" data-demo-rating="${Number.isFinite(demoRating) ? demoRating : ""}">
            ${initialRating}
          </span>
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
  window.dispatchEvent(new CustomEvent("jarmas:ratings-render"));
  document.querySelector("#empty-state").hidden = visible.length > 0;
  document.querySelector("#results-count").textContent = `${visible.length} ${visible.length === 1 ? "בעל/ת מקצוע" : "בעלי ובעלות מקצוע"}`;
}

function openDetail(content) {
  detailContent.innerHTML = content;
  detailDialog.showModal();
  window.dispatchEvent(new CustomEvent("jarmas:details-opened"));
}

function ratingPanel(targetType, targetId, demoRating = null) {
  const hasDemoRating = Number.isFinite(demoRating);
  const roundedRating = hasDemoRating ? Math.round(demoRating) : 0;
  const summary = hasDemoRating
    ? `<span class="rating-stars" aria-label="דירוג הדגמה: ${demoRating} מתוך 5">${"★".repeat(roundedRating)}${"☆".repeat(5 - roundedRating)}</span><strong>${demoRating.toFixed(1)} / 5</strong><span class="rating-demo-label">דוגמה בלבד</span>`
    : '<span class="rating-stars" aria-label="אין דירוגים">☆☆☆☆☆</span><strong>דירוגים יוצגו לאחר חיבור</strong>';
  return `
    <section class="rating-panel" data-rating-panel data-rating-target-type="${escapeHTML(targetType)}" data-rating-target-id="${escapeHTML(targetId)}">
      <h3>דירוג לקוחות</h3>
      <div class="rating-summary" data-rating-summary data-rating-target-type="${escapeHTML(targetType)}" data-rating-target-id="${escapeHTML(targetId)}" data-demo-rating="${hasDemoRating ? demoRating : ""}">
        ${summary}
      </div>
      <div class="rating-form-slot" data-rating-form-slot></div>
    </section>
  `;
}

function showProfessionalDetails(professional) {
  const sample = sampleIds.has(professional.id);
  const canManage = !sample &&
    catalogContext.isProfessional &&
    professional.ownerId === catalogContext.userId;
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
        ${ratingPanel("professional", professional.id, sample ? professional.demoRating : null)}
        ${contact}
        ${canManage ? `
          <div class="profile-management-actions">
            <button class="text-button" type="button" data-profile-action="edit" data-profile-id="${escapeHTML(professional.id)}">עריכת הפרופיל</button>
            <button class="text-button listing-delete" type="button" data-profile-action="delete" data-profile-id="${escapeHTML(professional.id)}">הסרת הפרופיל</button>
          </div>
        ` : ""}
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
        ${ratingPanel("product", listing.id)}
        <button class="detail-cart-button" type="button" data-add-to-cart="${escapeHTML(listing.id)}"><span aria-hidden="true">🛒</span> הוספה לעגלה</button>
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
detailContent.addEventListener("click", async (event) => {
  const action = event.target.closest("[data-profile-action]");
  if (!action) return;
  const profile = professionals.find((entry) => entry.id === action.dataset.profileId) ||
    ownProfessionalProfile;
  if (action.dataset.profileAction === "edit" && profile?.ownerId === catalogContext.userId) {
    fillProfessionalForm(profile);
    detailDialog.close();
    publishForm.scrollIntoView({ behavior: "smooth", block: "center" });
    publishForm.elements.name.focus();
    return;
  }
  if (
    action.dataset.profileAction === "delete" &&
    profile?.ownerId === catalogContext.userId &&
    window.confirm("להסיר את פרופיל בעל/ת המקצוע מהאתר?")
  ) {
    try {
      await window.JARMAS_CATALOG.deleteProfessional(profile.id);
      detailDialog.close();
      clearProfessionalForm();
      showFormMessage("הפרופיל הוסר מהאתר.", true);
    } catch (error) {
      console.error("Could not remove the Jarmas professional profile.", error);
      showFormMessage(error instanceof Error ? error.message : "לא ניתן להסיר את הפרופיל.");
    }
  }
});

function showFormMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("success", isSuccess);
}

function fillProfessionalForm(profile) {
  ownProfessionalProfile = profile;
  publishForm.elements.name.value = profile.name;
  publishForm.elements.category.value = profile.category;
  publishForm.elements.city.value = profile.city;
  publishForm.elements.phone.value = profile.phone;
  publishForm.elements.description.value = profile.description;
  publishForm.elements.photo.value = "";
  publishForm.elements.photo.required = false;
  publishForm.querySelector("h3").textContent = "עדכון פרופיל בעל מקצוע";
  publishForm.querySelector('button[type="submit"]').textContent = "שמירת שינויים";
  showFormMessage("הפרופיל שלכם נטען. עדכנו את הפרטים ושמרו.");
}

function clearProfessionalForm() {
  ownProfessionalProfile = null;
  publishForm.reset();
  publishForm.elements.photo.required = true;
  publishForm.querySelector("h3").textContent = "פרסום בעל מקצוע";
  publishForm.querySelector('button[type="submit"]').textContent = "יצירת פרופיל";
}

function updateCatalogPermissions(context) {
  if (context) catalogContext = context;
  const canManageItems = catalogContext.ready && catalogContext.isAdmin;
  const canManageProfile = catalogContext.ready && catalogContext.isProfessional;
  listingForm.hidden = !canManageItems;
  document.querySelector("#product-admin-required").hidden = canManageItems;
  publishForm.hidden = !canManageProfile;
  document.querySelector("#professional-account-required").hidden = canManageProfile;

  if (!catalogContext.configured) {
    document.querySelector("#product-admin-required p").textContent =
      "ניהול מוצרים יתאפשר לאחר חיבור Supabase והתחברות מנהל האתר.";
    document.querySelector("#professional-account-required p").textContent =
      "יצירה וניהול של פרופיל יתאפשרו לאחר חיבור Supabase והרשמה לחשבון בעל/ת מקצוע.";
  } else if (catalogContext.ready && catalogContext.isProfessional && !ownProfessionalProfile) {
    document.querySelector("#professional-account-required p").textContent =
      "התחברו עם חשבון בעל/ת מקצוע כדי ליצור ולנהל את הפרופיל שלכם.";
  } else if (catalogContext.ready && !catalogContext.isProfessional) {
    document.querySelector("#professional-account-required p").textContent =
      "כדי ליצור או לנהל פרופיל, התחברו לחשבון בעל/ת מקצוע.";
  }
  renderProfessionals();
  renderListings();
  if (canManageItems && catalogLoaded && requestedListingId) {
    const listing = listings.find((entry) => entry.id === requestedListingId);
    if (listing && editingListingId !== listing.id) beginListingEdit(listing);
  }
}

window.addEventListener("jarmas:auth", (event) => {
  const previousUserId = catalogContext.userId;
  updateCatalogPermissions(event.detail);
  if (previousUserId !== catalogContext.userId) {
    clearProfessionalForm();
  }
  const profile = professionals.find((entry) => entry.ownerId === catalogContext.userId);
  if (profile && catalogContext.isProfessional) fillProfessionalForm(profile);
});

window.addEventListener("jarmas:catalog-loaded", (event) => {
  catalogLoaded = true;
  listings = event.detail.listings;
  professionals = [
    ...event.detail.professionals,
    ...sampleProfessionals.filter((sample) =>
      !event.detail.professionals.some((entry) => entry.id === sample.id)
    ),
  ];
  const profile = professionals.find((entry) => entry.ownerId === catalogContext.userId);
  if (profile && catalogContext.isProfessional) fillProfessionalForm(profile);
  else clearProfessionalForm();
  renderProfessionals();
  renderListings();
  if (requestedListingId) {
    const listingToEdit = listings.find((entry) => entry.id === requestedListingId);
    if (listingToEdit && catalogContext.isAdmin && editingListingId !== listingToEdit.id) {
      beginListingEdit(listingToEdit);
    }
  }
});

window.addEventListener("jarmas:catalog-error", (event) => {
  const message = event.detail.error?.message || "לא ניתן לטעון מוצרים ופרופילים.";
  showListingMessage(message);
  showFormMessage(message);
});

document.querySelectorAll("[data-open-account], [data-open-account-professional]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.hasAttribute("data-open-account-professional")) {
      document.querySelector("#account-form").elements.accountType.value = "professional";
    }
    document.querySelector("#account-button").click();
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function getCartListing(id) {
  return [...listings, ...sampleListings].find((listing) => listing.id === id);
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }
  saveCart();
  renderCart();
  showToast("המוצר נוסף לעגלה.");
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector("#cart-count").textContent = String(count);
}

function renderCart() {
  const cartItems = document.querySelector("#cart-items");
  const validItems = cart.filter((item) => getCartListing(item.id));
  if (validItems.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">העגלה ריקה כרגע.</p>';
  } else {
    cartItems.innerHTML = validItems.map((item) => {
      const listing = getCartListing(item.id);
      return `
        <article class="cart-item">
          <img src="${escapeHTML(listing.photo)}" alt="" />
          <div class="cart-item-copy">
            <strong>${escapeHTML(listing.title)}</strong>
            <span>${new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(listing.price)}</span>
          </div>
          <div class="cart-quantity" aria-label="כמות">
            <button type="button" data-cart-change="-1" data-cart-id="${escapeHTML(listing.id)}" aria-label="הקטנת הכמות">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-cart-change="1" data-cart-id="${escapeHTML(listing.id)}" aria-label="הגדלת הכמות">+</button>
          </div>
        </article>
      `;
    }).join("");
  }
  const total = validItems.reduce((sum, item) => {
    const listing = getCartListing(item.id);
    return sum + listing.price * item.quantity;
  }, 0);
  document.querySelector("#cart-total").textContent = new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(total);
  document.querySelector("#checkout-button").disabled = validItems.length === 0;
  updateCartCount();
}

function renderCheckoutSummary() {
  const items = cart
    .map((item) => ({ item, listing: getCartListing(item.id) }))
    .filter(({ listing }) => listing);
  const currency = new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" });
  document.querySelector("#checkout-summary").innerHTML = `
    ${items.map(({ item, listing }) => `
      <div class="checkout-summary-item">
        <span>${escapeHTML(listing.title)} × ${item.quantity}</span>
        <strong>${currency.format(listing.price * item.quantity)}</strong>
      </div>
    `).join("")}
    <div class="checkout-summary-total">
      <span>סה״כ</span>
      <strong>${currency.format(items.reduce((total, { item, listing }) => total + listing.price * item.quantity, 0))}</strong>
    </div>
  `;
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
        <span class="card-rating-badge" data-rating-summary data-rating-target-type="product" data-rating-target-id="${escapeHTML(listing.id)}">
          <span class="rating-stars" aria-label="אין דירוגים">☆☆☆☆☆</span>
          <strong>ללא דירוגים</strong>
        </span>
        <span class="listing-card-overlay">
          ${listing.sample ? '<span class="listing-sample-label">דוגמה</span>' : ""}
          <span class="listing-card-title">${escapeHTML(listing.title)}</span>
          <strong>${new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS" }).format(listing.price)}</strong>
          <span class="listing-category">${escapeHTML(productTypes[listing.type] || itemCategories[listing.category])}</span>
        </span>
        <span class="card-open-hint">לפרטים <span aria-hidden="true">↖</span></span>
      </button>
      <div class="listing-actions">
        <button type="button" class="listing-buy-button" data-add-to-cart="${escapeHTML(listing.id)}">הוספה לעגלה</button>
        ${listing.sample || !catalogContext.isAdmin ? "" : `
        <button type="button" class="text-button" data-listing-action="edit" data-listing-id="${escapeHTML(listing.id)}">עריכת מודעה</button>
        <button type="button" class="text-button listing-delete" data-listing-action="delete" data-listing-id="${escapeHTML(listing.id)}">מחיקת מודעה</button>`}
      </div>
    </article>
  `).join("");
  window.dispatchEvent(new CustomEvent("jarmas:ratings-render"));
  const emptyState = document.querySelector("#listing-empty-state");
  emptyState.hidden = visibleListings.length > 0;
  document.querySelector("#listing-count").textContent = `${visibleListings.length} ${visibleListings.length === 1 ? "מוצר" : "מוצרים"}`;
}

function resetListingForm() {
  listingForm.reset();
  editingListingId = null;
  listingPhotoInput.required = true;
  document.querySelector("#listing-form-title").textContent = "הוספת מוצר";
  document.querySelector("#listing-submit").innerHTML = 'הוספת המוצר <span aria-hidden="true">←</span>';
  document.querySelector("#cancel-listing-edit").hidden = true;
  showListingMessage("");
}

function beginListingEdit(listing) {
  if (!catalogContext.isAdmin) return;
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
  const photo = canvas.toDataURL("image/jpeg", 0.78);
  if (photo.length > 500000) {
    throw new Error("התמונה גדולה מדי לאחר הכיווץ. בחרו תמונה קטנה יותר.");
  }
  return photo;
}

listingGrid.addEventListener("click", async (event) => {
  const cartButton = event.target.closest("[data-add-to-cart]");
  if (cartButton) {
    addToCart(cartButton.dataset.addToCart);
    return;
  }
  const actionButton = event.target.closest("button[data-listing-action]");
  if (!actionButton) {
    const openButton = event.target.closest("[data-listing-open]");
    if (!openButton) return;
    const listing = [...listings, ...sampleListings].find((entry) => entry.id === openButton.dataset.listingOpen);
    if (listing) showListingDetails(listing);
    return;
  }
  const listing = listings.find((entry) => entry.id === actionButton.dataset.listingId);
  if (!listing || !catalogContext.isAdmin) return;

  if (actionButton.dataset.listingAction === "edit") {
    window.location.href = `index.html?editListing=${encodeURIComponent(listing.id)}#marketplace`;
    return;
  }

  if (actionButton.dataset.listingAction === "delete" && window.confirm(`למחוק את המודעה "${listing.title}"?`)) {
    try {
      await window.JARMAS_CATALOG.deleteItem(listing.id);
      if (editingListingId === listing.id) resetListingForm();
      showToast("המוצר הוסר מהקטלוג.");
    } catch (error) {
      console.error("Could not remove the Jarmas marketplace item.", error);
      showListingMessage(error instanceof Error ? error.message : "לא ניתן להסיר את המוצר.");
    }
  }
});

listingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!catalogContext.ready || !catalogContext.isAdmin) {
    showListingMessage("הוספה ועדכון של מוצרים זמינים למנהל אתר מחובר בלבד.");
    return;
  }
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
      id: previousListing?.id || null,
      title,
      type,
      category: "electronics",
      price,
      phone,
      description,
      photo,
    };
    await window.JARMAS_CATALOG.saveItem(listing);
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

detailContent.addEventListener("click", (event) => {
  const cartButton = event.target.closest("[data-add-to-cart]");
  if (cartButton) addToCart(cartButton.dataset.addToCart);
});

const cartDialog = document.querySelector("#cart-dialog");
const checkoutDialog = document.querySelector("#checkout-dialog");
document.querySelector("#cart-button").addEventListener("click", () => {
  renderCart();
  cartDialog.showModal();
});
document.querySelector(".cart-close").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", (event) => {
  if (event.target === cartDialog) cartDialog.close();
});
document.querySelector("#cart-items").addEventListener("click", (event) => {
  const changeButton = event.target.closest("[data-cart-change]");
  if (!changeButton) return;
  const item = cart.find((entry) => entry.id === changeButton.dataset.cartId);
  if (!item) return;
  item.quantity += Number(changeButton.dataset.cartChange);
  if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== item.id);
  saveCart();
  renderCart();
});
document.querySelector("#checkout-button").addEventListener("click", () => {
  if (!cart.some((item) => getCartListing(item.id))) return;
  renderCheckoutSummary();
  document.querySelector("#checkout-status").hidden = true;
  document.querySelector("#complete-checkout").disabled = false;
  cartDialog.close();
  checkoutDialog.showModal();
});
document.querySelector(".checkout-close").addEventListener("click", () => checkoutDialog.close());
checkoutDialog.addEventListener("click", (event) => {
  if (event.target === checkoutDialog) checkoutDialog.close();
});
document.querySelector("#checkout-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedMethod = new FormData(event.currentTarget).get("paymentMethod");
  const methods = {
    card: "כרטיס אשראי",
    apple_pay: "Apple Pay",
    paypal: "PayPal",
  };
  const methodLabel = methods[selectedMethod];
  if (!methodLabel) return;
  const status = document.querySelector("#checkout-status");
  status.textContent = `הדגמת תשלום באמצעות ${methodLabel} הושלמה. לא בוצע חיוב, לא נוצרה הזמנה ולא נשלחו פרטים למוכר.`;
  status.hidden = false;
  document.querySelector("#complete-checkout").disabled = true;
});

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
  if (!catalogContext.ready || !catalogContext.isProfessional) {
    showFormMessage("יש להתחבר לחשבון בעל/ת מקצוע כדי ליצור או לעדכן פרופיל.");
    return;
  }
  const data = new FormData(publishForm);
  const name = String(data.get("name") || "").trim();
  const category = String(data.get("category") || "");
  const city = String(data.get("city") || "").trim();
  const phone = String(data.get("phone") || "").replace(/[\s()-]/g, "");
  const description = String(data.get("description") || "").trim();
  const photoFile = publishForm.elements.photo.files[0];
  if (!name || name.length > 60 || !Object.hasOwn(categories, category) ||
      !city || city.length > 50 || !/^0(?:[23489]\d{7}|[57]\d{8})$/.test(phone) ||
      !description || description.length > 240 || (!photoFile && !ownProfessionalProfile)) {
    showFormMessage("בדקו את הפרטים ואת מספר הטלפון הישראלי.");
    return;
  }
  const submitButton = publishForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const photo = photoFile
      ? await optimizePhoto(photoFile)
      : ownProfessionalProfile.photo;
    const professional = {
      name,
      category,
      city,
      phone,
      description,
      services: [categories[category]],
      photo,
    };
    await window.JARMAS_CATALOG.saveProfessional(professional);
    showFormMessage("הפרופיל נשמר בחשבון שלכם.", true);
    showToast(ownProfessionalProfile ? "הפרופיל עודכן." : "הפרופיל נוסף לרשימת בעלי המקצוע.");
    setActiveView("professionals");
    document.querySelector("#featured-showcase").scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    console.error("Could not save the Jarmas professional profile.", error);
    showFormMessage(error instanceof Error ? error.message : "לא ניתן לשמור את הפרופיל.");
  } finally {
    submitButton.disabled = false;
  }
});

renderProfessionals();
renderCart();
if (requestedProductType && Object.hasOwn(productTypes, requestedProductType)) {
  showProductType(requestedProductType);
} else {
  showProductCategories();
}
updateCatalogPermissions(window.JARMAS_CATALOG?.getContext());
if (window.JARMAS_CATALOG) void window.JARMAS_CATALOG.reload();
