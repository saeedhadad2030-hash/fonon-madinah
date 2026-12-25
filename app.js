const storageKey = "fonon-garden-site-madinah-v3";
const adminClickTarget = 5;

const placeholderHeroSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#052319"/>
          <stop offset="50%" stop-color="#0b4630"/>
          <stop offset="100%" stop-color="#061d16"/>
        </linearGradient>
        <radialGradient id="glow" cx="72%" cy="28%" r="48%">
          <stop offset="0%" stop-color="#e4b62f" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="#e4b62f" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glow2" cx="24%" cy="76%" r="50%">
          <stop offset="0%" stop-color="#19c47f" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="#19c47f" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#bg)"/>
      <rect width="1600" height="900" fill="url(#glow)"/>
      <rect width="1600" height="900" fill="url(#glow2)"/>
      <path d="M0 760 Q420 680 860 760 T1600 720 V900 H0 Z" fill="#041811" opacity="0.72"/>
      <path d="M0 810 Q500 740 1020 815 T1600 770 V900 H0 Z" fill="#073121" opacity="0.6"/>
    </svg>`
  );

const placeholderCardSvg =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 520">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#083022"/>
          <stop offset="100%" stop-color="#0f5138"/>
        </linearGradient>
      </defs>
      <rect width="800" height="520" fill="url(#g)"/>
      <circle cx="640" cy="120" r="140" fill="#e4b62f" opacity="0.14"/>
      <path d="M400 175c48 26 82 64 88 114-32-13-64-13-93 3-24 13-48 40-82 53-6-76 26-140 87-170Z" fill="#18a86b" opacity="0.7"/>
      <circle cx="372" cy="256" r="24" fill="#e4b62f" opacity="0.85"/>
    </svg>`
  );

const defaultData = {
  heroTitle: "فنون لتنسيق الحدائق",
  heroSubtitle:
    "نصمم وننفذ حدائق الفلل، الأحواش، الأسطح، الاستراحات، العشب الصناعي والطبيعي، الشلالات، المظلات والسواتر في جميع أحياء المدينة المنورة فقط بأسلوب عصري متقن.",
  heroImage: "",
  phone: "0541501032",
  whatsapp: "966541501032",
  location: "المدينة المنورة فقط — جميع الأحياء",
  contactText:
    "أرسل لنا مساحة المكان والحي داخل المدينة المنورة أو صورة منه، وسنقترح عليك تصوراً مبدئياً مناسباً للميزانية وأجواء المدينة.",
  workHours: "السبت - الخميس: 9 ص - 10 م | الجمعة: إجازة",
  paymentMethods: "مدى • تحويل بنكي • دفعات عند الإنجاز",
  crNumber: "",
  instagram: "khldwlydbdlmnm",
  baProjects: [],
  videos: [],
  gallery: [],
  articles: [],
  nav: [
    { label: "الرئيسية", href: "#home" },
    { label: "الأقسام", href: "#sections" },
    { label: "الأعمال", href: "#gallery" },
    { label: "قبل وبعد", href: "#transformation" },
    { label: "المقالات", href: "#articles" },
    { label: "تواصل معنا", href: "#contact" },
  ],
  badges: ["المدينة المنورة فقط", "مقاومة لحرارة الشمس", "معاينة مجانية", "ضمان بعد التسليم"],
  categories: [
    {
      id: "roofs",
      title: "تنسيق الأحواش والأسطح والاستراحات",
      description: "تحويل الأحواش وأسطح الفلل والاستراحات في المدينة المنورة إلى حدائق وجلسات خضراء مجهزة بالكامل.",
      image: "",
    },
    {
      id: "grass",
      title: "قسم العشب الصناعي والطبيعي",
      description: "توريد وتركيب عشب صناعي مقاوم لحرارة الشمس والأشعة فوق البنفسجية، وعشب طبيعي مع شبكات ري موفرة للمياه.",
      image: "",
    },
    {
      id: "pergolas",
      title: "قسم البرجولات والمظلات والجلسات",
      description: "تصميم جلسات خارجية ومظلات وسواتر خصوصية بإضاءة وتوزيع عملي يناسب أجواء المدينة المنورة.",
      image: "",
    },
    {
      id: "waterfalls",
      title: "قسم الشلالات والنوافير",
      description: "شلالات جدارية ونوافير ديكورية تضيف برودة وصوت ماء هادئ ولمسة فخمة للأحواش والاستراحات.",
      image: "",
    },
    {
      id: "tiles",
      title: "قسم البلاط",
      description: "تركيب البلاط والبورسلين والسيراميك للأرضيات والجدران والحمامات والأحواش باستخدام الكلبسات وميزان الليزر وصفايات الشاور المخفية بأعلى دقة وتشطيب متقن في المدينة المنورة.",
      image: "",
    },
  ],
  features: [],
  reviews: [],
};

/* ==========================================================================
   SUPABASE CLIENT SETUP
   ========================================================================== */
const sbConfig = window.FONON_SUPABASE_CONFIG || {};
const sbUrl = String(sbConfig.url || "").trim();
const sbKey = String(sbConfig.publishableKey || sbConfig.anonKey || "").trim();
const sbBucket = String(sbConfig.storageBucket || "fonon-media").trim();
const sb =
  sbUrl && sbKey && window.supabase?.createClient
    ? window.supabase.createClient(sbUrl, sbKey)
    : null;

/* ==========================================================================
   STATE
   ========================================================================== */
function loadLocalCache() {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (parsed.phone === "0500000000") parsed.phone = defaultData.phone;
    if (parsed.whatsapp === "966500000000") parsed.whatsapp = defaultData.whatsapp;
    return parsed;
  } catch {
    return null;
  }
}

let siteData = normalizeData(loadLocalCache() || structuredClone(defaultData));
let inquiriesData = [];
let activeGalleryCategory = "all";
let showAllArticles = false;
const ARTICLES_INITIAL_COUNT = 6;
let activeDashTab = "settings";
let activeDashGalleryFilter = "all";
let activeBaProjectIndex = 0;
let lightboxItems = [];
let lightboxPosition = 0;
let editorFileUrl = "";
let editorBeforeFileUrl = "";
let editorVideoFileUrl = "";
let editorIsNew = false;
let logoClickCount = 0;
let lastLogoClickAt = 0;
let currentAdminUser = null;
let enginesInitialized = false;
let revealObserver = null;
let lastInquirySubmitAt = 0;
let pendingConfirmResolver = null;
let settingsSaveTimer = null;
let activeSaveOps = 0;

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function setAutosaveState(state, message) {
  const pill = $("#autosaveStatus");
  if (!pill) return;
  pill.classList.remove("is-saving", "is-saved", "is-error");
  if (state === "saving") {
    pill.classList.add("is-saving");
    pill.textContent = message || "⏳ جاري الحفظ...";
  } else if (state === "error") {
    pill.classList.add("is-error");
    pill.textContent = message || "⚠ تعذر الحفظ";
  } else {
    pill.classList.add("is-saved");
    pill.textContent = message || "✓ كل التغييرات محفوظة";
  }
}

function beginSaveOp(label) {
  activeSaveOps += 1;
  setAutosaveState("saving", label || "⏳ جاري الحفظ...");
}

function endSaveOp(ok = true, message = "") {
  activeSaveOps = Math.max(0, activeSaveOps - 1);
  if (!ok) {
    setAutosaveState("error", message || "⚠ تعذر الحفظ");
    return;
  }
  if (activeSaveOps === 0) {
    setAutosaveState("saved", message || "✓ تم الحفظ تلقائياً");
  }
}

/* ==========================================================================
   TOAST NOTIFICATIONS & CONFIRM MODAL
   ========================================================================== */
function showToast(message, type = "info") {
  const stack = $("#toastStack");
  if (!stack) return;
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  const icon = type === "success" ? "✓" : type === "error" ? "!" : "i";
  el.innerHTML = `<span class="toast-icon" aria-hidden="true">${icon}</span><span>${escapeHtml(message)}</span>`;
  stack.appendChild(el);
  requestAnimationFrame(() => el.classList.add("is-visible"));
  window.setTimeout(() => {
    el.classList.remove("is-visible");
    window.setTimeout(() => el.remove(), 320);
  }, 3600);
}

function askConfirm(message, title = "تأكيد الحذف") {
  const modal = $("#confirmModal");
  if (!modal) return Promise.resolve(true);
  $("#confirmTitle").textContent = title;
  $("#confirmMessage").textContent = message;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  return new Promise((resolve) => {
    pendingConfirmResolver = resolve;
  });
}

function resolveConfirm(result) {
  const modal = $("#confirmModal");
  if (modal) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
  if (pendingConfirmResolver) {
    pendingConfirmResolver(result);
    pendingConfirmResolver = null;
  }
}

/* ==========================================================================
   HELPERS
   ========================================================================== */
function getCollectionKey(type) {
  if (type === "category") return "categories";
  if (type === "gallery") return "gallery";
  if (type === "feature") return "features";
  if (type === "baProject") return "baProjects";
  if (type === "video") return "videos";
  if (type === "review") return "reviews";
  if (type === "article") return "articles";
  return "categories";
}

function getYouTubeEmbedUrl(url) {
  if (!url) return "";
  const match = String(url).match(
    /(?:youtu\.be\/|youtube\.com\/(?:embed\/|shorts\/|v\/|watch\?v=|watch\?.+&v=))([A-Za-z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : "";
}

function normalizeSaudiPhone(raw) {
  const digits = String(raw || "").replace(/[^\d]/g, "");
  if (/^05\d{8}$/.test(digits)) return digits;
  if (/^9665\d{8}$/.test(digits)) return `0${digits.slice(3)}`;
  if (/^5\d{8}$/.test(digits)) return `0${digits}`;
  return "";
}

function toSaudiWhatsapp(raw) {
  const normalized = normalizeSaudiPhone(raw);
  if (normalized) return `966${normalized.slice(1)}`;
  return String(raw || "").replace(/[^\d]/g, "");
}

function isSupabaseStorageUrl(url) {
  return Boolean(url && sbUrl && String(url).includes(`/storage/v1/object/public/${sbBucket}/`));
}

function extractStoragePath(url) {
  const marker = `/storage/v1/object/public/${sbBucket}/`;
  const idx = String(url || "").indexOf(marker);
  if (idx === -1) return "";
  return decodeURIComponent(String(url).slice(idx + marker.length).split("?")[0]);
}

async function deleteStorageFileByUrl(url) {
  if (!sb || !currentAdminUser || !isSupabaseStorageUrl(url)) return;
  const path = extractStoragePath(url);
  if (!path) return;
  try {
    await sb.storage.from(sbBucket).remove([path]);
  } catch (err) {
    console.warn("Storage cleanup skipped:", err?.message || err);
  }
}

function collectMediaUrlsForItem(type, item) {
  if (!item) return [];
  if (type === "baProject") return [item.beforeImage, item.afterImage].filter(Boolean);
  if (type === "video") return [item.image, item.videoFile].filter(Boolean);
  if (type === "article") return [item.coverImage].filter(Boolean);
  if (type === "category" || type === "gallery") return [item.image].filter(Boolean);
  return [];
}

function saveLocalCache() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(siteData));
  } catch {
    // Ignore quota errors
  }
}

