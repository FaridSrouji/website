const categories = {
  plumbing: "אינסטלציה",
  electrical: "חשמל",
  painting: "צביעה",
  handyman: "הנדימן ותיקונים",
  carpentry: "נגרות",
  cleaning: "ניקיון",
  "air-conditioning": "מיזוג אוויר",
};

const storageKey = "fixgo-professionals";
const sampleProfessionals = [
  {
    id: "sample-1",
    name: "דוד לוי",
    category: "plumbing",
    city: "תל אביב והמרכז",
    phone: "",
    description: "תיקון נזילות, פתיחת סתימות והתקנת ברזים. שירות אדיב והגעה בתיאום.",
    services: ["תיקוני צנרת", "ברזים", "פתיחת סתימות"],
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&h=240&q=80",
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
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=80",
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
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&h=240&q=80",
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
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&h=240&q=80",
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
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&h=240&q=80",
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
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&h=240&q=80",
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
const sampleIds = new Set(sampleProfessionals.map((professional) => professional.id));
let toastTimeout;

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
    console.error("Could not load the saved FixGo directory.", error);
    return [...sampleProfessionals];
  }
}

let professionals = loadProfessionals();

function saveProfessionals(nextProfessionals) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(nextProfessionals));
    return true;
  } catch (error) {
    console.error("Could not save the FixGo directory in this browser.", error);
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
    const image = professional.photo
      ? `<img class="profile-photo" src="${escapeHTML(professional.photo)}" alt="תמונת פרופיל של ${escapeHTML(professional.name)}" loading="lazy" />`
      : `<div class="profile-photo profile-placeholder" aria-hidden="true">${escapeHTML(professional.name.slice(0, 1))}</div>`;
    const sample = sampleIds.has(professional.id);
    const contact = sample
      ? `<button class="contact-button sample-contact" type="button" disabled title="כרטיס זה הוא דוגמה ללא מספר טלפון"><span aria-hidden="true">☎</span> פרופיל לדוגמה — ללא טלפון</button>`
      : `<a class="contact-button" href="tel:${escapeHTML(professional.phone)}"><span aria-hidden="true">☎</span> התקשרו ל-${escapeHTML(professional.name)}</a>`;
    return `
      <article class="professional-card">
        <div class="professional-top">
          ${image}
          <div class="professional-identity">
            <h3 class="professional-name">${escapeHTML(professional.name)}${sample ? '<span class="sample-label">דוגמה</span>' : ""}</h3>
            <div class="professional-category">${escapeHTML(categories[professional.category])}</div>
            <div class="professional-city"><span aria-hidden="true">⌖</span>${escapeHTML(professional.city)}</div>
          </div>
        </div>
        <p class="card-description">${escapeHTML(professional.description)}</p>
        <div class="card-services">${professional.services.map((service) => `<span class="service-tag">${escapeHTML(service)}</span>`).join("")}</div>
        ${contact}
      </article>
    `;
  }).join("");
  document.querySelector("#empty-state").hidden = visible.length > 0;
  document.querySelector("#results-count").textContent = `${visible.length} ${visible.length === 1 ? "בעל/ת מקצוע" : "בעלי ובעלות מקצוע"}`;
}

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

async function optimizeProfilePhoto(file) {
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

document.querySelector("#search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  renderProfessionals();
  document.querySelector("#professionals").scrollIntoView({ behavior: "smooth" });
});

for (const input of [searchQuery, cityFilter]) {
  input.addEventListener("input", renderProfessionals);
}

categoryFilter.addEventListener("change", () => {
  document.querySelectorAll(".category-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.category === categoryFilter.value);
  });
  renderProfessionals();
});

document.querySelectorAll(".category-chip").forEach((button) => {
  button.addEventListener("click", () => {
    categoryFilter.value = button.dataset.category;
    document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip === button));
    renderProfessionals();
  });
});

document.querySelector("#clear-search").addEventListener("click", () => {
  searchQuery.value = "";
  cityFilter.value = "";
  categoryFilter.value = "all";
  document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "all"));
  renderProfessionals();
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
    const photo = await optimizeProfilePhoto(photoFile);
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
    document.querySelector("#professionals").scrollIntoView({ behavior: "smooth" });
  } catch (error) {
    console.error("Could not publish the FixGo profile photo.", error);
    showFormMessage(error instanceof Error ? error.message : "לא ניתן לפרסם את הפרופיל.");
  } finally {
    submitButton.disabled = false;
  }
});

renderProfessionals();