function normalizeData(data) {
  const normalized = { ...structuredClone(defaultData), ...data };
  normalized.nav = defaultData.nav;
  normalized.badges = defaultData.badges;

  normalized.categories = (Array.isArray(normalized.categories) ? normalized.categories : defaultData.categories).map(
    (c, index) => ({
      id: c.id || `category-${index + 1}`,
      title: c.title || `قسم ${index + 1}`,
      description: c.description || "",
      image: c.image || "",
    })
  );

  normalized.gallery = (Array.isArray(normalized.gallery) ? normalized.gallery : []).map((item, index) => ({
    id: item.id,
    title: item.title || `صورة ${index + 1}`,
    image: item.image || "",
    categoryId:
      item.categoryId && normalized.categories.some((c) => c.id === item.categoryId)
        ? item.categoryId
        : normalized.categories[0]?.id || "roofs",
  }));

  normalized.baProjects = (Array.isArray(normalized.baProjects) ? normalized.baProjects : []).map((p, index) => ({
    id: p.id,
    title: p.title || `مشروع ${index + 1}`,
    beforeImage: p.beforeImage || "",
    afterImage: p.afterImage || "",
  }));

  normalized.videos = (Array.isArray(normalized.videos) ? normalized.videos : []).map((v, index) => ({
    id: v.id,
    title: v.title || `فيديو ${index + 1}`,
    image: v.image || "",
    url: v.url || "",
    videoFile: v.videoFile || "",
    orientation: v.orientation === "vertical" ? "vertical" : "horizontal",
  }));

  normalized.features = (Array.isArray(normalized.features) ? normalized.features : defaultData.features).map((f) => ({
    id: f.id,
    icon: f.icon || "✓",
    title: f.title || "ميزة",
    description: f.description || "",
  }));

  normalized.reviews = (Array.isArray(normalized.reviews) ? normalized.reviews : defaultData.reviews).map((r) => ({
    id: r.id,
    name: r.name || "عميلنا",
    text: r.text || "",
  }));

  normalized.articles = (Array.isArray(normalized.articles) ? normalized.articles : []).map((a, index) => ({
    id: a.id,
    title: a.title || `مقال ${index + 1}`,
    summary: a.summary || "",
    content: a.content || "",
    coverImage: a.coverImage || "",
    createdAt: a.createdAt || "",
  }));

  return normalized;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function safeUrl(url, fallback = "#") {
  const s = String(url || "").trim();
  if (/^(https?:\/\/|tel:|mailto:|#|\/|data:image\/|data:video\/)/i.test(s)) return s;
  return fallback;
}

function telHref(number) {
  return `tel:${String(number || "").replace(/[^\d+]/g, "")}`;
}

function whatsappHref(number, customText) {
  const cleanNumber = String(number || "").replace(/[^\d]/g, "");
  const text = customText || "السلام عليكم، أود الاستفسار عن خدمات تنسيق الحدائق في المدينة المنورة وطلب معاينة مجانية.";
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

function getCategoryTitle(categoryId) {
  return siteData.categories.find((c) => c.id === categoryId)?.title || "كل الأعمال";
}

function imageMarkup(src, alt) {
  const safeSrc = escapeHtml(safeUrl(src || placeholderCardSvg, placeholderCardSvg));
  return `<img src="${safeSrc}" alt="${escapeHtml(alt)}" loading="lazy" onerror="this.src='${placeholderCardSvg}'" />`;
}

/* ==========================================================================
   SUPABASE SYNC (INCREMENTAL UPSERT / UPDATE / DELETE — NO FULL WIPE!)
   ========================================================================== */
const tableConfigMap = {
  categories: {
    table: "categories",
    toRow: (item, idx) => ({
      id: item.id,
      title: item.title,
      description: item.description || "",
      image: item.image || "",
      sort_order: idx + 1,
    }),
  },
  gallery: {
    table: "gallery_items",
    toRow: (item, idx) => ({
      ...(item.id ? { id: item.id } : {}),
      category_id: item.categoryId || null,
      title: item.title,
      image: item.image || "",
      sort_order: idx + 1,
    }),
  },
  baProjects: {
    table: "before_after_projects",
    toRow: (item, idx) => ({
      ...(item.id ? { id: item.id } : {}),
      title: item.title,
      before_image: item.beforeImage || "",
      after_image: item.afterImage || "",
      sort_order: idx + 1,
    }),
  },
  videos: {
    table: "videos",
    toRow: (item, idx) => ({
      ...(item.id ? { id: item.id } : {}),
      title: item.title,
      thumbnail_url: item.image || "",
      video_url: item.url || "",
      video_file_url: item.videoFile || "",
      orientation: item.orientation === "vertical" ? "vertical" : "horizontal",
      sort_order: idx + 1,
    }),
  },
  features: {
    table: "features",
    toRow: (item, idx) => ({
      ...(item.id ? { id: item.id } : {}),
      icon: item.icon || "✓",
      title: item.title,
      description: item.description || "",
      sort_order: idx + 1,
    }),
  },
  reviews: {
    table: "reviews",
    toRow: (item, idx) => ({
      ...(item.id ? { id: item.id } : {}),
      author_name: item.name,
      review_text: item.text,
      sort_order: idx + 1,
    }),
  },
  articles: {
    table: "articles",
    toRow: (item, idx) => ({
      ...(item.id ? { id: item.id } : {}),
      title: item.title,
      summary: item.summary || "",
      content: item.content || "",
      cover_image: item.coverImage || "",
      sort_order: idx + 1,
      updated_at: new Date().toISOString(),
    }),
  },
};

async function loadFromSupabase() {
  if (!sb) return;
  try {
    const [settingsRes, catsRes, galleryRes, baRes, videosRes, featuresRes, reviewsRes, articlesRes] = await Promise.all([
      sb.from("site_settings").select("*").eq("id", 1).maybeSingle(),
      sb.from("categories").select("*").order("sort_order", { ascending: true }),
      sb.from("gallery_items").select("*").order("sort_order", { ascending: true }),
      sb.from("before_after_projects").select("*").order("sort_order", { ascending: true }),
      sb.from("videos").select("*").order("sort_order", { ascending: true }),
      sb.from("features").select("*").order("sort_order", { ascending: true }),
      sb.from("reviews").select("*").order("sort_order", { ascending: true }),
      sb.from("articles").select("*").order("sort_order", { ascending: true }),
    ]);

    // Also fall back gracefully when Supabase fails on one table by starting from current cache
  const merged = structuredClone(siteData);
  if (merged.phone === "0500000000") merged.phone = defaultData.phone;
  if (merged.whatsapp === "966500000000") merged.whatsapp = defaultData.whatsapp;
    if (settingsRes.data) {
      const s = settingsRes.data;
      const isPlaceholderPhone = !s.phone || s.phone === "0500000000";
      const isPlaceholderWa = !s.whatsapp || s.whatsapp === "966500000000";
      merged.heroTitle = s.hero_title || merged.heroTitle;
      merged.heroSubtitle = s.hero_subtitle || merged.heroSubtitle;
      merged.heroImage = s.hero_image || "";
      merged.phone = isPlaceholderPhone ? defaultData.phone : s.phone;
      merged.whatsapp = isPlaceholderWa ? defaultData.whatsapp : s.whatsapp;
      merged.location = s.location || merged.location;
      merged.contactText = s.contact_text || merged.contactText;
      merged.workHours = s.work_hours ?? merged.workHours;
      merged.paymentMethods = s.payment_methods ?? merged.paymentMethods;
      merged.crNumber = s.cr_number ?? "";
      merged.instagram = !s.instagram || s.instagram === "saeed_hadad1" ? defaultData.instagram : s.instagram;
    }

    if (!catsRes.error && Array.isArray(catsRes.data)) {
      merged.categories = catsRes.data.map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description || "",
        image: c.image || "",
      }));
    }

    if (!galleryRes.error && Array.isArray(galleryRes.data)) {
      merged.gallery = galleryRes.data.map((g) => ({
        id: g.id,
        title: g.title,
        categoryId: g.category_id,
        image: g.image || "",
      }));
    }

    if (!baRes.error && Array.isArray(baRes.data)) {
      merged.baProjects = baRes.data.map((p) => ({
        id: p.id,
        title: p.title,
        beforeImage: p.before_image || "",
        afterImage: p.after_image || "",
      }));
    }

    if (!videosRes.error && Array.isArray(videosRes.data)) {
      merged.videos = videosRes.data.map((v) => ({
        id: v.id,
        title: v.title,
        image: v.thumbnail_url || "",
        url: v.video_url || "",
        videoFile: v.video_file_url || "",
        orientation: v.orientation === "vertical" ? "vertical" : "horizontal",
      }));
    }

    if (!featuresRes.error && Array.isArray(featuresRes.data)) {
      merged.features = featuresRes.data.map((f) => ({
        id: f.id,
        icon: f.icon || "✓",
        title: f.title,
        description: f.description || "",
      }));
    }

    if (!reviewsRes.error && Array.isArray(reviewsRes.data)) {
      merged.reviews = reviewsRes.data.map((r) => ({
        id: r.id,
        name: r.author_name,
        text: r.review_text,
      }));
    }

    if (!articlesRes.error && Array.isArray(articlesRes.data)) {
      merged.articles = articlesRes.data.map((a) => ({
        id: a.id,
        title: a.title,
        summary: a.summary || "",
        content: a.content || "",
        coverImage: a.cover_image || "",
        createdAt: a.created_at || "",
      }));
    }

    siteData = normalizeData(merged);
    saveLocalCache();
    renderSite();
  } catch (err) {
    console.warn("Supabase load skipped:", err?.message || err);
  }
}

async function verifyAdminSession() {
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  const user = data?.user;
  if (!user) return null;
  const { data: row } = await sb.from("admin_users").select("user_id").eq("user_id", user.id).maybeSingle();
  return row ? user : null;
}

async function loadInquiries() {
  if (!sb || !currentAdminUser) {
    inquiriesData = [];
    // 7. Articles — Inline auto-save cards with 1-click cover photo swap
  const articlesMgr = $("#articlesManager");
  if (articlesMgr) {
    articlesMgr.innerHTML = siteData.articles?.length
      ? siteData.articles
          .map(
            (item, idx) => `
              <article class="article-dash-card dash-item" data-type="article" data-index="${idx}">
                <div class="v-card-media ${item.coverImage ? "" : "is-empty-media"}">
                  ${item.coverImage ? imageMarkup(item.coverImage, item.title) : `<span class="empty-media-label">📰 بدون صورة</span>`}
                  <label class="quick-photo-btn">
                    📷 تغيير الغلاف
                    <input type="file" accept="image/*" data-quick-replace="articleCover" data-index="${idx}" hidden />
                  </label>
                </div>
                <div class="article-dash-fields">
                  <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="عنوان المقال" aria-label="عنوان المقال" />
                  <input class="inline-input" type="text" value="${escapeHtml(item.summary)}" data-inline-field="summary" placeholder="ملخص مختصر (اختياري)" aria-label="ملخص المقال" />
                  <textarea class="inline-textarea" rows="3" data-inline-field="content" placeholder="محتوى المقال" aria-label="محتوى المقال">${escapeHtml(item.content)}</textarea>
                  <div class="v-card-footer">
                    <div class="dash-actions">
                      <button type="button" data-action="up" title="أعلى">↑</button>
                      <button type="button" data-action="down" title="أسفل">↓</button>
                    </div>
                    <button type="button" class="act-delete" data-action="delete" title="حذف المقال">🗑 حذف</button>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="inquiry-empty">لا توجد مقالات حالياً — اكتب أول مقال بالأعلى واضغط «نشر وحفظ المقال».</div>`;
  }

  renderInquiries();
    return;
  }
  const { data, error } = await sb
    .from("inquiry_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);
  if (!error) inquiriesData = data || [];
  // 7. Articles — Inline auto-save cards with 1-click cover photo swap
  const articlesMgr = $("#articlesManager");
  if (articlesMgr) {
    articlesMgr.innerHTML = siteData.articles?.length
      ? siteData.articles
          .map(
            (item, idx) => `
              <article class="article-dash-card dash-item" data-type="article" data-index="${idx}">
                <div class="v-card-media ${item.coverImage ? "" : "is-empty-media"}">
                  ${item.coverImage ? imageMarkup(item.coverImage, item.title) : `<span class="empty-media-label">📰 بدون صورة</span>`}
                  <label class="quick-photo-btn">
                    📷 تغيير الغلاف
                    <input type="file" accept="image/*" data-quick-replace="articleCover" data-index="${idx}" hidden />
                  </label>
                </div>
                <div class="article-dash-fields">
                  <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="عنوان المقال" aria-label="عنوان المقال" />
                  <input class="inline-input" type="text" value="${escapeHtml(item.summary)}" data-inline-field="summary" placeholder="ملخص مختصر (اختياري)" aria-label="ملخص المقال" />
                  <textarea class="inline-textarea" rows="3" data-inline-field="content" placeholder="محتوى المقال" aria-label="محتوى المقال">${escapeHtml(item.content)}</textarea>
                  <div class="v-card-footer">
                    <div class="dash-actions">
                      <button type="button" data-action="up" title="أعلى">↑</button>
                      <button type="button" data-action="down" title="أسفل">↓</button>
                    </div>
                    <button type="button" class="act-delete" data-action="delete" title="حذف المقال">🗑 حذف</button>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="inquiry-empty">لا توجد مقالات حالياً — اكتب أول مقال بالأعلى واضغط «نشر وحفظ المقال».</div>`;
  }

  renderInquiries();
}

async function submitInquiry(payload) {
  if (!sb) return;
  try {
    const { data, error } = await sb
      .from("inquiry_requests")
      .insert({ ...payload, status: "new" })
      .select("id")
      .single();
    if (error) throw error;

    // إرسال إشعار فوري عبر Edge Function (تليجرام أو بريد إلكتروني عند ضبط الأسرار)
    if (data?.id) {
      sb.functions.invoke("notify-inquiry", { body: { inquiry_id: data.id } }).catch(() => {});
    }
  } catch (err) {
    console.warn("Could not store inquiry:", err?.message || err);
  }
}

async function syncSettingsToSupabase() {
  if (!sb || !currentAdminUser) return;
  const { error } = await sb.from("site_settings").upsert({
    id: 1,
    hero_title: siteData.heroTitle,
    hero_subtitle: siteData.heroSubtitle,
    hero_image: siteData.heroImage,
    phone: siteData.phone,
    whatsapp: siteData.whatsapp,
    location: siteData.location,
    contact_text: siteData.contactText,
    work_hours: siteData.workHours,
    payment_methods: siteData.paymentMethods,
    cr_number: siteData.crNumber,
    instagram: siteData.instagram,
    updated_at: new Date().toISOString(),
  });
  if (error) throw error;
}

async function upsertSingleItem(collectionKey, index) {
  if (!sb || !currentAdminUser) return;
  const cfg = tableConfigMap[collectionKey];
  const item = siteData[collectionKey]?.[index];
  if (!cfg || !item) return;

  const row = cfg.toRow(item, index);
  const { data, error } = item.id
    ? await sb.from(cfg.table).update(row).eq("id", item.id).select("id").single()
    : await sb.from(cfg.table).insert(row).select("id").single();

  if (error) throw error;
  if (data?.id) item.id = data.id;
}

async function deleteSingleItem(collectionKey, item) {
  if (!sb || !currentAdminUser || !item?.id) return;
  const cfg = tableConfigMap[collectionKey];
  if (!cfg) return;
  const { error } = await sb.from(cfg.table).delete().eq("id", item.id);
  if (error) throw error;
}

async function syncSortOrder(collectionKey) {
  if (!sb || !currentAdminUser) return;
  const cfg = tableConfigMap[collectionKey];
  const list = siteData[collectionKey] || [];
  if (!cfg) return;
  const updates = list
    .map((item, idx) =>
      item.id ? sb.from(cfg.table).update({ sort_order: idx + 1 }).eq("id", item.id) : null
    )
    .filter(Boolean);
  await Promise.all(updates);
}

/* ==========================================================================
   MEDIA UPLOAD (SUPABASE STORAGE)
   ========================================================================== */
function compressImageToBlob(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    if (!file.type.startsWith("image/")) return reject(new Error("اختر ملف صورة فقط"));

    const reader = new FileReader();
    reader.onload = () => {
      const image = new Image();
      image.onload = () => {
        const maxSize = 1600;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("تعذر ضغط الصورة"));
            resolve(blob);
          },
          "image/jpeg",
          0.84
        );
      };
      image.onerror = () => reject(new Error("تعذر تجهيز الصورة"));
      image.src = reader.result;
    };
    reader.onerror = () => reject(new Error("تعذر قراءة الصورة"));
    reader.readAsDataURL(file);
  });
}

async function uploadImageToStorage(file) {
  if (!file) return "";
  if (!sb || !currentAdminUser) {
    throw new Error("يجب تسجيل الدخول أولاً لرفع الصور إلى Supabase.");
  }
  const blob = await compressImageToBlob(file);
  const path = `images/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await sb.storage.from(sbBucket).upload(path, blob, {
    contentType: "image/jpeg",
    upsert: false,
  });
  if (error) throw new Error(`فشل رفع الصورة: ${error.message}`);
  const { data } = sb.storage.from(sbBucket).getPublicUrl(path);
  return data.publicUrl;
}

async function uploadVideoToStorage(file) {
  if (!file) return "";
  if (!file.type.startsWith("video/")) {
    throw new Error("اختر ملف فيديو فقط (MP4 / WebM / MOV)");
  }
  if (!sb || !currentAdminUser) {
    throw new Error("يجب تسجيل الدخول أولاً لرفع الفيديو إلى Supabase.");
  }
  if (file.size > 25 * 1024 * 1024) {
    throw new Error("حجم الفيديو أكبر من 25 ميجا. استخدم رابط يوتيوب أو اضغط الفيديو.");
  }
  const ext = (file.name.split(".").pop() || "mp4").replace(/[^a-z0-9]/gi, "").toLowerCase();
  const path = `videos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await sb.storage.from(sbBucket).upload(path, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(`فشل رفع الفيديو: ${error.message}`);
  const { data } = sb.storage.from(sbBucket).getPublicUrl(path);
  return data.publicUrl;
}

/* ==========================================================================
   RENDER SITE
   ========================================================================== */
function updateModeBadges() {
  const loginBadge = $("#loginModeBadge");
  const dashBadge = $("#dashboardModeBadge");
  const logoutBtn = $("#adminLogoutBtn");

  if (sb) {
    if (loginBadge) {
      loginBadge.textContent = "🟢 متصل بقاعدة بيانات Supabase";
      loginBadge.classList.add("is-connected");
    }
    if (dashBadge) {
      dashBadge.textContent = currentAdminUser ? "متصل بـ Supabase" : "غير مسجّل دخول";
      dashBadge.classList.toggle("is-connected", Boolean(currentAdminUser));
    }
    if (logoutBtn) logoutBtn.hidden = !currentAdminUser;
  } else {
    if (loginBadge) {
      loginBadge.textContent = "⚠️ غير متصل بـ Supabase";
      loginBadge.classList.remove("is-connected");
    }
    if (dashBadge) {
      dashBadge.textContent = "غير متصل";
      dashBadge.classList.remove("is-connected");
    }
    if (logoutBtn) logoutBtn.hidden = true;
  }
}

function updateContactLinks() {
  const tel = telHref(siteData.phone);
  const wa = whatsappHref(siteData.whatsapp || siteData.phone);

  ["#callButton", "#callFooter", "#barCallBtn"].forEach((sel) => {
    const el = $(sel);
    if (el) el.href = tel;
  });
  if ($("#callButtonText")) $("#callButtonText").textContent = `اتصل بنا ${siteData.phone}`;
  if ($("#callFooterText")) $("#callFooterText").textContent = `اتصل بنا ${siteData.phone}`;

  const stageCta = $("#heroStageCta");
  if (stageCta) {
    const hasGallery = (siteData.gallery || []).length > 0;
    stageCta.href = hasGallery ? "#gallery" : "#estimator";
    const span = stageCta.querySelector("span:first-child");
    if (span) span.textContent = hasGallery ? "اكتشف أعمالنا" : "احسب تكلفة حديقتك";
  }

  ["#whatsappButton", "#whatsappFooter", "#barWhatsappBtn"].forEach((sel) => {
    const el = $(sel);
    if (el) el.href = wa;
  });

  const igFooter = $("#instagramFooter");
  if (igFooter) {
    const handle = String(siteData.instagram || defaultData.instagram).replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").split("?")[0].replace(/\/$/, "");
    igFooter.href = `https://www.instagram.com/${handle}`;
  }
}

function renderSite() {
  const heroBgUrl = siteData.heroImage ? safeUrl(siteData.heroImage, placeholderHeroSvg) : placeholderHeroSvg;
  document.documentElement.style.setProperty("--hero-image", `url("${heroBgUrl}")`);
  if ($("#heroTitle")) $("#heroTitle").textContent = siteData.heroTitle;
  if ($("#heroSubtitle")) $("#heroSubtitle").textContent = siteData.heroSubtitle;
  if ($("#contactText")) $("#contactText").textContent = siteData.contactText;
  if ($("#locationText")) $("#locationText").textContent = siteData.location;
  if ($("#workHoursText")) $("#workHoursText").textContent = siteData.workHours || "";
  if ($("#paymentMethodsText")) $("#paymentMethodsText").textContent = siteData.paymentMethods || "";

  updateContactLinks();

  if ($("#mainNav")) {
    const visibleNav = siteData.nav.filter((item) => {
      if (item.href === "#gallery") return (siteData.gallery || []).length > 0;
      if (item.href === "#transformation") return (siteData.baProjects || []).length > 0;
      if (item.href === "#videos") return (siteData.videos || []).length > 0;
      if (item.href === "#articles") return (siteData.articles || []).length > 0;
      return true;
    });
    $("#mainNav").innerHTML = visibleNav
      .map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
      .join("");
  }
  if ($("#heroBadges")) {
    $("#heroBadges").innerHTML = siteData.badges.map((badge) => `<span>${escapeHtml(badge)}</span>`).join("");
  }

  if ($("#categoriesGrid")) {
    $("#categoriesGrid").innerHTML = siteData.categories
      .map(
        (category) => `
          <article class="category-card reveal">
            <div class="category-media ${category.image ? "" : "is-placeholder"}">
              ${imageMarkup(category.image, category.title)}
              ${category.image ? "" : `<span class="media-placeholder-label">${escapeHtml(category.title)}</span>`}
            </div>
            <div class="category-body">
              <h3>${escapeHtml(category.title)}</h3>
              <p>${escapeHtml(category.description)}</p>
              <div class="category-actions">
                <a class="btn btn-primary category-call-btn" href="${telHref(siteData.phone || defaultData.phone)}" aria-label="اتصل بنا على ${escapeHtml(siteData.phone || defaultData.phone)}">اتصل</a>
                <a class="btn btn-ghost category-work-link" href="#gallery" data-category-id="${escapeHtml(category.id)}">شاهد أعمال</a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  const whySection = $("#why");
  if (whySection) whySection.hidden = !siteData.features.length;
  if ($("#featuresGrid")) {
    $("#featuresGrid").innerHTML = siteData.features
      .map(
        (feature) => `
          <article class="feature-card reveal">
            <span class="feature-icon">${escapeHtml(feature.icon)}</span>
            <h3>${escapeHtml(feature.title)}</h3>
            <p>${escapeHtml(feature.description)}</p>
          </article>
        `
      )
      .join("");
  }

  renderGallery();
  renderBaProjects();
  renderVideos();
  renderArticles();

  const reviewsSection = $("#reviews");
  const reviewsTrack = $("#reviewsTrack");
  if (reviewsSection && reviewsTrack) {
    if (!siteData.reviews.length) {
      reviewsSection.hidden = true;
      reviewsTrack.innerHTML = "";
    } else {
      reviewsSection.hidden = false;
      reviewsTrack.innerHTML = siteData.reviews
        .map(
          (review) => `
            <article class="review-card reveal">
              <p>“${escapeHtml(review.text)}”</p>
              <strong>${escapeHtml(review.name)}</strong>
            </article>
          `
        )
        .join("");
    }
  }

  renderDashboard();
  updateModeBadges();
  observeReveals();
}

function estimateReadTime(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 160));
  if (mins === 1) return "قراءة دقيقة";
  if (mins === 2) return "قراءة دقيقتين";
  return `قراءة ${mins} دقائق`;
}

function renderArticles() {
  const section = $("#articles");
  const grid = $("#articlesGrid");
  const moreWrap = $("#articlesMoreWrap");
  const moreBtn = $("#toggleAllArticlesBtn");
  if (!section || !grid) return;
  const articles = siteData.articles || [];
  if (!articles.length) {
    section.hidden = true;
    grid.innerHTML = "";
    if (moreWrap) moreWrap.hidden = true;
    return;
  }
  section.hidden = false;
  const visible = showAllArticles ? articles : articles.slice(0, ARTICLES_INITIAL_COUNT);
  grid.innerHTML = visible
    .map(
      (a, idx) => `
        <article class="article-card reveal" data-article-index="${idx}">
          ${a.coverImage ? `<div class="article-card-cover">${imageMarkup(a.coverImage, a.title)}</div>` : ""}
          <div class="article-card-body">
            <h3>${escapeHtml(a.title)}</h3>
            <p>${escapeHtml(a.summary || a.content)}</p>
            <div class="article-card-footer">
              <span class="article-read-more">اقرأ المقال كاملاً ←</span>
              <span class="article-read-time">${estimateReadTime(a.content || a.summary)}</span>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  if (moreWrap && moreBtn) {
    const hasMore = articles.length > ARTICLES_INITIAL_COUNT;
    moreWrap.hidden = !hasMore;
    moreBtn.textContent = showAllArticles
      ? "عرض أقل"
      : `عرض جميع المقالات (${articles.length})`;
  }
}

function openArticleModal(index) {
  const article = siteData.articles?.[index];
  const modal = $("#articleModal");
  if (!article || !modal) return;
  const coverWrap = $("#articleModalCoverWrap");
  const coverImg = $("#articleModalCover");
  if (coverWrap && coverImg) {
    if (article.coverImage) {
      coverWrap.hidden = false;
      coverImg.src = safeUrl(article.coverImage, placeholderCardSvg);
      coverImg.alt = article.title;
    } else {
      coverWrap.hidden = true;
      coverImg.src = "";
    }
  }
  if ($("#articleModalTitle")) $("#articleModalTitle").textContent = article.title;
  if ($("#articleModalDate")) {
    $("#articleModalDate").textContent = article.createdAt
      ? new Date(article.createdAt).toLocaleDateString("ar-SA")
      : "";
  }
  if ($("#articleModalReadTime")) {
    $("#articleModalReadTime").textContent = estimateReadTime(article.content || article.summary);
  }
  if ($("#articleModalContent")) $("#articleModalContent").textContent = article.content || article.summary || "";
  if ($("#articleModalWhatsapp")) {
    $("#articleModalWhatsapp").href = whatsappHref(
      siteData.whatsapp || siteData.phone,
      `مرحباً فنون لتنسيق الحدائق، قرأت مقال «${article.title}» وأود الاستشارة بخصوص مساحتي في المدينة المنورة.`
    );
  }
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeArticleModal() {
  const modal = $("#articleModal");
  if (!modal) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

function renderBaProjects() {
  const section = $("#transformation");
  const projects = siteData.baProjects || [];
  const tabsContainer = $("#baProjectTabs");
  const slider = $("#baSlider");
  const empty = $("#baEmptyState");

  if (!projects.length) {
    if (section) section.hidden = true;
    if (tabsContainer) tabsContainer.innerHTML = "";
    if (slider) slider.hidden = true;
    if (empty) empty.hidden = true;
    return;
  }

  if (section) section.hidden = false;
  if (slider) slider.hidden = false;
  if (empty) empty.hidden = true;

  if (!projects[activeBaProjectIndex]) activeBaProjectIndex = 0;
  const activeProj = projects[activeBaProjectIndex];

  if (tabsContainer) {
    tabsContainer.innerHTML = projects
      .map(
        (p, idx) => `
          <button class="ba-project-tab ${idx === activeBaProjectIndex ? "is-active" : ""}" type="button" data-ba-index="${idx}">
            ${escapeHtml(p.title)}
          </button>
        `
      )
      .join("");
  }

  const beforeImg = $("#baBeforeImg");
  const afterImg = $("#baAfterImg");
  if (beforeImg) beforeImg.src = safeUrl(activeProj.beforeImage || placeholderCardSvg, placeholderCardSvg);
  if (afterImg) afterImg.src = safeUrl(activeProj.afterImage || placeholderCardSvg, placeholderCardSvg);
}

function renderVideos() {
  const section = $("#videos");
  const videoGrid = $("#videoGrid");
  if (!videoGrid) return;
  const videos = siteData.videos || [];

  if (!videos.length) {
    if (section) section.hidden = true;
    videoGrid.innerHTML = "";
    return;
  }

  if (section) section.hidden = false;

  videoGrid.classList.remove("is-empty");
  videoGrid.innerHTML = videos
    .map((v, idx) => {
      const embedUrl = getYouTubeEmbedUrl(v.url);
      const hasPlayable = Boolean(v.videoFile || embedUrl);
      const isVertical = v.orientation === "vertical";
      const thumbMarkup = v.image
        ? imageMarkup(v.image, v.title)
        : v.videoFile
        ? `<video class="video-poster-preview" src="${escapeHtml(safeUrl(v.videoFile))}#t=0.5" muted playsinline preload="metadata"></video>`
        : imageMarkup("", v.title);

      return `
        <article class="video-card reveal ${isVertical ? "is-vertical" : "is-horizontal"} ${hasPlayable ? "is-playable" : ""}" data-video-index="${idx}">
          <div class="video-media-frame">
            ${thumbMarkup}
            <span class="video-orientation-pill">${isVertical ? "ريلز 9:16" : "فيديو 16:9"}</span>
            ${
              hasPlayable
                ? `<button class="video-play-btn" type="button" data-video-index="${idx}" aria-label="تشغيل الفيديو">
                     <span class="play-icon-shape">▶</span>
                   </button>`
                : ""
            }
          </div>
          <div class="video-info">
            <h3>${escapeHtml(v.title)}</h3>
          </div>
        </article>
      `;
    })
    .join("");
}

function getFilteredGallery() {
  if (!siteData.categories.some((c) => c.id === activeGalleryCategory)) activeGalleryCategory = "all";
  return siteData.gallery
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => activeGalleryCategory === "all" || item.categoryId === activeGalleryCategory);
}

function renderGallery() {
  const filters = [{ id: "all", title: "كل الأعمال" }, ...siteData.categories];
  if ($("#galleryFilters")) {
    $("#galleryFilters").innerHTML = filters
      .map(
        (filter) => `
          <button class="gallery-filter ${filter.id === activeGalleryCategory ? "is-active" : ""}" type="button" data-category-id="${escapeHtml(filter.id)}">
            ${escapeHtml(filter.title)}
          </button>
        `
      )
      .join("");
  }

  const section = $("#gallery");
  const gallery = getFilteredGallery();
  const stage3d = $("#gallery3d");
  const thumbs = $("#galleryThumbs");

  if (!siteData.gallery.length) {
    if (section) section.hidden = true;
    if (stage3d) stage3d.innerHTML = "";
    if (thumbs) thumbs.innerHTML = "";
    return;
  }
  if (section) section.hidden = false;

  if (!gallery.length) {
    if (stage3d) {
      stage3d.style.display = "none";
      stage3d.innerHTML = "";
    }
    if (thumbs) {
      const catTitle = getCategoryTitle(activeGalleryCategory);
      const waEmpty = whatsappHref(
        siteData.whatsapp || siteData.phone || defaultData.whatsapp,
        `السلام عليكم، أود مشاهدة نماذج وأعمال ${catTitle} في المدينة المنورة.`
      );
      thumbs.innerHTML = `<div class="media-empty-state is-visible"><h3>لا توجد صور في ${escapeHtml(catTitle)} حالياً</h3><p>سيتم إضافة صور هذا القسم قريباً، ويمكنك طلب نماذج مباشرة عبر الواتساب الآن.</p><a class="btn btn-primary btn-small" href="${waEmpty}" target="_blank" rel="noreferrer">اطلب نماذج عبر الواتساب</a></div>`;
    }
    return;
  }

  if (stage3d) {
    const carouselItems = gallery.slice(0, 5);
    const step = 24 / Math.max(1, carouselItems.length);
    stage3d.style.display = carouselItems.length >= 2 ? "" : "none";
    stage3d.innerHTML = carouselItems
      .map(
        (item, index) => `
          <button class="gallery-card" type="button" data-gallery-index="${item.originalIndex}" data-title="${escapeHtml(item.title)}" style="--delay: ${(-index * step).toFixed(2)}s">
            ${imageMarkup(item.image, item.title)}
          </button>
        `
      )
      .join("");
  }

  if (thumbs) {
    thumbs.innerHTML = gallery
      .map(
        (item) => `
          <button class="gallery-thumb" type="button" data-gallery-index="${item.originalIndex}">
            ${imageMarkup(item.image, item.title)}
            <span>${escapeHtml(item.title)}</span>
          </button>
        `
      )
      .join("");
  }
}

/* ==========================================================================
   DASHBOARD (SIMPLE TABBED UI + INSTANT AUTO-SAVE)
   ========================================================================== */
function switchDashTab(tabName) {
  activeDashTab = tabName;
  $$(".dash-tab").forEach((btn) => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  $$(".dash-panel").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === tabName);
  });
}

function updateDashCounts() {
  const newCount = inquiriesData.filter((i) => i.status === "new").length;
  if ($("#countGallery")) $("#countGallery").textContent = String(siteData.gallery.length);
  if ($("#countCategories")) $("#countCategories").textContent = String(siteData.categories.length);
  if ($("#countBa")) $("#countBa").textContent = String(siteData.baProjects.length);
  if ($("#countVideos")) $("#countVideos").textContent = String(siteData.videos.length);
  if ($("#countReviews")) $("#countReviews").textContent = String(siteData.reviews.length + siteData.features.length);
  if ($("#countArticles")) $("#countArticles").textContent = String((siteData.articles || []).length);
  const inqBadge = $("#countInquiries");
  if (inqBadge) {
    inqBadge.textContent = String(newCount || inquiriesData.length);
    inqBadge.classList.toggle("has-new", newCount > 0);
  }
}

function renderInquiries() {
  const container = $("#inquiriesManager");
  updateDashCounts();
  if (!container) return;
  if (!inquiriesData.length) {
    container.innerHTML = `<div class="inquiry-empty">لا توجد طلبات واردة حالياً.</div>`;
    return;
  }

  const statusLabels = { new: "جديد", contacted: "تم التواصل", completed: "مكتمل" };
  container.innerHTML = inquiriesData
    .map((inq) => {
      const dateStr = inq.created_at ? new Date(inq.created_at).toLocaleString("ar-SA") : "";
      const title =
        inq.request_type === "callback"
          ? `طلب اتصال — ${inq.customer_name || ""}`
          : `حاسبة — ${inq.district || ""}`;
      const details =
        inq.request_type === "callback"
          ? `جوال: ${inq.phone || "-"}`
          : `${inq.space_type || ""} • ${inq.area_size || ""} • ${(inq.services || []).join("، ")}`;
      const wa = inq.phone ? whatsappHref(inq.phone.startsWith("05") ? `966${inq.phone.slice(1)}` : inq.phone) : "";

      return `
        <div class="inquiry-item" data-inquiry-id="${escapeHtml(inq.id)}">
          <div class="inquiry-main">
            <strong>${escapeHtml(title)} <span class="status-pill status-${escapeHtml(inq.status)}">${statusLabels[inq.status] || inq.status}</span></strong>
            <small>${escapeHtml(details)}</small>
            <small>${escapeHtml(dateStr)}</small>
          </div>
          <div class="dash-actions">
            ${wa ? `<a class="btn-icon-link" href="${wa}" target="_blank" rel="noreferrer" title="واتساب">💬</a>` : ""}
            <select class="inquiry-status-select" data-inquiry-id="${escapeHtml(inq.id)}" aria-label="حالة الطلب">
              <option value="new" ${inq.status === "new" ? "selected" : ""}>جديد</option>
              <option value="contacted" ${inq.status === "contacted" ? "selected" : ""}>تم التواصل</option>
              <option value="completed" ${inq.status === "completed" ? "selected" : ""}>مكتمل</option>
            </select>
            <button type="button" class="act-delete" data-delete-inquiry="${escapeHtml(inq.id)}" title="حذف">🗑</button>
          </div>
        </div>
      `;
    })
    .join("");
}

function setFieldIfUnfocused(field, value) {
  if (!field || document.activeElement === field) return;
  field.value = value ?? "";
}

function categoryOptionsHtml(selectedId) {
  return siteData.categories
    .map(
      (cat) =>
        `<option value="${escapeHtml(cat.id)}" ${cat.id === selectedId ? "selected" : ""}>${escapeHtml(cat.title)}</option>`
    )
    .join("");
}

function renderDashboard() {
  updateDashCounts();

  const form = $("#contentForm");
  if (form) {
    setFieldIfUnfocused(form.heroTitle, siteData.heroTitle || "");
    setFieldIfUnfocused(form.heroSubtitle, siteData.heroSubtitle || "");
    if (form.heroImage) form.heroImage.value = siteData.heroImage || "";
    setFieldIfUnfocused(form.phone, siteData.phone || "");
    setFieldIfUnfocused(form.whatsapp, siteData.whatsapp || "");
    setFieldIfUnfocused(form.location, siteData.location || "");
    setFieldIfUnfocused(form.contactText, siteData.contactText || "");
    setFieldIfUnfocused(form.workHours, siteData.workHours || "");
    setFieldIfUnfocused(form.paymentMethods, siteData.paymentMethods || "");
  }

  const heroPrev = $("#heroImagePreview");
  const heroHint = $("#heroEmptyHint");
  const removeHeroBtn = $("#removeHeroImageBtn");
  if (heroPrev) {
    heroPrev.src = siteData.heroImage || "";
    heroPrev.classList.toggle("is-visible", Boolean(siteData.heroImage));
  }
  if (heroHint) heroHint.hidden = Boolean(siteData.heroImage);
  if (removeHeroBtn) removeHeroBtn.hidden = !siteData.heroImage;

  // Quick Gallery Category select + filters
  const quickCat = $("#quickGalleryCategory");
  if (quickCat) {
    const keepVal = quickCat.value && siteData.categories.some((c) => c.id === quickCat.value)
      ? quickCat.value
      : siteData.categories[0]?.id || "";
    quickCat.innerHTML = categoryOptionsHtml(keepVal);
    if (keepVal) quickCat.value = keepVal;
  }

  const dashFilters = $("#dashGalleryFilters");
  if (dashFilters) {
    if (activeDashGalleryFilter !== "all" && !siteData.categories.some((c) => c.id === activeDashGalleryFilter)) {
      activeDashGalleryFilter = "all";
    }
    const filters = [{ id: "all", title: `الكل (${siteData.gallery.length})` }].concat(
      siteData.categories.map((c) => ({
        id: c.id,
        title: `${c.title} (${siteData.gallery.filter((g) => g.categoryId === c.id).length})`,
      }))
    );
    dashFilters.innerHTML = filters
      .map(
        (f) =>
          `<button class="dash-filter-pill ${f.id === activeDashGalleryFilter ? "is-active" : ""}" type="button" data-dash-filter="${escapeHtml(f.id)}">${escapeHtml(f.title)}</button>`
      )
      .join("");
  }

  // 1. Gallery Manager — Visual cards with 1-click photo swap & inline title/category auto-save
  const galleryMgr = $("#galleryManager");
  if (galleryMgr) {
    const items = siteData.gallery
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => activeDashGalleryFilter === "all" || item.categoryId === activeDashGalleryFilter);

    galleryMgr.innerHTML = items.length
      ? items
          .map(
            ({ item, idx }) => `
              <article class="v-card dash-item" data-type="gallery" data-index="${idx}">
                <div class="v-card-media">
                  ${imageMarkup(item.image, item.title)}
                  <label class="quick-photo-btn">
                    📷 تغيير الصورة
                    <input type="file" accept="image/*" data-quick-replace="gallery" data-index="${idx}" hidden />
                  </label>
                </div>
                <div class="v-card-body">
                  <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="عنوان الصورة" aria-label="عنوان الصورة" />
                  <select class="inline-select" data-inline-field="categoryId" aria-label="القسم">
                    ${categoryOptionsHtml(item.categoryId)}
                  </select>
                  <div class="v-card-footer">
                    <div class="dash-actions">
                      <button type="button" data-action="up" title="تحريك للأعلى">↑</button>
                      <button type="button" data-action="down" title="تحريك للأسفل">↓</button>
                    </div>
                    <button type="button" class="act-delete" data-action="delete" title="حذف الصورة">🗑 حذف</button>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="inquiry-empty full-grid-empty">لا توجد صور في هذا القسم — اضغط «＋ رفع صور جديدة» بالأعلى لإضافة أول صورة.</div>`;
  }

  // 2. Category Manager — Visual cards with 1-click photo swap & inline editing
  const catMgr = $("#categoryManager");
  if (catMgr) {
    catMgr.innerHTML = siteData.categories
      .map(
        (item, idx) => `
          <article class="v-card dash-item" data-type="category" data-index="${idx}">
            <div class="v-card-media ${item.image ? "" : "is-empty-media"}">
              ${item.image ? imageMarkup(item.image, item.title) : `<span class="empty-media-label">بدون صورة</span>`}
              <label class="quick-photo-btn">
                📷 تغيير الصورة
                <input type="file" accept="image/*" data-quick-replace="category" data-index="${idx}" hidden />
              </label>
            </div>
            <div class="v-card-body">
              <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="اسم القسم" aria-label="اسم القسم" />
              <textarea class="inline-textarea" rows="2" data-inline-field="description" placeholder="وصف القسم" aria-label="وصف القسم">${escapeHtml(item.description)}</textarea>
              <div class="v-card-footer">
                <div class="dash-actions">
                  <button type="button" data-action="up" title="أعلى">↑</button>
                  <button type="button" data-action="down" title="أسفل">↓</button>
                </div>
                <button type="button" class="act-delete" data-action="delete" title="حذف القسم">🗑 حذف</button>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  // 3. Before/After Manager — Crystal-clear labeled BEFORE vs AFTER slots + instant save
  const baMgr = $("#baProjectManager");
  if (baMgr) {
    baMgr.innerHTML = siteData.baProjects.length
      ? siteData.baProjects
          .map(
            (item, idx) => `
              <article class="ba-edit-card dash-item" data-type="baProject" data-index="${idx}">
                <div class="ba-edit-header">
                  <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="اسم المشروع (مثال: حوش حي العوالي)" aria-label="اسم المشروع" />
                  <div class="dash-actions">
                    <button type="button" data-action="up" title="أعلى">↑</button>
                    <button type="button" data-action="down" title="أسفل">↓</button>
                    <button type="button" class="act-delete" data-action="delete" title="حذف">🗑</button>
                  </div>
                </div>
                <div class="ba-edit-pair">
                  <div class="ba-guide-box is-before">
                    <div class="ba-guide-header">1️⃣ قبل التنسيق</div>
                    <label class="ba-photo-slot ${item.beforeImage ? "" : "is-empty-media"}">
                      ${item.beforeImage ? imageMarkup(item.beforeImage, "قبل التنسيق") : `<span class="empty-media-label">اضغط لرفع صورة «قبل»</span>`}
                      <span class="ba-slot-action">📷 تغيير صورة قبل</span>
                      <input type="file" accept="image/*" data-quick-replace="baBefore" data-index="${idx}" hidden />
                    </label>
                  </div>
                  <div class="ba-guide-box is-after">
                    <div class="ba-guide-header">2️⃣ بعد التنسيق ✨</div>
                    <label class="ba-photo-slot ${item.afterImage ? "" : "is-empty-media"}">
                      ${item.afterImage ? imageMarkup(item.afterImage, "بعد التنسيق") : `<span class="empty-media-label">اضغط لرفع صورة «بعد»</span>`}
                      <span class="ba-slot-action">📷 تغيير صورة بعد</span>
                      <input type="file" accept="image/*" data-quick-replace="baAfter" data-index="${idx}" hidden />
                    </label>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="inquiry-empty full-grid-empty">لا توجد مشاريع قبل وبعد حالياً — استخدم المربعين بالأعلى لإضافة أول مشروع.</div>`;
  }

  // 4. Video Manager
  const videoMgr = $("#videoManager");
  if (videoMgr) {
    videoMgr.innerHTML = siteData.videos.length
      ? siteData.videos
          .map(
            (item, idx) => `
              <article class="v-card dash-item" data-type="video" data-index="${idx}">
                <div class="v-card-media ${item.image ? "" : "is-empty-media"}">
                  ${
                    item.image
                      ? imageMarkup(item.image, item.title)
                      : item.videoFile
                      ? `<video class="video-poster-preview" src="${escapeHtml(safeUrl(item.videoFile))}#t=0.5" muted playsinline preload="metadata"></video>`
                      : `<span class="empty-media-label">🎬 فيديو</span>`
                  }
                  <span class="v-type-pill">${item.orientation === "vertical" ? "ريلز 9:16" : "فيديو 16:9"}</span>
                  <label class="quick-photo-btn">
                    📷 تغيير الغلاف
                    <input type="file" accept="image/*" data-quick-replace="videoThumb" data-index="${idx}" hidden />
                  </label>
                </div>
                <div class="v-card-body">
                  <strong class="v-card-title">${escapeHtml(item.title)}</strong>
                  <small class="v-card-note">${escapeHtml(item.videoFile ? "فيديو مرفوع مباشرة" : item.url || "بدون رابط بعد")}</small>
                  <div class="v-card-footer">
                    <div class="dash-actions">
                      <button type="button" data-action="up" title="أعلى">↑</button>
                      <button type="button" data-action="down" title="أسفل">↓</button>
                      <button type="button" data-action="edit" title="تعديل التفاصيل">✎ تعديل</button>
                    </div>
                    <button type="button" class="act-delete" data-action="delete" title="حذف">🗑</button>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="inquiry-empty full-grid-empty">لا توجد فيديوهات حالياً — اضغط «＋ فيديو جديد» بالأعلى.</div>`;
  }

  // 5. Reviews — Inline auto-save cards
  const reviewMgr = $("#reviewManager");
  if (reviewMgr) {
    reviewMgr.innerHTML = siteData.reviews.length
      ? siteData.reviews
          .map(
            (item, idx) => `
              <div class="inline-edit-item dash-item" data-type="review" data-index="${idx}">
                <div class="inline-edit-fields">
                  <input class="inline-input" type="text" value="${escapeHtml(item.name)}" data-inline-field="name" placeholder="اسم العميل والحي" aria-label="اسم العميل" />
                  <textarea class="inline-textarea" rows="2" data-inline-field="text" placeholder="نص التعليق" aria-label="نص التعليق">${escapeHtml(item.text)}</textarea>
                </div>
                <div class="dash-actions vertical-actions">
                  <button type="button" data-action="up" title="أعلى">↑</button>
                  <button type="button" data-action="down" title="أسفل">↓</button>
                  <button type="button" class="act-delete" data-action="delete" title="حذف">🗑</button>
                </div>
              </div>
            `
          )
          .join("")
      : `<div class="inquiry-empty">لا توجد آراء عملاء حالياً — أضف أول رأي من النموذج بالأعلى.</div>`;
  }

  // 6. Features — Inline auto-save cards
  const featureMgr = $("#featureManager");
  if (featureMgr) {
    featureMgr.innerHTML = siteData.features
      .map(
        (item, idx) => `
          <div class="inline-edit-item dash-item" data-type="feature" data-index="${idx}">
            <div class="inline-edit-fields">
              <div class="quick-feature-row">
                <input class="inline-input" type="text" value="${escapeHtml(item.icon)}" data-inline-field="icon" maxlength="4" aria-label="الأيقونة" />
                <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="عنوان الميزة" aria-label="عنوان الميزة" />
              </div>
              <textarea class="inline-textarea" rows="2" data-inline-field="description" placeholder="وصف الميزة" aria-label="وصف الميزة">${escapeHtml(item.description)}</textarea>
            </div>
            <div class="dash-actions vertical-actions">
              <button type="button" data-action="up" title="أعلى">↑</button>
              <button type="button" data-action="down" title="أسفل">↓</button>
              <button type="button" class="act-delete" data-action="delete" title="حذف">🗑</button>
            </div>
          </div>
        `
      )
      .join("");
  }

  // 7. Articles — Inline auto-save cards with 1-click cover photo swap
  const articlesMgr = $("#articlesManager");
  if (articlesMgr) {
    articlesMgr.innerHTML = siteData.articles?.length
      ? siteData.articles
          .map(
            (item, idx) => `
              <article class="article-dash-card dash-item" data-type="article" data-index="${idx}">
                <div class="v-card-media ${item.coverImage ? "" : "is-empty-media"}">
                  ${item.coverImage ? imageMarkup(item.coverImage, item.title) : `<span class="empty-media-label">📰 بدون صورة</span>`}
                  <label class="quick-photo-btn">
                    📷 تغيير الغلاف
                    <input type="file" accept="image/*" data-quick-replace="articleCover" data-index="${idx}" hidden />
                  </label>
                </div>
                <div class="article-dash-fields">
                  <input class="inline-input" type="text" value="${escapeHtml(item.title)}" data-inline-field="title" placeholder="عنوان المقال" aria-label="عنوان المقال" />
                  <input class="inline-input" type="text" value="${escapeHtml(item.summary)}" data-inline-field="summary" placeholder="ملخص مختصر (اختياري)" aria-label="ملخص المقال" />
                  <textarea class="inline-textarea" rows="3" data-inline-field="content" placeholder="محتوى المقال" aria-label="محتوى المقال">${escapeHtml(item.content)}</textarea>
                  <div class="v-card-footer">
                    <div class="dash-actions">
                      <button type="button" data-action="up" title="أعلى">↑</button>
                      <button type="button" data-action="down" title="أسفل">↓</button>
                    </div>
                    <button type="button" class="act-delete" data-action="delete" title="حذف المقال">🗑 حذف</button>
                  </div>
                </div>
              </article>
            `
          )
          .join("")
      : `<div class="inquiry-empty">لا توجد مقالات حالياً — اكتب أول مقال بالأعلى واضغط «نشر وحفظ المقال».</div>`;
  }

  renderInquiries();
}

/* ==========================================================================
   OVERLAYS & MODALS
   ========================================================================== */
function openDashboard() {
  closeAdminLogin();
  switchDashTab(activeDashTab || "settings");
  $("#dashboard").classList.add("is-open");
  $("#dashboard").setAttribute("aria-hidden", "false");
  loadInquiries();
}

function closeDashboard() {
  $("#dashboard").classList.remove("is-open");
  $("#dashboard").setAttribute("aria-hidden", "true");
}

function openAdminLogin() {
  updateModeBadges();
  $("#adminLogin").classList.add("is-open");
  $("#adminLogin").setAttribute("aria-hidden", "false");
  $("#adminLoginError").textContent = "";
  $("#adminPasswordInput").value = "";
  window.setTimeout(() => $("#adminEmailInput")?.focus(), 80);
}

function closeAdminLogin() {
  $("#adminLogin").classList.remove("is-open");
  $("#adminLogin").setAttribute("aria-hidden", "true");
}

function openLightbox(galleryIndex) {
  lightboxItems = getFilteredGallery();
  lightboxPosition = Math.max(
    0,
    lightboxItems.findIndex((item) => item.originalIndex === galleryIndex)
  );
  updateLightbox();
  $("#lightbox").classList.add("is-open");
  $("#lightbox").setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  $("#lightbox").classList.remove("is-open");
  $("#lightbox").setAttribute("aria-hidden", "true");
}

function updateLightbox() {
  const item = lightboxItems[lightboxPosition];
  if (!item) return;
  const catTitle = getCategoryTitle(item.categoryId);
  $("#lightboxImage").src = safeUrl(item.image || placeholderCardSvg, placeholderCardSvg);
  $("#lightboxImage").alt = item.title;
  $("#lightboxTitle").textContent = item.title;
  $("#lightboxCategory").textContent = catTitle;
  const orderBtn = $("#lightboxOrderBtn");
  if (orderBtn) {
    orderBtn.href = whatsappHref(
      siteData.whatsapp || siteData.phone,
      `السلام عليكم، أعجبني تصميم «${item.title}» من قسم «${catTitle}» وأود الاستفسار وتنفيذ تصميم مشابه في المدينة المنورة.`
    );
  }
}

function moveLightbox(direction) {
  if (!lightboxItems.length) return;
  lightboxPosition = (lightboxPosition + direction + lightboxItems.length) % lightboxItems.length;
  updateLightbox();
}

function handleHiddenAdminClick(event) {
  event.preventDefault();
  const now = Date.now();
  if (now - lastLogoClickAt > 5000) logoClickCount = 0;
  lastLogoClickAt = now;
  logoClickCount += 1;
  if (logoClickCount >= adminClickTarget) {
    logoClickCount = 0;
    if (currentAdminUser) {
      openDashboard();
    } else {
      openAdminLogin();
    }
  }
}

/* ==========================================================================
   CRUD ACTIONS (SAFE INCREMENTAL SUPABASE + STORAGE CLEANUP)
   ========================================================================== */
function ensureAuth() {
  if (!sb || !currentAdminUser) {
    showToast("يرجى تسجيل الدخول بحساب الأدمن أولاً.", "error");
    return false;
  }
  return true;
}

function startAddItem(type) {
  if (!ensureAuth()) return;
  const collectionKey = getCollectionKey(type);
  let draft;
  if (type === "category") {
    draft = { id: `category-${Date.now()}`, title: "", description: "", image: "" };
  } else if (type === "gallery") {
    draft = {
      title: "",
      image: "",
      categoryId: activeGalleryCategory !== "all" ? activeGalleryCategory : siteData.categories[0]?.id,
    };
  } else if (type === "baProject") {
    draft = { title: "", beforeImage: "", afterImage: "" };
  } else if (type === "video") {
    draft = { title: "", image: "", url: "", videoFile: "", orientation: "vertical" };
  } else if (type === "feature") {
    draft = { icon: "✓", title: "", description: "" };
  } else if (type === "review") {
    draft = { name: "", text: "" };
  }

  siteData[collectionKey].unshift(draft);
  editorIsNew = true;
  openItemEditor(type, 0);
}

function openItemEditor(type, index) {
  const collectionKey = getCollectionKey(type);
  const item = siteData[collectionKey]?.[index];
  if (!item) return;

  editorFileUrl = "";
  editorBeforeFileUrl = "";
  editorVideoFileUrl = "";

  $("#editorType").value = type;
  $("#editorIndex").value = String(index);
  const titles = {
    category: "تعديل قسم",
    gallery: "صورة عمل في المعرض",
    video: "فيديو / ريلز",
    baProject: "مشروع قبل وبعد",
    feature: "ميزة",
    review: "رأي عميل",
  };
  $("#itemEditorTitle").textContent = `${editorIsNew ? "إضافة" : "تعديل"} ${titles[type] || "عنصر"}`;

  $("#editorTitle").value = type === "review" ? item.name || "" : item.title || "";
  $("#editorTitle").placeholder = type === "review" ? "مثال: أ. محمد العتيبي — حي العوالي" : "اكتب العنوان...";
  $("#editorDescription").value = type === "review" ? item.text || "" : item.description || "";
  $("#editorIcon").value = item.icon || "";
  if ($("#editorVideoUrl")) $("#editorVideoUrl").value = item.url || "";
  if ($("#editorVideoOrientation")) $("#editorVideoOrientation").value = item.orientation || "horizontal";
  $("#editorImageFile").value = "";
  if ($("#editorBeforeImageFile")) $("#editorBeforeImageFile").value = "";
  if ($("#editorVideoFile")) $("#editorVideoFile").value = "";
  if ($("#editorVideoStatus")) {
    $("#editorVideoStatus").textContent = item.videoFile ? "يوجد فيديو مرفوع حالياً." : "";
  }
  $("#editorError").textContent = "";

  const imageLabel = $("#editorImageLabel");
  if (imageLabel) {
    imageLabel.textContent =
      type === "baProject" ? 'رفع صورة "بعد التنسيق ✨" للمشروع' : "رفع صورة الغلاف من الجهاز أو الموبايل";
  }

  $("#editorCategory").innerHTML = siteData.categories
    .map(
      (cat) =>
        `<option value="${escapeHtml(cat.id)}" ${cat.id === item.categoryId ? "selected" : ""}>${escapeHtml(cat.title)}</option>`
    )
    .join("");

  const showDescription = type === "category" || type === "feature" || type === "review";
  $(".editor-description-field").style.display = showDescription ? "grid" : "none";
  $(".editor-icon-field").style.display = type === "feature" ? "grid" : "none";
  $(".editor-category-field").style.display = type === "gallery" ? "grid" : "none";
  $$(".editor-image-field").forEach((f) => {
    f.style.display = type === "feature" || type === "review" ? "none" : "grid";
  });
  $$(".editor-before-image-field").forEach((f) => {
    f.style.display = type === "baProject" ? "grid" : "none";
  });
  $$(".editor-video-url-field, .editor-video-file-field, .editor-video-orientation-field").forEach((f) => {
    f.style.display = type === "video" ? "grid" : "none";
  });

  const beforePrev = $("#editorBeforePreview");
  const afterPrev = $("#editorAfterPreview");
  const singlePrev = $("#editorPreview");

  if (type === "baProject") {
    if (beforePrev) {
      beforePrev.src = item.beforeImage || "";
      beforePrev.classList.toggle("is-visible", Boolean(item.beforeImage));
    }
    if (afterPrev) {
      afterPrev.src = item.afterImage || "";
      afterPrev.classList.toggle("is-visible", Boolean(item.afterImage));
    }
    singlePrev.classList.remove("is-visible");
  } else {
    if (beforePrev) beforePrev.classList.remove("is-visible");
    if (afterPrev) afterPrev.classList.remove("is-visible");
    singlePrev.src = item.image || "";
    singlePrev.classList.toggle("is-visible", type !== "feature" && type !== "review" && Boolean(item.image));
  }

  const modal = $("#itemEditorModal");
  if (modal) {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }
  window.setTimeout(() => $("#editorTitle")?.focus(), 80);
}

function closeItemEditor(discardDraft = false) {
  if (discardDraft && editorIsNew) {
    const type = $("#editorType").value;
    const index = Number($("#editorIndex").value);
    const collectionKey = getCollectionKey(type);
    if (siteData[collectionKey]?.[index] && !siteData[collectionKey][index].id) {
      siteData[collectionKey].splice(index, 1);
    }
    if (editorFileUrl) deleteStorageFileByUrl(editorFileUrl);
    if (editorBeforeFileUrl) deleteStorageFileByUrl(editorBeforeFileUrl);
    if (editorVideoFileUrl) deleteStorageFileByUrl(editorVideoFileUrl);
  }
  editorIsNew = false;
  editorFileUrl = "";
  editorBeforeFileUrl = "";
  editorVideoFileUrl = "";
  const modal = $("#itemEditorModal");
  if (modal) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
}

async function saveItemEditor() {
  if (!ensureAuth()) return;
  const type = $("#editorType").value;
  const index = Number($("#editorIndex").value);
  const collectionKey = getCollectionKey(type);
  const item = siteData[collectionKey]?.[index];
  if (!item) return;

  const titleVal = $("#editorTitle").value.trim();
  const descVal = $("#editorDescription").value.trim();

  if (!titleVal) {
    $("#editorError").textContent = "يرجى كتابة العنوان قبل الحفظ.";
    return;
  }

  const urlsToCleanup = [];

  if (type === "review") {
    item.name = titleVal;
    item.text = descVal;
  } else {
    item.title = titleVal;
  }

  if (type === "feature") {
    item.icon = $("#editorIcon").value.trim() || "✓";
    item.description = descVal;
  } else if (type === "video") {
    if (editorFileUrl) {
      if (item.image) urlsToCleanup.push(item.image);
      item.image = editorFileUrl;
    }
    if (editorVideoFileUrl) {
      if (item.videoFile) urlsToCleanup.push(item.videoFile);
      item.videoFile = editorVideoFileUrl;
    }
    item.url = $("#editorVideoUrl")?.value.trim() || "";
    item.orientation = $("#editorVideoOrientation")?.value === "vertical" ? "vertical" : "horizontal";
  } else if (type === "baProject") {
    if (editorBeforeFileUrl) {
      if (item.beforeImage) urlsToCleanup.push(item.beforeImage);
      item.beforeImage = editorBeforeFileUrl;
    }
    if (editorFileUrl) {
      if (item.afterImage) urlsToCleanup.push(item.afterImage);
      item.afterImage = editorFileUrl;
    }
  } else if (type === "category") {
    item.description = descVal;
    if (editorFileUrl) {
      if (item.image) urlsToCleanup.push(item.image);
      item.image = editorFileUrl;
    }
  } else if (type === "gallery") {
    if (editorFileUrl) {
      if (item.image) urlsToCleanup.push(item.image);
      item.image = editorFileUrl;
    }
    item.categoryId = $("#editorCategory").value || siteData.categories[0]?.id;
  }

  const saveBtn = $("#saveItemEdit");
  if (saveBtn) saveBtn.disabled = true;
  beginSaveOp("⏳ جاري الحفظ...");
  try {
    await upsertSingleItem(collectionKey, index);
    if (editorIsNew) await syncSortOrder(collectionKey);
    await Promise.all(urlsToCleanup.map((u) => deleteStorageFileByUrl(u)));
    editorIsNew = false;
    saveLocalCache();
    renderSite();
    closeItemEditor(false);
    endSaveOp(true, "✓ تم الحفظ تلقائياً");
    showToast("تم حفظ التعديل في قاعدة البيانات بنجاح", "success");
  } catch (err) {
    endSaveOp(false, "⚠ تعذر الحفظ");
    $("#editorError").textContent = `تعذر الحفظ: ${err.message}`;
    showToast(`تعذر الحفظ: ${err.message}`, "error");
  } finally {
    if (saveBtn) saveBtn.disabled = false;
  }
}

async function saveDashboardSettings(showSuccessToast = false) {
  if (!ensureAuth()) return false;
  const form = $("#contentForm");
  if (!form) return false;
  const cleanPhone = form.phone.value.trim() || defaultData.phone;
  const cleanWa = toSaudiWhatsapp(form.whatsapp.value.trim() || cleanPhone) || defaultData.whatsapp;

  siteData = normalizeData({
    ...siteData,
    heroTitle: form.heroTitle.value.trim() || defaultData.heroTitle,
    heroSubtitle: form.heroSubtitle.value.trim() || defaultData.heroSubtitle,
    heroImage: form.heroImage.value.trim(),
    phone: cleanPhone,
    whatsapp: cleanWa,
    location: form.location.value.trim() || defaultData.location,
    contactText: form.contactText.value.trim() || defaultData.contactText,
    workHours: form.workHours?.value.trim() || "",
    paymentMethods: form.paymentMethods?.value.trim() || "",
  });

  saveLocalCache();
  beginSaveOp("⏳ جاري حفظ البيانات...");
  try {
    await syncSettingsToSupabase();
    renderSite();
    endSaveOp(true, "✓ تم حفظ البيانات");
    if (showSuccessToast) showToast("تم حفظ بيانات الموقع بنجاح", "success");
    return true;
  } catch (err) {
    endSaveOp(false, "⚠ تعذر حفظ البيانات");
    showToast(`تعذر حفظ الإعدادات: ${err.message}`, "error");
    return false;
  }
}

async function quickReplaceImage(kind, index, file) {
  if (!file || !ensureAuth()) return;
  beginSaveOp("⏳ جاري رفع وحفظ الصورة...");
  try {
    const newUrl = await uploadImageToStorage(file);
    let oldUrl = "";
    let collectionKey = "";

    if (kind === "gallery") {
      collectionKey = "gallery";
      oldUrl = siteData.gallery[index]?.image || "";
      siteData.gallery[index].image = newUrl;
    } else if (kind === "category") {
      collectionKey = "categories";
      oldUrl = siteData.categories[index]?.image || "";
      siteData.categories[index].image = newUrl;
    } else if (kind === "baBefore") {
      collectionKey = "baProjects";
      oldUrl = siteData.baProjects[index]?.beforeImage || "";
      siteData.baProjects[index].beforeImage = newUrl;
    } else if (kind === "baAfter") {
      collectionKey = "baProjects";
      oldUrl = siteData.baProjects[index]?.afterImage || "";
      siteData.baProjects[index].afterImage = newUrl;
    } else if (kind === "videoThumb") {
      collectionKey = "videos";
      oldUrl = siteData.videos[index]?.image || "";
      siteData.videos[index].image = newUrl;
    } else if (kind === "articleCover") {
      collectionKey = "articles";
      oldUrl = siteData.articles[index]?.coverImage || "";
      siteData.articles[index].coverImage = newUrl;
    }

    if (collectionKey) {
      await upsertSingleItem(collectionKey, index);
      if (oldUrl && oldUrl !== newUrl) await deleteStorageFileByUrl(oldUrl);
      saveLocalCache();
      renderSite();
      endSaveOp(true, "✓ تم حفظ الصورة فوراً");
      showToast("تم تغيير وحفظ الصورة بنجاح", "success");
    }
  } catch (err) {
    endSaveOp(false, "⚠ فشل رفع الصورة");
    showToast(err.message, "error");
  }
}

async function handleMultiGalleryUpload(files) {
  const list = [...(files || [])].filter((f) => f && f.type.startsWith("image/"));
  if (!list.length || !ensureAuth()) return;
  const targetCat = $("#quickGalleryCategory")?.value || siteData.categories[0]?.id || "roofs";
  beginSaveOp(`⏳ جاري رفع ${list.length} صورة...`);
  let uploadedCount = 0;
  try {
    for (let i = 0; i < list.length; i++) {
      const file = list[i];
      setAutosaveState("saving", `⏳ جاري رفع ${i + 1} من ${list.length}...`);
      const url = await uploadImageToStorage(file);
      const rawName = (file.name || "").replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ").trim();
      const title = rawName && rawName.length >= 2 ? rawName.slice(0, 60) : `عمل جديد ${siteData.gallery.length + 1}`;
      siteData.gallery.unshift({ title, image: url, categoryId: targetCat });
      await upsertSingleItem("gallery", 0);
      uploadedCount += 1;
    }
    await syncSortOrder("gallery");
    saveLocalCache();
    renderSite();
    endSaveOp(true, `✓ تم رفع وحفظ ${uploadedCount} صورة`);
    showToast(`تم رفع وحفظ ${uploadedCount} صورة في المعرض بنجاح`, "success");
  } catch (err) {
    endSaveOp(false, "⚠ تعذر رفع بعض الصور");
    showToast(err.message, "error");
    if (uploadedCount > 0) {
      saveLocalCache();
      renderSite();
    }
  }
}

async function saveInlineField(type, index, field, value) {
  if (!ensureAuth()) return;
  const collectionKey = getCollectionKey(type);
  const item = siteData[collectionKey]?.[index];
  if (!item) return;

  const trimmed = String(value ?? "").trim();
  if ((field === "title" || field === "name") && !trimmed) {
    showToast("لا يمكن ترك العنوان أو الاسم فارغاً.", "error");
    renderDashboard();
    return;
  }
  if (item[field] === trimmed) return;

  item[field] = trimmed;
  saveLocalCache();
  beginSaveOp("⏳ جاري الحفظ...");
  try {
    await upsertSingleItem(collectionKey, index);
    renderSite();
    endSaveOp(true, "✓ تم الحفظ تلقائياً");
  } catch (err) {
    endSaveOp(false, "⚠ تعذر الحفظ");
    showToast(`تعذر الحفظ: ${err.message}`, "error");
  }
}

async function reorderItem(type, index, direction) {
  if (!ensureAuth()) return;
  const collectionKey = getCollectionKey(type);
  const collection = siteData[collectionKey];
  const nextIndex = direction === "up" ? index - 1 : index + 1;
  if (!collection || nextIndex < 0 || nextIndex >= collection.length) return;
  [collection[index], collection[nextIndex]] = [collection[nextIndex], collection[index]];
  try {
    await syncSortOrder(collectionKey);
    saveLocalCache();
    renderSite();
    showToast("تم تحديث الترتيب", "success");
  } catch (err) {
    showToast(`تعذر تحديث الترتيب: ${err.message}`, "error");
  }
}

async function deleteItem(type, index) {
  if (!ensureAuth()) return;
  const collectionKey = getCollectionKey(type);
  const collection = siteData[collectionKey];
  const target = collection?.[index];
  if (!target) return;

  if (type === "category" && collection.length <= 1) {
    showToast("يجب الإبقاء على قسم واحد على الأقل.", "error");
    return;
  }

  const label = target.title || target.name || "هذا العنصر";
  const ok = await askConfirm(`هل أنت متأكد من حذف «${label}»؟ سيتم حذف ملفاته المرتبطة أيضاً من التخزين.`);
  if (!ok) return;

  try {
    await deleteSingleItem(collectionKey, target);
    const mediaUrls = collectMediaUrlsForItem(type, target);
    await Promise.all(mediaUrls.map((u) => deleteStorageFileByUrl(u)));

    collection.splice(index, 1);
    if (type === "category") {
      const fallbackCatId = siteData.categories[0]?.id;
      siteData.gallery.forEach((item) => {
        if (item.categoryId === target.id) item.categoryId = fallbackCatId;
      });
      if (activeGalleryCategory === target.id) activeGalleryCategory = "all";
    }

    saveLocalCache();
    closeItemEditor(false);
    renderSite();
    showToast("تم الحذف وتنظيف التخزين بنجاح", "success");
  } catch (err) {
    showToast(`تعذر الحذف: ${err.message}`, "error");
  }
}

/* ==========================================================================
   EVENTS
   ========================================================================== */
function bindEvents() {
  $("#menuToggle")?.addEventListener("click", () => $("#mainNav")?.classList.toggle("is-open"));
  $(".topbar .brand")?.addEventListener("click", handleHiddenAdminClick);
  $("#closeAdminLogin")?.addEventListener("click", closeAdminLogin);
  $("#closeAdminLoginButton")?.addEventListener("click", closeAdminLogin);
  $("#closeDashboard")?.addEventListener("click", closeDashboard);
  $("#closeDashboardButton")?.addEventListener("click", closeDashboard);
  $("#closeLightbox")?.addEventListener("click", closeLightbox);
  $("#closeLightboxButton")?.addEventListener("click", closeLightbox);
  $("#prevLightbox")?.addEventListener("click", () => moveLightbox(-1));
  $("#nextLightbox")?.addEventListener("click", () => moveLightbox(1));

  $("#confirmBackdrop")?.addEventListener("click", () => resolveConfirm(false));
  $("#confirmCancelBtn")?.addEventListener("click", () => resolveConfirm(false));
  $("#confirmOkBtn")?.addEventListener("click", () => resolveConfirm(true));

  $("#addCategoryBtn")?.addEventListener("click", () => startAddItem("category"));
  $("#addVideoItem")?.addEventListener("click", () => startAddItem("video"));

  /* Quick Inline Add: Before & After Project (crystal-clear 1=Before, 2=After) */
  function bindQuickPreview(inputId, previewId, hintId) {
    const input = $(inputId);
    const preview = $(previewId);
    const hint = $(hintId);
    let objUrl = "";
    input?.addEventListener("change", () => {
      if (objUrl) URL.revokeObjectURL(objUrl);
      const file = input.files?.[0];
      if (file && preview) {
        objUrl = URL.createObjectURL(file);
        preview.src = objUrl;
        preview.hidden = false;
        if (hint) hint.hidden = true;
      } else if (preview) {
        preview.src = "";
        preview.hidden = true;
        if (hint) hint.hidden = false;
      }
    });
  }
  bindQuickPreview("#newBaBeforeFile", "#newBaBeforePreview", "#newBaBeforeHint");
  bindQuickPreview("#newBaAfterFile", "#newBaAfterPreview", "#newBaAfterHint");

  $("#quickAddBaForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ensureAuth()) return;
    const titleEl = $("#newBaTitle");
    const beforeEl = $("#newBaBeforeFile");
    const afterEl = $("#newBaAfterFile");
    const errEl = $("#newBaError");
    const btn = $("#newBaSubmitBtn");

    const title = titleEl.value.trim();
    const beforeFile = beforeEl?.files?.[0];
    const afterFile = afterEl?.files?.[0];

    if (!title) {
      if (errEl) errEl.textContent = "اكتب اسم المشروع أولاً.";
      return;
    }
    if (!beforeFile || !afterFile) {
      if (errEl) errEl.textContent = "اختر الصورتين: صورة (1️⃣ قبل التنسيق) وصورة (2️⃣ بعد التنسيق).";
      return;
    }
    if (errEl) errEl.textContent = "";
    if (btn) btn.disabled = true;
    beginSaveOp("⏳ جاري رفع صورتي قبل وبعد...");
    let beforeUrl = "";
    let afterUrl = "";
    try {
      [beforeUrl, afterUrl] = await Promise.all([
        uploadImageToStorage(beforeFile),
        uploadImageToStorage(afterFile),
      ]);
      siteData.baProjects.unshift({ title, beforeImage: beforeUrl, afterImage: afterUrl });
      await upsertSingleItem("baProjects", 0);
      await syncSortOrder("baProjects");
      saveLocalCache();
      titleEl.value = "";
      if (beforeEl) beforeEl.value = "";
      if (afterEl) afterEl.value = "";
      if ($("#newBaBeforePreview")) {
        $("#newBaBeforePreview").src = "";
        $("#newBaBeforePreview").hidden = true;
      }
      if ($("#newBaAfterPreview")) {
        $("#newBaAfterPreview").src = "";
        $("#newBaAfterPreview").hidden = true;
      }
      if ($("#newBaBeforeHint")) $("#newBaBeforeHint").hidden = false;
      if ($("#newBaAfterHint")) $("#newBaAfterHint").hidden = false;
      activeBaProjectIndex = 0;
      renderSite();
      endSaveOp(true, "✓ تم حفظ مشروع قبل وبعد");
      showToast("تم رفع وحفظ مشروع «قبل وبعد» بنجاح", "success");
    } catch (err) {
      if (beforeUrl) deleteStorageFileByUrl(beforeUrl);
      if (afterUrl) deleteStorageFileByUrl(afterUrl);
      if (errEl) errEl.textContent = err.message;
      endSaveOp(false, "⚠ تعذر حفظ المشروع");
      showToast(`تعذر حفظ المشروع: ${err.message}`, "error");
    } finally {
      if (btn) btn.disabled = false;
    }
  });
  $("#refreshInquiries")?.addEventListener("click", async () => {
    await loadInquiries();
    showToast("تم تحديث قائمة الطلبات", "info");
  });
  $("#cancelItemEdit")?.addEventListener("click", () => closeItemEditor(true));
  $("#cancelItemEditBtn")?.addEventListener("click", () => closeItemEditor(true));
  $("#closeItemEditorBackdrop")?.addEventListener("click", () => closeItemEditor(true));

  /* Dashboard Tabs */
  $("#dashTabs")?.addEventListener("click", (event) => {
    const tabBtn = event.target.closest(".dash-tab");
    if (!tabBtn) return;
    switchDashTab(tabBtn.dataset.tab);
  });

  /* Dashboard Gallery Filters */
  $("#dashGalleryFilters")?.addEventListener("click", (event) => {
    const pill = event.target.closest("[data-dash-filter]");
    if (!pill) return;
    activeDashGalleryFilter = pill.dataset.dashFilter;
    renderDashboard();
  });

  /* Multi-photo Gallery Upload */
  $("#multiGalleryUpload")?.addEventListener("change", async (event) => {
    const files = event.target.files;
    await handleMultiGalleryUpload(files);
    event.target.value = "";
  });

  /* Quick Inline Add: Review */
  $("#quickAddReviewForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ensureAuth()) return;
    const nameEl = $("#newReviewName");
    const textEl = $("#newReviewText");
    const name = nameEl.value.trim();
    const text = textEl.value.trim();
    if (!name || !text) return;

    const btn = event.target.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    beginSaveOp("⏳ جاري إضافة الرأي...");
    try {
      siteData.reviews.unshift({ name, text });
      await upsertSingleItem("reviews", 0);
      await syncSortOrder("reviews");
      saveLocalCache();
      nameEl.value = "";
      textEl.value = "";
      renderSite();
      endSaveOp(true, "✓ تم حفظ الرأي فوراً");
      showToast("تم إضافة وحفظ رأي العميل بنجاح", "success");
    } catch (err) {
      siteData.reviews.shift();
      endSaveOp(false, "⚠ تعذر الإضافة");
      showToast(`تعذر إضافة الرأي: ${err.message}`, "error");
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  /* Quick Inline Add: Article (with optional cover image) */
  $("#newArticleImageFile")?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    const nameEl = $("#newArticleImageName");
    if (nameEl) nameEl.textContent = file ? `تم اختيار: ${file.name}` : "";
  });

  $("#quickAddArticleForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ensureAuth()) return;
    const titleEl = $("#newArticleTitle");
    const summaryEl = $("#newArticleSummary");
    const contentEl = $("#newArticleContent");
    const fileEl = $("#newArticleImageFile");
    const nameEl = $("#newArticleImageName");
    const btn = $("#newArticleSubmitBtn");

    const title = titleEl.value.trim();
    const summary = summaryEl.value.trim();
    const content = contentEl.value.trim();
    if (!title || !content) return;

    if (btn) btn.disabled = true;
    beginSaveOp("⏳ جاري نشر المقال...");
    let uploadedCover = "";
    try {
      const file = fileEl?.files?.[0];
      if (file) uploadedCover = await uploadImageToStorage(file);

      siteData.articles.unshift({
        title,
        summary,
        content,
        coverImage: uploadedCover,
        createdAt: new Date().toISOString(),
      });
      await upsertSingleItem("articles", 0);
      await syncSortOrder("articles");
      saveLocalCache();
      titleEl.value = "";
      summaryEl.value = "";
      contentEl.value = "";
      if (fileEl) fileEl.value = "";
      if (nameEl) nameEl.textContent = "";
      renderSite();
      endSaveOp(true, "✓ تم نشر وحفظ المقال");
      showToast("تم نشر وحفظ المقال في قاعدة البيانات بنجاح", "success");
    } catch (err) {
      if (uploadedCover) deleteStorageFileByUrl(uploadedCover);
      siteData.articles.shift();
      endSaveOp(false, "⚠ تعذر نشر المقال");
      showToast(`تعذر نشر المقال: ${err.message}`, "error");
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  $("#closeArticleBackdrop")?.addEventListener("click", closeArticleModal);
  $("#closeArticleBtn")?.addEventListener("click", closeArticleModal);
  $("#closeArticleBottomBtn")?.addEventListener("click", closeArticleModal);
  $("#toggleAllArticlesBtn")?.addEventListener("click", () => {
    showAllArticles = !showAllArticles;
    renderArticles();
    observeReveals();
    if (!showAllArticles) {
      const topbarHeight = $(".topbar")?.offsetHeight || 80;
      const top = ($("#articles")?.getBoundingClientRect().top || 0) + window.pageYOffset - topbarHeight - 16;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });

  /* Quick Inline Add: Feature */
  $("#quickAddFeatureForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!ensureAuth()) return;
    const iconEl = $("#newFeatureIcon");
    const titleEl = $("#newFeatureTitle");
    const descEl = $("#newFeatureDesc");
    const icon = iconEl.value.trim() || "✓";
    const title = titleEl.value.trim();
    const description = descEl.value.trim();
    if (!title || !description) return;

    const btn = event.target.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    beginSaveOp("⏳ جاري إضافة الميزة...");
    try {
      siteData.features.unshift({ icon, title, description });
      await upsertSingleItem("features", 0);
      await syncSortOrder("features");
      saveLocalCache();
      iconEl.value = "✓";
      titleEl.value = "";
      descEl.value = "";
      renderSite();
      endSaveOp(true, "✓ تم حفظ الميزة فوراً");
      showToast("تم إضافة وحفظ الميزة بنجاح", "success");
    } catch (err) {
      siteData.features.shift();
      endSaveOp(false, "⚠ تعذر الإضافة");
      showToast(`تعذر إضافة الميزة: ${err.message}`, "error");
    } finally {
      if (btn) btn.disabled = false;
    }
  });

  /* Auto-save settings form (with Saudi WhatsApp auto-link) */
  const contentForm = $("#contentForm");
  if (contentForm) {
    contentForm.addEventListener("input", (event) => {
      if (event.target.name === "phone") {
        const waCandidate = toSaudiWhatsapp(event.target.value);
        if (waCandidate.length === 12 && /^9665\d{8}$/.test(waCandidate)) {
          contentForm.whatsapp.value = waCandidate;
        }
      }
      if (event.target.type === "file") return;
      if (!currentAdminUser || !sb) return;
      window.clearTimeout(settingsSaveTimer);
      setAutosaveState("saving", "⏳ جاري الحفظ...");
      settingsSaveTimer = window.setTimeout(() => saveDashboardSettings(false), 750);
    });
    contentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      window.clearTimeout(settingsSaveTimer);
      saveDashboardSettings(true);
    });
  }

  /* Remove hero image */
  $("#removeHeroImageBtn")?.addEventListener("click", async () => {
    if (!ensureAuth() || !siteData.heroImage) return;
    const ok = await askConfirm("هل تريد إزالة صورة الخلفية الرئيسية؟");
    if (!ok) return;
    beginSaveOp("⏳ جاري إزالة الصورة...");
    try {
      const oldUrl = siteData.heroImage;
      siteData.heroImage = "";
      if ($("#contentForm")?.heroImage) $("#contentForm").heroImage.value = "";
      await syncSettingsToSupabase();
      await deleteStorageFileByUrl(oldUrl);
      saveLocalCache();
      renderSite();
      endSaveOp(true, "✓ تم الإزالة");
      showToast("تم إزالة صورة الواجهة", "success");
    } catch (err) {
      endSaveOp(false, "⚠ تعذر الإزالة");
      showToast(err.message, "error");
    }
  });

  /* Warn if refreshing mid-upload/save */
  window.addEventListener("beforeunload", (event) => {
    if (activeSaveOps > 0) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  $("#itemEditor")?.addEventListener("submit", (event) => {
    event.preventDefault();
    saveItemEditor();
  });

  $("#adminLogoutBtn")?.addEventListener("click", async () => {
    if (sb) await sb.auth.signOut();
    currentAdminUser = null;
    inquiriesData = [];
    closeDashboard();
    updateModeBadges();
    showToast("تم تسجيل الخروج بأمان", "info");
  });

  /* Estimator Form with duplicate submit protection */
  const estimatorForm = $("#estimatorForm");
  if (estimatorForm) {
    estimatorForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const now = Date.now();
      if (now - lastInquirySubmitAt < 4000) {
        showToast("تم إرسال طلبك للتو، انتظر لحظة قبل المحاولة مجدداً.", "info");
        return;
      }
      lastInquirySubmitAt = now;

      const btn = estimatorForm.querySelector('button[type="submit"]');
      const space = $("#estSpaceType").value;
      const area = $("#estAreaSize").value;
      const district = $("#estDistrict")?.value || "داخل المدينة المنورة";
      const prefDay = $("#estPrefDay")?.value || "أقرب وقت ممكن";
      const prefTime = $("#estPrefTime")?.value || "الفترة الصباحية";
      const selectedServices = [...estimatorForm.querySelectorAll('input[type="checkbox"]:checked')].map(
        (cb) => cb.value
      );
      const servicesText = selectedServices.length ? selectedServices.join(" + ") : "غير محدد";

      if (btn) btn.disabled = true;
      submitInquiry({
        request_type: "estimator",
        district,
        space_type: space,
        area_size: area,
        services: selectedServices,
        preferred_day: prefDay,
        preferred_time: prefTime,
      });

      const message =
        `السلام عليكم، أود طلب معاينة مجانية وحساب تكلفة لتنسيق مساحة في المدينة المنورة:\n` +
        `• الحي: ${district}\n` +
        `• نوع المكان: ${space}\n` +
        `• المساحة: ${area}\n` +
        `• موعد المعاينة المفضل: ${prefDay}\n` +
        `• الفترة المفضلة للاتصال: ${prefTime}\n` +
        `• الخدمات المطلوبة: ${servicesText}`;

      window.open(whatsappHref(siteData.whatsapp || siteData.phone, message), "_blank", "noreferrer");
      showToast("تم تجهيز تفاصيل طلبك وتحويلك للواتساب بنجاح", "success");
      window.setTimeout(() => {
        if (btn) btn.disabled = false;
      }, 2500);
    });
  }

  /* Copy Phone Button (one-click copy for desktop & mobile visitors) */
  $("#copyPhoneBtn")?.addEventListener("click", async () => {
    const num = siteData.phone || "0541501032";
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(num);
      } else {
        const temp = document.createElement("textarea");
        temp.value = num;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }
      showToast(`تم نسخ رقم الجوال: ${num}`, "success");
    } catch {
      showToast(`رقم الجوال: ${num}`, "info");
    }
  });

  /* Night Mode Toggle (icon button — CSS swaps moon/sun SVG) */
  const nightToggle = $("#nightToggle");
  if (nightToggle) {
    nightToggle.addEventListener("click", () => {
      const isNight = document.body.classList.toggle("night-mode");
      nightToggle.setAttribute("aria-pressed", isNight ? "true" : "false");
      nightToggle.title = isNight ? "الوضع النهاري" : "الإضاءة الليلية";
    });
  }

  /* Before / After Slider */
  const baRange = $("#baRange");
  const baBefore = $("#baBefore");
  const baDivider = $("#baDivider");
  if (baRange && baBefore && baDivider) {
    baRange.addEventListener("input", (e) => {
      const val = e.target.value;
      baBefore.style.width = `${val}%`;
      baDivider.style.left = `${val}%`;
    });
  }

  /* Callback Modal with Saudi Phone Validation & Double-Submit Guard */
  const callbackModal = $("#callbackModal");
  const closeCallback = () => {
    if (!callbackModal) return;
    callbackModal.classList.remove("is-open");
    callbackModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if ($("#cbError")) $("#cbError").textContent = "";
  };
  const openCallback = () => {
    if (!callbackModal) return;
    callbackModal.classList.add("is-open");
    callbackModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  $("#callbackTrigger")?.addEventListener("click", openCallback);
  $("#barCallbackBtn")?.addEventListener("click", openCallback);
  $("#closeCallbackBackdrop")?.addEventListener("click", closeCallback);
  $("#closeCallbackButton")?.addEventListener("click", closeCallback);

  $("#callbackForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const errEl = $("#cbError");
    const submitBtn = $("#cbSubmitBtn");
    const name = $("#cbName").value.trim();
    const normalizedPhone = normalizeSaudiPhone($("#cbPhone").value);

    if (name.length < 2) {
      if (errEl) errEl.textContent = "يرجى كتابة الاسم بشكل صحيح.";
      return;
    }
    if (!normalizedPhone) {
      if (errEl) errEl.textContent = "يرجى إدخال رقم جوال سعودي صحيح يبدأ بـ 05 (10 أرقام).";
      return;
    }
    if (Date.now() - lastInquirySubmitAt < 4000) {
      if (errEl) errEl.textContent = "تم استلام طلبك للتو، انتظر ثوانٍ قليلة.";
      return;
    }
    lastInquirySubmitAt = Date.now();
    if (errEl) errEl.textContent = "";
    if (submitBtn) submitBtn.disabled = true;

    submitInquiry({
      request_type: "callback",
      customer_name: name,
      phone: normalizedPhone,
    });

    const msg =
      `السلام عليكم، أود طلب معاينة مجانية واستشارة هاتفية داخل المدينة المنورة:\n` +
      `• الاسم: ${name}\n` +
      `• رقم الجوال: ${normalizedPhone}`;
    closeCallback();
    $("#callbackForm").reset();
    window.open(whatsappHref(siteData.whatsapp || siteData.phone, msg), "_blank", "noreferrer");
    showToast("تم تسجيل طلب الاتصال وتحويلك للواتساب بنجاح", "success");
    window.setTimeout(() => {
      if (submitBtn) submitBtn.disabled = false;
    }, 2500);
  });

  /* Hero Image Upload (saves immediately) */
  $("#heroImageFile")?.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    const errEl = $("#heroImageError");
    if (!file || !ensureAuth()) return;
    beginSaveOp("⏳ جاري رفع صورة الواجهة...");
    try {
      if (errEl) errEl.textContent = "جاري رفع وحفظ صورة الواجهة...";
      const oldUrl = siteData.heroImage;
      const url = await uploadImageToStorage(file);
      $("#contentForm").heroImage.value = url;
      siteData.heroImage = url;
      await syncSettingsToSupabase();
      if (oldUrl) await deleteStorageFileByUrl(oldUrl);
      saveLocalCache();
      if (errEl) errEl.textContent = "";
      renderSite();
      endSaveOp(true, "✓ تم حفظ صورة الواجهة");
      showToast("تم رفع وحفظ صورة الواجهة بنجاح", "success");
    } catch (error) {
      endSaveOp(false, "⚠ فشل رفع الصورة");
      if (errEl) errEl.textContent = error.message;
      showToast(error.message, "error");
    } finally {
      event.target.value = "";
    }
  });

  /* Item Editor Uploads (auto-saves immediately when editing existing items!) */
  $("#editorImageFile")?.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    const errEl = $("#editorError");
    if (!file) return;
    beginSaveOp("⏳ جاري رفع الصورة...");
    try {
      if (errEl) errEl.textContent = "جاري رفع الصورة...";
      if (editorFileUrl) await deleteStorageFileByUrl(editorFileUrl);
      editorFileUrl = await uploadImageToStorage(file);
      const type = $("#editorType").value;
      const index = Number($("#editorIndex").value);
      const collectionKey = getCollectionKey(type);

      if (type === "baProject") {
        const prev = $("#editorAfterPreview");
        if (prev) {
          prev.src = editorFileUrl;
          prev.classList.add("is-visible");
        }
      } else {
        $("#editorPreview").src = editorFileUrl;
        $("#editorPreview").classList.add("is-visible");
      }

      if (!editorIsNew && siteData[collectionKey]?.[index]) {
        const item = siteData[collectionKey][index];
        const field = type === "baProject" ? "afterImage" : "image";
        const oldUrl = item[field];
        item[field] = editorFileUrl;
        editorFileUrl = "";
        await upsertSingleItem(collectionKey, index);
        if (oldUrl) await deleteStorageFileByUrl(oldUrl);
        saveLocalCache();
        renderSite();
        endSaveOp(true, "✓ تم حفظ الصورة فوراً");
        showToast("تم تحديث وحفظ الصورة فوراً", "success");
      } else {
        endSaveOp(true, "✓ جاهزة للحفظ");
      }
      if (errEl) errEl.textContent = "";
    } catch (error) {
      endSaveOp(false, "⚠ فشل الرفع");
      if (errEl) errEl.textContent = error.message;
      showToast(error.message, "error");
    } finally {
      event.target.value = "";
    }
  });

  $("#editorBeforeImageFile")?.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    const errEl = $("#editorError");
    if (!file) return;
    beginSaveOp("⏳ جاري رفع صورة قبل...");
    try {
      if (errEl) errEl.textContent = "جاري رفع صورة قبل...";
      if (editorBeforeFileUrl) await deleteStorageFileByUrl(editorBeforeFileUrl);
      editorBeforeFileUrl = await uploadImageToStorage(file);
      const prev = $("#editorBeforePreview");
      if (prev) {
        prev.src = editorBeforeFileUrl;
        prev.classList.add("is-visible");
      }
      const index = Number($("#editorIndex").value);
      if (!editorIsNew && siteData.baProjects?.[index]) {
        const oldUrl = siteData.baProjects[index].beforeImage;
        siteData.baProjects[index].beforeImage = editorBeforeFileUrl;
        editorBeforeFileUrl = "";
        await upsertSingleItem("baProjects", index);
        if (oldUrl) await deleteStorageFileByUrl(oldUrl);
        saveLocalCache();
        renderSite();
        endSaveOp(true, "✓ تم حفظ صورة قبل فوراً");
        showToast("تم حفظ صورة «قبل التنسيق» فوراً", "success");
      } else {
        endSaveOp(true, "✓ جاهزة للحفظ");
      }
      if (errEl) errEl.textContent = "";
    } catch (error) {
      endSaveOp(false, "⚠ فشل الرفع");
      if (errEl) errEl.textContent = error.message;
      showToast(error.message, "error");
    } finally {
      event.target.value = "";
    }
  });

  $("#editorVideoFile")?.addEventListener("change", async (event) => {
    const file = event.target.files[0];
    const errEl = $("#editorError");
    const statusEl = $("#editorVideoStatus");
    if (!file) return;
    beginSaveOp("⏳ جاري رفع الفيديو...");
    try {
      if (errEl) errEl.textContent = "";
      if (statusEl) statusEl.textContent = "جاري رفع الفيديو...";
      if (editorVideoFileUrl) await deleteStorageFileByUrl(editorVideoFileUrl);
      editorVideoFileUrl = await uploadVideoToStorage(file);
      const index = Number($("#editorIndex").value);
      if (!editorIsNew && siteData.videos?.[index]) {
        const oldUrl = siteData.videos[index].videoFile;
        siteData.videos[index].videoFile = editorVideoFileUrl;
        editorVideoFileUrl = "";
        await upsertSingleItem("videos", index);
        if (oldUrl) await deleteStorageFileByUrl(oldUrl);
        saveLocalCache();
        renderSite();
        if (statusEl) statusEl.textContent = "✅ تم رفع وحفظ الفيديو فوراً.";
        endSaveOp(true, "✓ تم حفظ الفيديو فوراً");
        showToast("تم رفع وحفظ الفيديو بنجاح", "success");
      } else {
        if (statusEl && editorVideoFileUrl) {
          statusEl.textContent = "✅ تم رفع الفيديو بنجاح — اضغط «حفظ».";
        }
        endSaveOp(true, "✓ جاهز للحفظ");
      }
    } catch (error) {
      endSaveOp(false, "⚠ فشل رفع الفيديو");
      if (statusEl) statusEl.textContent = "";
      if (errEl) errEl.textContent = error.message;
      showToast(error.message, "error");
    } finally {
      event.target.value = "";
    }
  });

  /* Admin Login Submit (Supabase Auth ONLY) */
  $("#adminLoginForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const errEl = $("#adminLoginError");
    const submitBtn = $("#adminLoginSubmit");
    const email = $("#adminEmailInput").value.trim();
    const password = $("#adminPasswordInput").value;
    errEl.textContent = "";

    if (!sb) {
      errEl.textContent = "يرجى ربط Supabase أولاً لتفعيل دخول الأدمن.";
      return;
    }
    if (!email || !password) {
      errEl.textContent = "أدخل البريد الإلكتروني وكلمة المرور.";
      return;
    }
    if (submitBtn) submitBtn.disabled = true;
    try {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const { data: adminRow } = await sb
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();
      if (!adminRow) {
        await sb.auth.signOut();
        throw new Error("هذا الحساب غير مصرح له بإدارة الموقع.");
      }
      currentAdminUser = data.user;
      updateModeBadges();
      openDashboard();
      showToast("مرحباً بك في لوحة التحكم", "success");
    } catch (err) {
      errEl.textContent = err.message || "بيانات الدخول غير صحيحة.";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  /* Save Dashboard Settings (keeps dashboard open!) */
  $("#saveDashboard")?.addEventListener("click", async () => {
    const saveBtn = $("#saveDashboard");
    window.clearTimeout(settingsSaveTimer);
    if (saveBtn) saveBtn.disabled = true;
    await saveDashboardSettings(true);
    if (saveBtn) saveBtn.disabled = false;
  });

  /* Delegated clicks */
  document.addEventListener("click", async (event) => {
    const categoryWorkLink = event.target.closest(".category-work-link");
    if (categoryWorkLink) {
      event.preventDefault();
      activeGalleryCategory = categoryWorkLink.dataset.categoryId || "all";
      renderGallery();
      const gallerySection = $("#gallery");
      if (gallerySection && !gallerySection.hidden) {
        const topbarHeight = $(".topbar")?.offsetHeight || 80;
        const targetTop = gallerySection.getBoundingClientRect().top + window.pageYOffset - topbarHeight - 16;
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      } else {
        showToast("سيتم إضافة صور هذا القسم قريباً", "info");
      }
      $("#mainNav")?.classList.remove("is-open");
      return;
    }

    const link = event.target.closest('a[href^="#"]');
    if (link) {
      const href = link.getAttribute("href");
      if (href && href !== "#") {
        const target = document.querySelector(href);
        if (target && !target.hidden) {
          event.preventDefault();
          const topbarHeight = $(".topbar")?.offsetHeight || 80;
          const targetTop = target.getBoundingClientRect().top + window.pageYOffset - topbarHeight - 16;
          window.scrollTo({ top: targetTop, behavior: "smooth" });
          $("#mainNav")?.classList.remove("is-open");
        }
      }
    }

    const baTab = event.target.closest(".ba-project-tab");
    if (baTab) {
      activeBaProjectIndex = Number(baTab.dataset.baIndex);
      renderBaProjects();
      return;
    }

    const filterButton = event.target.closest(".gallery-filter");
    if (filterButton) {
      activeGalleryCategory = filterButton.dataset.categoryId;
      renderGallery();
      return;
    }

    const galleryThumb = event.target.closest(".gallery-thumb, .gallery-card");
    if (galleryThumb) {
      openLightbox(Number(galleryThumb.dataset.galleryIndex));
      return;
    }

    const articleCard = event.target.closest(".article-card");
    if (articleCard) {
      openArticleModal(Number(articleCard.dataset.articleIndex));
      return;
    }

    const delInquiryBtn = event.target.closest("[data-delete-inquiry]");
    if (delInquiryBtn && ensureAuth()) {
      const ok = await askConfirm("هل تريد حذف هذا الطلب من القائمة؟");
      if (!ok) return;
      const id = delInquiryBtn.dataset.deleteInquiry;
      const { error } = await sb.from("inquiry_requests").delete().eq("id", id);
      if (error) {
        showToast(`تعذر حذف الطلب: ${error.message}`, "error");
        return;
      }
      await loadInquiries();
      showToast("تم حذف الطلب", "success");
      return;
    }

    const actionButton = event.target.closest("[data-action]");
    if (!actionButton) return;
    const item = actionButton.closest(".dash-item");
    if (!item) return;
    const type = item.dataset.type;
    const index = Number(item.dataset.index);
    const action = actionButton.dataset.action;
    if (action === "edit") {
      editorIsNew = false;
      openItemEditor(type, index);
    }
    if (action === "delete") deleteItem(type, index);
    if (action === "up" || action === "down") reorderItem(type, index, action);
  });

  /* Inquiry status change + Quick 1-click image replace + Inline auto-save */
  document.addEventListener("change", async (event) => {
    const quickFile = event.target.closest("[data-quick-replace]");
    if (quickFile) {
      const file = quickFile.files?.[0];
      const kind = quickFile.dataset.quickReplace;
      const idx = Number(quickFile.dataset.index);
      if (file) await quickReplaceImage(kind, idx, file);
      quickFile.value = "";
      return;
    }

    const inlineEl = event.target.closest("[data-inline-field]");
    if (inlineEl) {
      const card = inlineEl.closest(".dash-item");
      if (!card) return;
      await saveInlineField(card.dataset.type, Number(card.dataset.index), inlineEl.dataset.inlineField, inlineEl.value);
      return;
    }

    const sel = event.target.closest(".inquiry-status-select");
    if (!sel || !ensureAuth()) return;
    beginSaveOp("⏳ جاري تحديث الحالة...");
    const { error } = await sb.from("inquiry_requests").update({ status: sel.value }).eq("id", sel.dataset.inquiryId);
    if (error) {
      endSaveOp(false, "⚠ تعذر التحديث");
      showToast(`تعذر تحديث حالة الطلب: ${error.message}`, "error");
      return;
    }
    await loadInquiries();
    endSaveOp(true, "✓ تم تحديث الحالة");
    showToast("تم تحديث حالة الطلب", "success");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches("input[data-inline-field]")) {
      event.preventDefault();
      event.target.blur();
    }
  });

  /* Keyboard shortcuts */
  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      if (currentAdminUser) openDashboard();
      else openAdminLogin();
    }
    if (event.key === "ArrowRight" && $("#lightbox").classList.contains("is-open")) moveLightbox(1);
    if (event.key === "ArrowLeft" && $("#lightbox").classList.contains("is-open")) moveLightbox(-1);
    if (event.key === "Escape") {
      if ($("#confirmModal")?.classList.contains("is-open")) {
        resolveConfirm(false);
        return;
      }
      if ($("#itemEditorModal")?.classList.contains("is-open")) {
        closeItemEditor(true);
        return;
      }
      if ($("#articleModal")?.classList.contains("is-open")) {
        closeArticleModal();
        return;
      }
      closeAdminLogin();
      closeDashboard();
      closeLightbox();
      closeCallback();
      window.closeFononVideoModal?.();
    }
  });

  window.addEventListener("scroll", () => {
    $("#topbar")?.classList.toggle("scrolled", window.scrollY > 40);
  });
}

function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.1 }
  );
  $$(".reveal").forEach((element) => revealObserver.observe(element));
}

/* ==========================================================================
   3D HERO & INTERACTIVE UI ENGINES
   ========================================================================== */
function initHero3DEngine() {
  const canvas = $("#hero3dCanvas");
  // Skip heavy WebGL 3D background on mobile screens & reduced-motion for fast loading and battery saving
  const isSmallScreen = window.innerWidth <= 640;
  const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!canvas || typeof THREE === "undefined" || isSmallScreen || prefersReduced) {
    if (canvas) canvas.style.display = "none";
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 1000);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  scene.add(new THREE.AmbientLight(0xf6f4ef, 0.9));
  const dirLight = new THREE.DirectionalLight(0x4b7462, 1.1);
  dirLight.position.set(5, 10, 7);
  scene.add(dirLight);
  const goldLight = new THREE.PointLight(0xc2a572, 1.4, 22);
  goldLight.position.set(-4, -2, 4);
  scene.add(goldLight);

  const leafGroup = new THREE.Group();
  function createLeafMesh(color, scale) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.5, 0.8, 1.2, 1.5, 0, 2.5);
    shape.bezierCurveTo(-1.2, 1.5, -0.5, 0.8, 0, 0);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.05,
      bevelThickness: 0.05,
    });
    const material = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.28,
      metalness: 0.25,
      shadowSide: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.set(scale, scale, scale);
    return mesh;
  }

  const leaves = [];
  const leafColors = [0x2d5a47, 0x3f6e59, 0xb89b6a, 0x557e6a];
  for (let i = 0; i < 10; i++) {
    const leaf = createLeafMesh(leafColors[i % leafColors.length], 0.4 + Math.random() * 0.35);
    leaf.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 6);
    leaf.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    leaf.userData = {
      rotSpeedX: (Math.random() - 0.5) * 0.016,
      rotSpeedY: (Math.random() - 0.5) * 0.016,
      initialY: leaf.position.y,
    };
    leafGroup.add(leaf);
    leaves.push(leaf);
  }

  const mainOrb = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.68, 2),
    new THREE.MeshStandardMaterial({ color: 0x355e4c, roughness: 0.42, metalness: 0.15, emissive: 0x14261e })
  );
  mainOrb.position.set(3, 1, 1);
  leafGroup.add(mainOrb);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(1.24, 0.032, 16, 100),
    new THREE.MeshBasicMaterial({ color: 0xb89b6a, wireframe: true, transparent: true, opacity: 0.48 })
  );
  ring.position.set(3, 1, 1);
  leafGroup.add(ring);
  scene.add(leafGroup);

  const particleCount = 80;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20;
    positions[i + 1] = (Math.random() - 0.5) * 15;
    positions[i + 2] = (Math.random() - 0.5) * 10;
  }
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({ color: 0xd9cbb0, size: 0.045, transparent: true, opacity: 0.42 })
  );
  scene.add(particles);

  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    camera.position.x += (mouseX * 1.4 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 1.4 - camera.position.y) * 0.05;
    camera.lookAt(0, 0, 0);
    ring.rotation.x = t * 0.48;
    ring.rotation.y = t * 0.78;
    mainOrb.rotation.y = t * 0.3;
    leaves.forEach((leaf) => {
      leaf.rotation.x += leaf.userData.rotSpeedX;
      leaf.rotation.y += leaf.userData.rotSpeedY;
      leaf.position.y = leaf.userData.initialY + Math.sin(t * 2 + leaf.position.x) * 0.3;
    });
    particles.rotation.y = t * 0.04;
    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    if (!canvas) return;
    camera.aspect = canvas.clientWidth / Math.max(1, canvas.clientHeight);
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });
}

function init3DTiltEngine() {
  // Skip 3D mouse-tilt on touch devices and on category cards so action buttons always respond cleanly
  if (window.matchMedia?.("(pointer: coarse)").matches) return;
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest(".tilt-card, .feature-card, .step-card, .review-card");
    if (!card) return;
    if (e.target.closest("a, button, .category-actions")) {
      card.style.transform = "";
      return;
    }
    const rect = card.getBoundingClientRect();
    const rotateX = ((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -5;
    const rotateY = ((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 5;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
  });
  document.addEventListener("mouseout", (e) => {
    const card = e.target.closest(".tilt-card, .feature-card, .step-card, .review-card");
    if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
  });
}

function initGlowCursorEngine() {
  const dot = $("#glowCursorDot");
  const ring = $("#glowCursorRing");
  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function renderCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(renderCursor);
  }
  renderCursor();

  document.addEventListener("mouseover", (e) => {
    const interactive = e.target.closest(
      "button, a, .category-card, .gallery-thumb, .video-card.is-playable, .step-card, .tilt-card"
    );
    document.body.classList.toggle("glow-cursor-hover", Boolean(interactive));
  });
}

function initVideoModalEngine() {
  const modal = $("#videoModal");
  const card = modal?.querySelector(".video-modal-card");
  const iframe = $("#videoModalIframe");
  const player = $("#videoModalPlayer");
  const title = $("#videoModalTitle");
  const waLink = $("#videoModalWhatsapp");
  if (!modal) return;

  function openVideoModal(videoData) {
    if (!videoData) return;
    const embedUrl = getYouTubeEmbedUrl(videoData.url);
    const hasFile = Boolean(videoData.videoFile);
    if (!embedUrl && !hasFile) return;

    card?.classList.toggle("is-vertical-modal", videoData.orientation === "vertical");

    if (hasFile && player) {
      iframe.hidden = true;
      iframe.src = "";
      player.hidden = false;
      player.src = videoData.videoFile;
      player.play().catch(() => {});
    } else if (embedUrl && iframe) {
      if (player) {
        player.pause();
        player.src = "";
        player.hidden = true;
      }
      iframe.hidden = false;
      iframe.src = `${embedUrl}?autoplay=1`;
    }

    if (title) title.textContent = videoData.title || "تنفيذ مشروع";
    if (waLink) {
      waLink.href = whatsappHref(
        siteData.whatsapp || siteData.phone,
        `مرحباً فنون لتنسيق الحدائق بالمدينة المنورة، أود الاستفسار وطلب تصميم وتنفيذ مثل مشروع: ${videoData.title || ""}`
      );
    }
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeVideoModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (iframe) iframe.src = "";
    if (player) {
      player.pause();
      player.src = "";
      player.hidden = true;
    }
  }
  window.closeFononVideoModal = closeVideoModal;

  $("#closeVideoModalBackdrop")?.addEventListener("click", closeVideoModal);
  $("#closeVideoModalBtn")?.addEventListener("click", closeVideoModal);

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest(".video-play-btn, .video-card.is-playable");
    if (!trigger) return;
    const idx = Number(trigger.dataset.videoIndex ?? trigger.closest(".video-card")?.dataset.videoIndex);
    if (Number.isNaN(idx)) return;
    openVideoModal(siteData.videos[idx]);
  });
}

function initFloatingActionBarEngine() {
  const bar = $("#floatingActionBar");
  const topBtn = $("#barTopBtn");
  if (!bar) return;
  updateContactLinks();
  topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => bar.classList.toggle("is-visible", window.scrollY > 300));
}

function initInteractiveEnginesOnce() {
  if (enginesInitialized) return;
  enginesInitialized = true;
  initHero3DEngine();
  init3DTiltEngine();
  initGlowCursorEngine();
  initVideoModalEngine();
  initFloatingActionBarEngine();
}

/* ==========================================================================
   BOOT
   ========================================================================== */
closeAdminLogin();
closeDashboard();
closeLightbox();
bindEvents();
renderSite();
initInteractiveEnginesOnce();

if (sb) {
  loadFromSupabase();
  verifyAdminSession().then((user) => {
    currentAdminUser = user;
    updateModeBadges();
    if (user) loadInquiries();
  });
  sb.auth.onAuthStateChange((_event, session) => {
    if (!session?.user) {
      currentAdminUser = null;
      updateModeBadges();
    }
  });
}
