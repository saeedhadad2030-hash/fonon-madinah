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
    "نصمم وننفذ حدائق الفلل، الأحواش، الأسطح، الاستراحات، العشب الصناعي والطبيعي، الشلالات، المظلات والسواتر، وأعمال البلاط والبورسلين في المدينة المنورة وينبع البحر والعيص والعلا ومهد الذهب وبدر والحناكية بأسلوب عصري متقن.",
  heroImage: "",
  phone: "0541501032",
  whatsapp: "966541501032",
  location: "المدينة المنورة، ينبع البحر، العيص، العلا، مهد الذهب، بدر، الحناكية",
  contactText:
    "أرسل لنا المدينة والحي ومساحة المكان أو صورة منه، وسنقترح عليك تصوراً مبدئياً مناسباً للميزانية وأجواء المنطقة.",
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
    { label: "الفيديوهات", href: "#videos" },
    { label: "قبل وبعد", href: "#transformation" },
    { label: "المقالات", href: "#articles" },
    { label: "تواصل معنا", href: "#contact" },
  ],
  badges: ["المدينة المنورة وضواحيها", "مقاومة لحرارة الشمس", "معاينة مجانية", "ضمان بعد التسليم"],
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
let activePortfolioTab = "photos";
let galleryViewMode = "albums";
let showAllVideos = false;
let activeVideoFilter = "all";
const FAVORITES_STORAGE_KEY = "fonon_favorites_v1";
const HEART_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;

function triggerHaptic(ms = 12) {
  try {
    if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
      navigator.vibrate(ms);
    }
  } catch { }
}

async function shareContent({ title, text, url }) {
  triggerHaptic(10);
  const shareUrl = url || window.location.href;
  const payload = { title: title || "فنون لتنسيق الحدائق", text: text || "", url: shareUrl };
  try {
    if (navigator.share) {
      await navigator.share(payload);
      return;
    }
  } catch (err) {
    if (err && err.name === "AbortError") return;
  }
  try {
    await navigator.clipboard.writeText(`${text ? text + " — " : ""}${shareUrl}`);
    showToast("تم نسخ الرابط للمشاركة", "success");
  } catch {
    showToast("انسخ الرابط من شريط العنوان للمشاركة", "info");
  }
}

function loadFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites(list) {
  try {
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(list));
  } catch { }
}

function isFavoriteItem(key) {
  return loadFavorites().some((item) => item.key === key);
}

function toggleFavoriteItem(item) {
  if (!item || !item.key) return false;
  triggerHaptic(16);
  const list = loadFavorites();
  const idx = list.findIndex((x) => x.key === item.key);
  let saved = false;
  if (idx >= 0) {
    list.splice(idx, 1);
    showToast("تمت الإزالة من المفضلة", "info");
  } else {
    list.unshift({
      key: item.key,
      type: item.type === "video" ? "video" : "photo",
      title: String(item.title || "تصميم فنون"),
      image: item.image || "",
      meta: item.meta || "",
    });
    saved = true;
    showToast("تم الحفظ في مفضلتك ❤️", "success");
  }
  saveFavorites(list);
  syncFavoriteUI();
  return saved;
}

function syncFavoriteUI() {
  const list = loadFavorites();
  const count = list.length;
  const tabBadge = $("#favCountBadge");
  const tabBtn = $("#favoritesTabBtn");
  const floatBtn = $("#floatingFavBtn");
  const floatCount = $("#floatingFavCount");
  if (tabBadge) tabBadge.textContent = String(count);
  if (tabBtn) tabBtn.classList.toggle("has-items", count > 0);
  if (floatCount) floatCount.textContent = String(count);
  if (floatBtn) floatBtn.hidden = count === 0;

  $$(".media-fav-btn[data-fav-key]").forEach((btn) => {
    const active = list.some((x) => x.key === btn.dataset.favKey);
    btn.classList.toggle("is-saved", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });

  if (typeof window.__syncLightboxFav === "function") window.__syncLightboxFav();
  if (typeof window.__syncReelFav === "function") window.__syncReelFav();
}

function renderFavoritesModal() {
  const container = $("#favoritesList");
  const footer = $("#favoritesFooter");
  const sendBtn = $("#favoritesSendWaBtn");
  if (!container) return;
  const list = loadFavorites();
  if (!list.length) {
    container.innerHTML = `<div class="fav-empty">لم تحفظ أي تصميم بعد.<br>اضغط علامة القلب ❤️ على أي صورة أو فيديو لإضافته هنا وإرسال اختياراتك مرة واحدة.</div>`;
    if (footer) footer.hidden = true;
    return;
  }
  if (footer) footer.hidden = false;
  container.innerHTML = list
    .map(
      (item, idx) => `
        <div class="fav-row">
          <img src="${escapeHtml(safeUrl(item.image || "assets/hero-garden-1.webp", "assets/hero-garden-1.webp"))}" alt="${escapeHtml(item.title)}" loading="lazy" />
          <div class="fav-row-info">
            <small>${item.type === "video" ? "فيديو ريلز" : escapeHtml(item.meta || "صورة عمل")}</small>
            <strong>${escapeHtml(item.title)}</strong>
          </div>
          <button class="fav-remove-btn" type="button" data-fav-remove-idx="${idx}" aria-label="إزالة">×</button>
        </div>
      `
    )
    .join("");
  if (sendBtn) {
    const lines = list.map((item, i) => `${i + 1}. [${item.type === "video" ? "فيديو" : "صورة"}] ${item.title}`).join("\n");
    sendBtn.href = whatsappHref(
      siteData.whatsapp || siteData.phone || defaultData.whatsapp,
      `السلام عليكم فنون لتنسيق الحدائق بالمدينة المنورة،\nدي قائمة التصاميم التي أعجبتني من الموقع وأرغب في الاستفسار عنها:\n${lines}`
    );
  }
}

function isNewReelVideo(v) {
  return /reel-(18|19|20|21|22|23|24|25)\.mp4/i.test(String(v?.videoFile || ""));
}

function matchesVideoFilter(v, filter) {
  if (!filter || filter === "all") return true;
  const t = String(v?.title || "");
  if (filter === "majlis") return /مجلس|زجاجي/.test(t);
  if (filter === "pergola") return /برجول|مظل|جلس|أرجوح|منصة خشب/.test(t);
  if (filter === "waterfall") return /شلال|نافور/.test(t);
  if (filter === "plants") return /زراع|حوض|أحواض|نخيل|عشب|إضاءة|نبات|مسبح|مدخل/.test(t);
  if (filter === "tiles") return /بلاط|بورسلين|سيراميك|أرضية/.test(t);
  return true;
}

function getFilteredVideosList() {
  const all = siteData.videos || [];
  return all
    .map((v, originalIndex) => ({ ...v, originalIndex }))
    .filter((v) => matchesVideoFilter(v, activeVideoFilter));
}
const VIDEOS_INITIAL_COUNT = 6;
let activeReviewIndex = 0;
let articlesViewMode = "tree";
let activeTreeLeafIndex = 0;
let showAllArticles = false;
const ARTICLES_INITIAL_COUNT = 6;
const builtInGardenTips = [
  {
    title: "كيف تحافظ على برودة ولون العشب الصناعي؟",
    summary: "خطوات أسبوعية بسيطة لإزالة الغبار وحفظ النعومة طوال صيف المدينة المنورة.",
    content:
      "العشب الصناعي المصمّم بحماية UV يتحمّل حرارة الشمس العالية، لكن للمحافظة على شكله الجديد لسنوات يُنصح برشّه بخفة بالماء في وقت مبكر أو بعد الغروب مرة أسبوعياً لإزالة الغبار المتراكم.\n\nكما يساعد تمشيط الشعيرات بفرشاة بلاستيكية ناعمة عكس اتجاهها كل أسبوعين على بقاء العشب واقفاً وممتلئاً، مع تجنب وضع الفحم أو الأجسام شديدة السخونة مباشرة عليه.",
    coverImage: "assets/categories/grass.webp",
    isBuiltIn: true,
  },
  {
    title: "أفضل أوقات الري الذكي في أجواء المدينة",
    summary: "متى تسقي حديقتك لتقليل تبخّر الماء وحماية الجذور من الإجهاد الحراري؟",
    content:
      "الوقت الذهبي للري في المدينة المنورة هو ما بين الفجر وحتى قبل شروق الشمس بساعة، أو بعد صلاة المغرب. في هاتين الفترتين تنخفض نسبة التبخر بشكل كبير وتصل الرطوبة للجذور بفعالية.\n\nاستخدام شبكات الري بالتنقيط مع مؤقّت أوتوماتيكي يوفّر حتى 40% من استهلاك المياه ويمنح النباتات انتظاماً يحافظ على اخضرارها طوال العام.",
    coverImage: "assets/categories/roofs.webp",
    isBuiltIn: true,
  },
  {
    title: "إطالة عمر البرجولات والمظلات الخارجية",
    summary: "نصائح سريعة لحماية الخشب المعالج والحديد والدهانات من الشمس والغبار.",
    content:
      "للحفاظ على جمال البرجولات والجلسات الخارجية، يُفضّل غسل السقف والأعمدة بماء هادئ كل شهر لإزالة طبقة الغبار قبل التصاقها، وفحص نقاط تصريف المياه والتوصيلات الكهربائية للإضاءة المخفية.\n\nوفي حال وجود عناصر خشبية أو بديل خشب مكشوفة للشمس المباشرة طوال اليوم، فإن تجديد طبقة الحماية الشفافة سنوياً يحافظ على لونها الدافئ وملمسها الأنيق.",
    coverImage: "assets/categories/pergolas.webp",
    isBuiltIn: true,
  },
  {
    title: "سرّ بقاء الشلالات والنوافير صافية بدون روائح",
    summary: "روتين شهري مختصر للمضخة والفلاتر ونسبة تعويض الماء المتبخر.",
    content:
      "ارتفاع الحرارة يزيد سرعة تبخر الماء في الشلالات الجدارية، لذلك من المهم تعويض منسوب الماء أسبوعياً حتى لا تعمل المضخة على الجاف.\n\nتنظيف الفلتر الإسفنجي للمضخة كل 3 إلى 4 أسابيع مع تجديد الماء كاملاً مرة كل شهر ونصف يمنع تكوّن الترسبات الكلسية ويحافظ على صوت الماء النقي وصفاء الإضاءة الغاطسة.",
    coverImage: "assets/categories/waterfalls.webp",
    isBuiltIn: true,
  },
  {
    title: "معايير تركيب البورسلين الخارجي بدون هبوط",
    summary: "أهم 3 أسرار تضمن استواء أرضيات الأحواش ومقاومتها للشمس والمياه.",
    content:
      "الأرضية الخارجية الناجحة تبدأ بتجهيز الميول الصحيحة لتصريف مياه الغسيل والأمطار نحو الصفايات المخفية، ثم اختيار غراء خارجي مخصص يتحمّل التمدد الحراري.\n\nاستخدام ميزان الليزر مع كلبسات التوازن يضمن سطحاً مستوياً خالياً من الفروقات (الشفط)، مع ترك فواصل تمدد مدروسة ومملوءة بترويبة مقاومة للماء والأشعة فوق البنفسجية.",
    coverImage: "assets/categories/tiles.webp",
    isBuiltIn: true,
  },
];
let lightboxHistoryPushed = false;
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

let lastAdsConversionAt = 0;
function trackAdsConversion(source) {
  const now = Date.now();
  if (now - lastAdsConversionAt < 3000) return;
  lastAdsConversionAt = now;
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-18661524631/KBUzCKmYydYdEJeJwcJF",
      value: 1.0,
      currency: "EGP",
      event_label: source || "lead",
    });
  }
}

function getCategoryTitle(categoryId) {
  return siteData.categories.find((c) => c.id === categoryId)?.title || "كل الأعمال";
}

function imageMarkup(src, alt) {
  const safeSrc = escapeHtml(safeUrl(src || placeholderCardSvg, placeholderCardSvg));
  return `<img src="${safeSrc}" alt="${escapeHtml(alt)}" loading="lazy" decoding="async" onerror="this.src='${placeholderCardSvg}'" />`;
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
    renderInquiries();
    return;
  }
  const { data, error } = await sb
    .from("inquiry_requests")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);
  if (!error) inquiriesData = data || [];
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
      sb.functions.invoke("notify-inquiry", { body: { inquiry_id: data.id } }).catch(() => { });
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

  ["#whatsappButton", "#whatsappFooter", "#barWhatsappBtn", "#servicesCtaWa", "#grassVerdictWa", "#offerModalWa"].forEach((sel) => {
    const el = $(sel);
    if (el) el.href = wa;
  });
  ["#callButton", "#callFooter", "#barCallBtn", "#offerModalCall"].forEach((sel) => {
    const el = $(sel);
    if (el) el.href = tel;
  });
  const distWa = $("#districtLiveWa");
  if (distWa && !distWa.dataset.customArea) {
    distWa.href = whatsappHref(
      siteData.whatsapp || siteData.phone,
      "السلام عليكم فنون، أود حجز معاينة مجانية في المدينة المنورة."
    );
  }

  const igFooter = $("#instagramFooter");
  if (igFooter) {
    const handle = String(siteData.instagram || defaultData.instagram).replace(/^@/, "").replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").split("?")[0].replace(/\/$/, "");
    igFooter.href = `https://www.instagram.com/${handle}`;
  }
}

function renderSite() {
  const heroBgUrl = siteData.heroImage ? safeUrl(siteData.heroImage, "assets/hero-garden-1.webp") : "assets/hero-garden-1.webp";
  document.documentElement.style.setProperty("--hero-image", `url("${heroBgUrl}")`);
  const firstHeroSlideImg = document.querySelector('.hero-slide[data-slide-index="0"] img');
  if (firstHeroSlideImg && siteData.heroImage) {
    firstHeroSlideImg.src = safeUrl(siteData.heroImage, "assets/hero-garden-1.webp");
  }
  if ($("#heroTitle")) $("#heroTitle").textContent = siteData.heroTitle;
  if ($("#heroSubtitle")) $("#heroSubtitle").textContent = siteData.heroSubtitle;
  if ($("#contactText")) $("#contactText").textContent = siteData.contactText;
  if ($("#locationText")) $("#locationText").textContent = siteData.location;
  if ($("#workHoursText")) $("#workHoursText").textContent = siteData.workHours || "";
  if ($("#paymentMethodsText")) $("#paymentMethodsText").textContent = siteData.paymentMethods || "";

  updateContactLinks();

  if ($("#mainNav")) {
    const compactNavMap = {
      "#home": "الرئيسية",
      "#sections": "خدماتنا",
      "#gallery": "أعمالنا",
      "#transformation": "قبل وبعد",
      "#contact": "تواصل معنا",
    };
    const visibleNav = siteData.nav
      .filter((item) => {
        if (item.href === "#videos" || item.href === "#articles" || item.href === "#transformation") return false;
        if (item.href === "#gallery") return (siteData.gallery || []).length > 0 || (siteData.videos || []).length > 0;
        return true;
      })
      .map((item) => ({
        href: item.href,
        label: compactNavMap[item.href] || item.label,
      }));
    $("#mainNav").innerHTML = visibleNav
      .map((item) => `<a href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`)
      .join("");
  }
  if ($("#heroBadges")) {
    $("#heroBadges").innerHTML = siteData.badges.map((badge) => `<span>${escapeHtml(badge)}</span>`).join("");
  }

  if ($("#categoriesGrid")) {
    $("#categoriesGrid").innerHTML = siteData.categories
      .map((category, idx) => {
        const isEven = idx % 2 === 1;
        const count = (siteData.gallery || []).filter((g) => g.categoryId === category.id).length;
        const num = String(idx + 1).padStart(2, "0");
        const fallbackImg = (siteData.gallery || []).find((g) => g.categoryId === category.id && g.image)?.image || "";
        const coverSrc = category.image || fallbackImg;
        return `
          <article class="service-zigzag-row reveal ${isEven ? "is-even" : "is-odd"}">
            <div class="service-zigzag-media">
              <div class="service-offset-card ${isEven ? "is-gold" : "is-emerald"}" aria-hidden="true"></div>
              <div class="service-media-frame ${coverSrc ? "" : "is-placeholder"}">
                ${imageMarkup(coverSrc, category.title)}
                ${coverSrc ? "" : `<span class="media-placeholder-label">${escapeHtml(category.title)}</span>`}
                ${count > 0 ? `<span class="service-count-pill">${count} صورة</span>` : ""}
              </div>
            </div>
            <div class="service-zigzag-body">
              <span class="service-index-pill">${num}</span>
              <h3>${escapeHtml(category.title)}</h3>
              <p>${escapeHtml(category.description)}</p>
              <div class="service-zigzag-actions">
                <a class="btn btn-service-pill category-work-link" href="#gallery" data-category-id="${escapeHtml(category.id)}">
                  <span>استعرض أعمال القسم</span>
                  <span class="pill-arrow-circle" aria-hidden="true">‹</span>
                </a>
                <a class="service-call-link" href="${telHref(siteData.phone || defaultData.phone)}" aria-label="اتصل بنا على ${escapeHtml(siteData.phone || defaultData.phone)}">
                  اتصل للاستفسار
                </a>
              </div>
            </div>
          </article>
        `;
      })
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

  renderPortfolioState();
  renderStoriesBar();
  renderBaProjects();
  renderArticles();
  renderReviewsDeck();

  renderDashboard();
  updateModeBadges();
  observeReveals();
  if ($("#liveVideoCountStat")) {
    const vCount = (siteData.videos || []).length;
    if (vCount > 0) $("#liveVideoCountStat").textContent = String(vCount);
  }
  syncFavoriteUI();
  window.__rebuildServicesDots?.();
}

function renderReviewsDeck() {
  const reviewsSection = $("#reviews");
  const reviewsTrack = $("#reviewsTrack");
  const counterEl = $("#reviewsCounter");
  const controls = $("#reviewsDeckControls");
  if (!reviewsSection || !reviewsTrack) return;

  const reviews = siteData.reviews || [];
  if (!reviews.length) {
    reviewsSection.hidden = true;
    reviewsTrack.innerHTML = "";
    return;
  }

  reviewsSection.hidden = false;
  if (activeReviewIndex >= reviews.length) activeReviewIndex = 0;
  if (activeReviewIndex < 0) activeReviewIndex = reviews.length - 1;

  if (counterEl) counterEl.textContent = `${activeReviewIndex + 1} / ${reviews.length}`;
  if (controls) controls.hidden = reviews.length <= 1;

  const starsSvg = `<span class="deck-stars" aria-label="تقييم 5 من 5">★★★★★</span>`;
  reviewsTrack.innerHTML = reviews
    .map((review, idx) => {
      const diff = (idx - activeReviewIndex + reviews.length) % reviews.length;
      let stateClass = "is-hidden";
      if (diff === 0) stateClass = "is-active";
      else if (diff === 1 && reviews.length > 1) stateClass = "is-next";
      else if (diff === 2 && reviews.length > 2) stateClass = "is-after";

      return `
        <article class="deck-review-card ${stateClass}" data-review-index="${idx}">
          <div class="deck-card-top">
            ${starsSvg}
            <span class="deck-quote-mark" aria-hidden="true">“</span>
          </div>
          <p class="deck-review-text">${escapeHtml(review.text)}</p>
          <div class="deck-card-footer">
            <span class="deck-avatar" aria-hidden="true">${escapeHtml((review.name || "ع").trim().charAt(0))}</span>
            <div>
              <strong>${escapeHtml(review.name)}</strong>
              <small>عميل فنون • المدينة المنورة</small>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function estimateReadTime(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 160));
  if (mins === 1) return "قراءة دقيقة";
  if (mins === 2) return "قراءة دقيقتين";
  return `قراءة ${mins} دقائق`;
}

const seoFlagshipArticles = [
  {
    title: "كيف تختار أفضل شركة تنسيق حدائق بالمدينة المنورة؟",
    summary: "دليل عملي بأهم المعايير التي تميّز أفضل شركة تنسيق حدائق في المدينة المنورة من حيث الخامات والضمان ودقة التنفيذ.",
    content:
      "عند البحث عن أفضل شركة تنسيق حدائق بالمدينة المنورة، لا يكفي النظر إلى السعر فقط؛ لأن حرارة الصيف والغبار في المنطقة تفرض معايير واضحة تضمن بقاء الحديقة جميلة لسنوات.\n\n1. جودة الخامات المقاومة للشمس (UV): تأكد أن العشب الصناعي بكثافة عالية ومقاوم للأشعة فوق البنفسجية حتى لا يبهت لونه بعد أول صيف.\n2. أعمال سابقة موثّقة على الطبيعة: اطلب مشاهدة صور وفيديوهات حقيقية لمشاريع منفذة داخل أحياء المدينة مثل العوالي والعزيزية وشوران والهجرة.\n3. استواء البورسلين والميول الدقيقة: في الأحواش والأسطح يجب استخدام ميزان الليزر وكلبسات التوازن مع مراعاة تصريف المياه.\n4. معاينة مجانية وتخطيط واضح قبل التنفيذ: الشركة المحترفة تبدأ بزيارة الموقع ورفع المقاسات واقتراح توزيع الظل والإضاءة والجلسات بما يناسب ميزانيتك.\n5. عقد واضح وضمان بعد التسليم: لضمان ثبات الألوان وجودة مضخات الشلالات وتجهيزات الإضاءة والبرجولات.\n\nفي فنون لتنسيق الحدائق والمقاولات بالمدينة المنورة نجمع هذه المعايير كاملة مع سرعة التنفيذ والمتابعة بعد التسليم. للمعاينة المجانية تواصل معنا عبر الرقم 0541501032.",
    coverImage: "assets/hero-garden-1.webp",
    createdAt: "2026-12-30T08:00:00Z",
    isBuiltIn: true,
  },
  {
    title: "أفضل مؤسسة تنسيق حدائق بالمدينة المنورة — معايير الثقة والاحتراف",
    summary: "تعرّف على الخدمات التي تقدّمها أفضل مؤسسة تنسيق حدائق ومقاولات بالمدينة المنورة من التخطيط حتى التسليم.",
    content:
      "تختصر عليك أفضل مؤسسة تنسيق حدائق بالمدينة المنورة عناء التعامل مع أكثر من مقاول؛ لأنها تنفذ المساحة الخارجية كاملة تحت إشراف فريق واحد متخصّص.\n\nما الذي يجب أن توفّره المؤسسة المتكاملة؟\n• تنسيق الأحواش والأسطح والاستراحات بأسلوب عصري يستغل كل متر بذكاء.\n• توريد وتركيب العشب الصناعي والطبيعي مع شبكات الري الأوتوماتيكية الموفّرة للمياه.\n• تصميم وتركيب البرجولات والمظلات وسواتر الخصوصية والإضاءة الليلية الدافئة.\n• تنفيذ الشلالات الجدارية والنوافير والممرات الحجرية والبحص الديكوري.\n• أعمال البلاط والبورسلين والسيراميك بميزان الليزر وصفايات الشاور المخفية.\n• تغطية أحياء المدينة المنورة بالإضافة إلى ينبع البحر والعيص والعلا ومهد الذهب وبدر والحناكية.\n\nتلتزم مؤسسة فنون لتنسيق الحدائق والمقاولات بجودة الخامات والالتزام بالجدول الزمني ونظافة الموقع بعد الانتهاء. احجز معاينتك المجانية الآن على 0541501032.",
    coverImage: "assets/hero-garden-2.webp",
    createdAt: "2026-12-30T07:00:00Z",
    isBuiltIn: true,
  },
  {
    title: "دليل اختيار أفضل موقع تنسيق حدائق بالمدينة المنورة عبر الإنترنت",
    summary: "كيف تتأكد قبل الاتصال أن موقع تنسيق الحدائق موثوق ويعرض أعمالاً حقيقية وتقديراً واضحاً لمشروعك؟",
    content:
      "مع كثرة الخيارات على Google، يساعدك تصفح أفضل موقع تنسيق حدائق بالمدينة المنورة بوعي في توفير وقتك والوصول لفريق حقيقي ينفّذ بجودة عالية.\n\nعلامات الموقع الموثوق لتنسيق الحدائق:\n1. معرض صور وفيديو حقيقي مصنّف حسب الخدمة (عشب، برجولات، شلالات، أسطح، بلاط).\n2. أدوات تفاعلية تساعدك على تحديد فكرة مشروعك بسهولة مثل مساعد اختيار التصميم وتجربة الإضاءة نهاراً وليلاً ومقارنة العشب الصناعي بالطبيعي.\n3. شفافية في نطاق الخدمة وطرق الدفع ومواعيد العمل وأرقام اتصال وواتساب مباشرة.\n4. أدلة ونصائح عملية تناسب مناخ المدينة المنورة وتُثبت الخبرة الميدانية الفعلية.\n5. سهولة طلب المعاينة المجانية مباشرة من الجوال دون خطوات معقدة.\n\nتم تصميم موقع فنون لتنسيق الحدائق (fononmadinah.com) ليمنحك تجربة واضحة وسريعة من أول زيارة وحتى استلام حديقتك جاهزة. تواصل معنا الآن على 0541501032.",
    coverImage: "assets/categories/pergolas.webp",
    createdAt: "2026-12-30T06:00:00Z",
    isBuiltIn: true,
  },
];

function getTreeEntries() {
  const realArticles = siteData.articles || [];
  const base = realArticles.length ? [...realArticles] : [...builtInGardenTips];
  const existingTitles = new Set(base.map((a) => String(a.title || "").trim()));
  seoFlagshipArticles.forEach((seoArt) => {
    if (!existingTitles.has(seoArt.title)) {
      base.push(seoArt);
    }
  });
  return base;
}

function renderTreePreview(entry, idx, total) {
  const preview = $("#treeLivePreview");
  if (!preview || !entry) return;
  const num = String(idx + 1).padStart(2, "0");
  const hasImg = Boolean(entry.coverImage);
  preview.innerHTML = `
    <div class="tree-preview-media ${hasImg ? "" : "is-empty"}">
      ${hasImg ? imageMarkup(entry.coverImage, entry.title) : `<span>🌿</span>`}
    </div>
    <div class="tree-preview-copy">
      <div class="tree-preview-meta">
        <span class="tree-preview-num">ورقة ${num} من ${total}</span>
        <span class="tree-preview-time">${estimateReadTime(entry.content || entry.summary)}</span>
      </div>
      <h3>${escapeHtml(entry.title)}</h3>
      <p>${escapeHtml(entry.summary || entry.content)}</p>
    </div>
    <button class="btn btn-gold btn-small tree-preview-btn" type="button" data-article-index="${idx}">
      <span>اقرأ المقال كاملاً</span>
      <span aria-hidden="true">‹</span>
    </button>
  `;
}

const CANOPY_PIN_COORDS = [
  { left: 34, top: 24 },
  { left: 63, top: 22 },
  { left: 24, top: 40 },
  { left: 49, top: 34 },
  { left: 73, top: 39 },
  { left: 37, top: 49 },
  { left: 61, top: 48 },
  { left: 47, top: 15 },
  { left: 30, top: 30 },
  { left: 69, top: 28 },
];

function renderDriftingLeaves() {
  const host = $("#oliveDriftingLeaves");
  if (!host || host.dataset.ready === "1") return;
  host.dataset.ready = "1";
  const configs = [
    { left: 28, top: 22, dur: 9.2, delay: 0, scale: 0.9 },
    { left: 44, top: 18, dur: 11.4, delay: 1.8, scale: 0.78 },
    { left: 60, top: 24, dur: 10.1, delay: 3.1, scale: 0.85 },
    { left: 36, top: 36, dur: 12.2, delay: 4.6, scale: 0.72 },
    { left: 68, top: 32, dur: 9.8, delay: 2.3, scale: 0.8 },
    { left: 52, top: 28, dur: 10.8, delay: 5.7, scale: 0.74 },
  ];
  host.innerHTML = configs
    .map(
      (c) => `
        <span class="drifting-leaf" style="left:${c.left}%;top:${c.top}%;--dl-dur:${c.dur}s;--dl-delay:${c.delay}s;--dl-scale:${c.scale};">
          <svg viewBox="0 0 28 16" width="22" height="12" fill="none">
            <path d="M2 8 C8 1, 20 1, 26 8 C20 15, 8 15, 2 8 Z" fill="currentColor" opacity="0.88"/>
            <path d="M3 8 L24 8" stroke="#f5da7d" stroke-width="0.9" opacity="0.6"/>
          </svg>
        </span>
      `
    )
    .join("");
}

function renderArticles() {
  const section = $("#articles");
  const treeStage = $("#botanicalTreeStage");
  const treeLeaves = $("#botanicalTreeLeaves");
  const leafTabs = $("#treeLeafTabs");
  const grid = $("#articlesGrid");
  const moreWrap = $("#articlesMoreWrap");
  const moreBtn = $("#toggleAllArticlesBtn");
  if (!section || !grid) return;

  const entries = getTreeEntries();
  section.hidden = !entries.length;
  if (!entries.length) return;

  if (activeTreeLeafIndex >= entries.length) activeTreeLeafIndex = 0;

  $$("[data-articles-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.articlesMode === articlesViewMode);
  });

  if (articlesViewMode === "tree" && treeStage && treeLeaves) {
    treeStage.hidden = false;
    grid.hidden = true;
    treeStage.classList.remove("fx-pane-enter");
    void treeStage.offsetWidth;
    treeStage.classList.add("fx-pane-enter");
    if (moreWrap) moreWrap.hidden = true;
    renderDriftingLeaves();

    const maxTreeItems = Math.min(entries.length, CANOPY_PIN_COORDS.length);
    const treeEntries = entries.slice(0, maxTreeItems);

    treeLeaves.innerHTML = treeEntries
      .map((a, idx) => {
        const coord = CANOPY_PIN_COORDS[idx] || { left: 50, top: 32 };
        const isActive = idx === activeTreeLeafIndex;
        const num = String(idx + 1).padStart(2, "0");
        return `
          <button
            class="canopy-leaf-pin ${isActive ? "is-active" : ""}"
            type="button"
            data-tree-leaf-index="${idx}"
            data-article-index="${idx}"
            style="left:${coord.left}%;top:${coord.top}%;--pin-delay:${(idx * 0.35).toFixed(2)}s;"
            aria-label="${escapeHtml(a.title)}"
          >
            <span class="pin-leaf-badge">
              <span class="pin-num">${num}</span>
            </span>
            <span class="pin-tooltip">${escapeHtml(a.title)}</span>
          </button>
        `;
      })
      .join("");

    if (leafTabs) {
      leafTabs.innerHTML = treeEntries
        .map((a, idx) => {
          const isActive = idx === activeTreeLeafIndex;
          const num = String(idx + 1).padStart(2, "0");
          const shortTitle = a.title.length > 26 ? `${a.title.slice(0, 26).trim()}…` : a.title;
          return `
            <button
              class="olive-tab-chip ${isActive ? "is-active" : ""}"
              type="button"
              role="tab"
              aria-selected="${isActive ? "true" : "false"}"
              data-tree-tab-index="${idx}"
            >
              <b>${num}</b>
              <span>${escapeHtml(shortTitle)}</span>
            </button>
          `;
        })
        .join("");
    }

    renderTreePreview(treeEntries[activeTreeLeafIndex] || treeEntries[0], activeTreeLeafIndex, treeEntries.length);
    return;
  }

  /* Grid view mode */
  if (treeStage) treeStage.hidden = true;
  grid.hidden = false;
  grid.classList.remove("fx-pane-enter");
  void grid.offsetWidth;
  grid.classList.add("fx-pane-enter");
  const visible = showAllArticles ? entries : entries.slice(0, ARTICLES_INITIAL_COUNT);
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
    const hasMore = entries.length > ARTICLES_INITIAL_COUNT;
    moreWrap.hidden = !hasMore;
    moreBtn.textContent = showAllArticles
      ? "عرض أقل"
      : `عرض جميع المقالات (${entries.length})`;
  }
}

function openArticleModal(index) {
  const entries = getTreeEntries();
  const article = entries?.[index];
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

function switchPortfolioTab(tabName) {
  const hasPhotos = (siteData.gallery || []).length > 0;
  const hasVideos = (siteData.videos || []).length > 0;
  if (tabName === "photos" && !hasPhotos && hasVideos) tabName = "videos";
  if (tabName === "videos" && !hasVideos && hasPhotos) tabName = "photos";
  activePortfolioTab = tabName;

  $$("[data-portfolio-tab]").forEach((btn) => {
    const active = btn.dataset.portfolioTab === tabName;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  const photosPanel = $("#gallery");
  const videosPanel = $("#videos");
  if (photosPanel) {
    photosPanel.hidden = tabName !== "photos";
    photosPanel.classList.toggle("is-active", tabName === "photos");
    if (tabName === "photos") {
      photosPanel.classList.remove("fx-pane-enter");
      void photosPanel.offsetWidth;
      photosPanel.classList.add("fx-pane-enter");
    }
  }
  if (videosPanel) {
    videosPanel.hidden = tabName !== "videos";
    videosPanel.classList.toggle("is-active", tabName === "videos");
    if (tabName === "videos") {
      videosPanel.classList.remove("fx-pane-enter");
      void videosPanel.offsetWidth;
      videosPanel.classList.add("fx-pane-enter");
    }
  }
  observeReveals();
}

function renderPortfolioState() {
  const portfolioSection = $("#portfolio");
  const hasPhotos = (siteData.gallery || []).length > 0;
  const hasVideos = (siteData.videos || []).length > 0;

  if ($("#photoTotalBadge")) $("#photoTotalBadge").textContent = String((siteData.gallery || []).length);
  if ($("#videoTotalBadge")) $("#videoTotalBadge").textContent = String((siteData.videos || []).length);

  if (portfolioSection) {
    portfolioSection.hidden = !hasPhotos && !hasVideos;
  }

  renderGallery();
  renderVideos();
  switchPortfolioTab(activePortfolioTab);
}

function renderVideos() {
  const videoGrid = $("#videoGrid");
  const moreWrap = $("#videoMoreWrap");
  const moreBtn = $("#toggleAllVideosBtn");
  if (!videoGrid) return;
  const filteredVideos = getFilteredVideosList();
  const videos = siteData.videos || [];

  if (!videos.length) {
    videoGrid.innerHTML = `<div class="media-empty-state is-visible"><h3>سيتم إضافة مقاطع الفيديو قريباً</h3><p>يمكنك استعراض ألبومات الصور أو التواصل معنا عبر الواتساب لمشاهدة آخر المشاريع.</p></div>`;
    if (moreWrap) moreWrap.hidden = true;
    return;
  }

  if (!filteredVideos.length) {
    videoGrid.innerHTML = `<div class="media-empty-state is-visible"><h3>لا توجد مقاطع في هذا التصنيف حالياً</h3><p>جرّب اختيار «الكل» لمشاهدة الـ ${videos.length} مقطع المتاحة.</p></div>`;
    if (moreWrap) moreWrap.hidden = true;
    return;
  }

  const visibleVideos = showAllVideos || activeVideoFilter !== "all" ? filteredVideos : filteredVideos.slice(0, VIDEOS_INITIAL_COUNT);
  videoGrid.classList.remove("is-empty");
  videoGrid.innerHTML = visibleVideos
    .map((v, listIdx) => {
      const embedUrl = getYouTubeEmbedUrl(v.url);
      const hasPlayable = Boolean(v.videoFile || embedUrl);
      const isVertical = v.orientation === "vertical";
      const isNew = isNewReelVideo(v);
      const favKey = `video:${v.id || v.videoFile || v.originalIndex}`;
      const isSaved = isFavoriteItem(favKey);
      const thumbMarkup = v.image
        ? imageMarkup(v.image, v.title)
        : v.videoFile && !window.matchMedia?.("(pointer: coarse)").matches && window.innerWidth > 920
          ? `<video class="video-poster-preview" src="${escapeHtml(safeUrl(v.videoFile))}#t=0.5" muted playsinline preload="metadata"></video>`
          : `<img src="assets/hero-garden-1.webp" alt="${escapeHtml(v.title)}" loading="lazy" decoding="async" />`;

      return `
        <article class="video-card bento-video-card reveal is-visible ${isVertical ? "is-vertical" : "is-horizontal"} ${hasPlayable ? "is-playable" : ""}" data-video-index="${v.originalIndex}" data-filtered-index="${listIdx}">
          <div class="video-media-frame">
            ${thumbMarkup}
            <button class="media-fav-btn ${isSaved ? "is-saved" : ""}" type="button" data-fav-key="${escapeHtml(favKey)}" data-fav-type="video" data-fav-title="${escapeHtml(v.title)}" data-fav-image="${escapeHtml(v.image || "assets/hero-garden-1.webp")}" data-fav-meta="فيديو ريلز" aria-label="حفظ في المفضلة" aria-pressed="${isSaved ? "true" : "false"}">${HEART_SVG}</button>
            <span class="video-count-badge">${isVertical ? "ريلز" : "فيديو"}</span>
            ${isNew ? `<span class="video-new-badge">جديد</span>` : ""}
            ${hasPlayable
          ? `<button class="video-play-btn video-play-halo" type="button" data-video-index="${v.originalIndex}" data-filtered-index="${listIdx}" aria-label="تشغيل ${escapeHtml(v.title)}">
                     <span class="play-icon-shape" aria-hidden="true">▶</span>
                   </button>`
          : ""
        }
            <div class="video-overlay-caption">
              <h3>${escapeHtml(v.title)}</h3>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  if (moreWrap && moreBtn) {
    const hasMore = activeVideoFilter === "all" && filteredVideos.length > VIDEOS_INITIAL_COUNT;
    moreWrap.hidden = !hasMore;
    moreBtn.textContent = showAllVideos
      ? "إظهار عدد أقل"
      : `عرض جميع المقاطع (${filteredVideos.length})`;
  }
}

function getFilteredGallery() {
  if (!siteData.categories.some((c) => c.id === activeGalleryCategory)) activeGalleryCategory = "all";
  return siteData.gallery
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => activeGalleryCategory === "all" || item.categoryId === activeGalleryCategory);
}

function getGalleryAlbums() {
  const buckets = new Map();
  siteData.gallery.forEach((item, originalIndex) => {
    const catId = item.categoryId || "other";
    if (!buckets.has(catId)) buckets.set(catId, []);
    buckets.get(catId).push({ ...item, originalIndex });
  });

  const albums = [];
  siteData.categories.forEach((cat) => {
    const items = buckets.get(cat.id);
    if (items && items.length) {
      albums.push({
        id: cat.id,
        title: cat.title,
        cover: items[0].image || cat.image || "",
        count: items.length,
        items,
      });
      buckets.delete(cat.id);
    }
  });

  buckets.forEach((items, catId) => {
    albums.push({
      id: catId,
      title: getCategoryTitle(catId),
      cover: items[0]?.image || "",
      count: items.length,
      items,
    });
  });

  return albums;
}

function renderGallery() {
  const filters = [{ id: "all", title: "كل الأعمال" }, ...siteData.categories];
  const filtersEl = $("#galleryFilters");
  const albumsEl = $("#galleryAlbums");
  const thumbs = $("#galleryThumbs");

  $$("[data-gallery-mode]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.galleryMode === galleryViewMode);
  });

  if (filtersEl) {
    filtersEl.hidden = galleryViewMode !== "all";
    filtersEl.innerHTML = filters
      .map(
        (filter) => `
          <button class="gallery-filter ${filter.id === activeGalleryCategory ? "is-active" : ""}" type="button" data-category-id="${escapeHtml(filter.id)}">
            ${escapeHtml(filter.title)}
          </button>
        `
      )
      .join("");
  }

  if (!siteData.gallery.length) {
    if (albumsEl) albumsEl.innerHTML = `<div class="media-empty-state is-visible"><h3>سيتم إضافة ألبومات الصور قريباً</h3><p>تواصل معنا عبر الواتساب لمشاهدة أحدث نماذجنا المنفذة.</p></div>`;
    if (thumbs) thumbs.innerHTML = "";
    return;
  }

  if (galleryViewMode === "albums") {
    if (albumsEl) {
      albumsEl.hidden = false;
      const albums = getGalleryAlbums();
      albumsEl.innerHTML = albums
        .map((album, idx) => {
          const isFeatured = idx === 0;
          return `
            <button class="bento-album-card ${isFeatured ? "is-featured" : ""}" type="button" data-album-id="${escapeHtml(album.id)}" aria-label="فتح ألبوم ${escapeHtml(album.title)} (${album.count} صور)">
              ${imageMarkup(album.cover, album.title)}
              <span class="bento-count-badge">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <b>${album.count}</b>
              </span>
              <span class="bento-album-overlay">
                <span class="bento-album-text">
                  <strong>${escapeHtml(album.title)}</strong>
                  <i class="bento-gold-bar" aria-hidden="true"></i>
                </span>
                <span class="bento-open-cue">
                  ${isFeatured ? `<em>افتح الألبوم</em>` : ""}
                  <span class="bento-arrow-circle" aria-hidden="true">‹</span>
                </span>
              </span>
            </button>
          `;
        })
        .join("");
    }
    if (thumbs) thumbs.hidden = true;
    return;
  }

  /* Browse all photos mode */
  if (albumsEl) albumsEl.hidden = true;
  if (thumbs) {
    thumbs.hidden = false;
    const gallery = getFilteredGallery();
    if (!gallery.length) {
      const catTitle = getCategoryTitle(activeGalleryCategory);
      const waEmpty = whatsappHref(
        siteData.whatsapp || siteData.phone || defaultData.whatsapp,
        `السلام عليكم، أود مشاهدة نماذج وأعمال ${catTitle} في المدينة المنورة.`
      );
      thumbs.innerHTML = `<div class="media-empty-state is-visible"><h3>لا توجد صور في ${escapeHtml(catTitle)} حالياً</h3><p>سيتم إضافة صور هذا القسم قريباً، ويمكنك طلب نماذج مباشرة عبر الواتساب الآن.</p><a class="btn btn-primary btn-small" href="${waEmpty}" target="_blank" rel="noreferrer">اطلب نماذج عبر الواتساب</a></div>`;
      return;
    }

    thumbs.innerHTML = gallery
      .map(
        (item) => {
          const favKey = `photo:${item.id || item.image || item.originalIndex}`;
          const isSaved = isFavoriteItem(favKey);
          const catTitle = getCategoryTitle(item.categoryId);
          return `
          <div class="gallery-thumb" role="button" tabindex="0" data-gallery-index="${item.originalIndex}">
            <button class="media-fav-btn ${isSaved ? "is-saved" : ""}" type="button" data-fav-key="${escapeHtml(favKey)}" data-fav-type="photo" data-fav-title="${escapeHtml(item.title)}" data-fav-image="${escapeHtml(item.image || "")}" data-fav-meta="${escapeHtml(catTitle)}" aria-label="حفظ في المفضلة" aria-pressed="${isSaved ? "true" : "false"}">${HEART_SVG}</button>
            ${imageMarkup(item.image, item.title)}
            <span>${escapeHtml(item.title)}</span>
          </div>
        `;
        }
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
                  ${item.image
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

function openLightbox(galleryIndex, customItems = null) {
  lightboxItems = Array.isArray(customItems) && customItems.length ? customItems : getFilteredGallery();
  lightboxPosition = Math.max(
    0,
    lightboxItems.findIndex((item) => item.originalIndex === galleryIndex)
  );
  renderLightboxFilmstrip();
  updateLightbox();
  const lb = $("#lightbox");
  if (!lb) return;
  lb.classList.add("is-open");
  lb.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("lb-open-lock");
  if (!lightboxHistoryPushed && window.history?.pushState) {
    window.history.pushState({ fononLightbox: true }, "");
    lightboxHistoryPushed = true;
  }
}

function closeLightbox(fromPopState = false) {
  const isPop = fromPopState === true;
  const lb = $("#lightbox");
  if (!lb) return;
  const wasOpen = lb.classList.contains("is-open");
  lb.classList.remove("is-open");
  lb.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("lb-open-lock");
  if (wasOpen && lightboxHistoryPushed && !isPop) {
    lightboxHistoryPushed = false;
    try {
      if (window.history.state?.fononLightbox) window.history.back();
    } catch { }
  } else if (isPop) {
    lightboxHistoryPushed = false;
  }
}

function renderLightboxFilmstrip() {
  const strip = $("#lightboxFilmstrip");
  if (!strip) return;
  if (lightboxItems.length <= 1) {
    strip.innerHTML = "";
    strip.hidden = true;
    return;
  }
  strip.hidden = false;
  strip.innerHTML = lightboxItems
    .map(
      (item, idx) => `
        <button class="filmstrip-thumb ${idx === lightboxPosition ? "is-active" : ""}" type="button" data-film-pos="${idx}" aria-label="${escapeHtml(item.title)}">
          ${imageMarkup(item.image, item.title)}
        </button>
      `
    )
    .join("");
}

function updateLightbox() {
  const item = lightboxItems[lightboxPosition];
  if (!item) return;
  const catTitle = getCategoryTitle(item.categoryId);
  $("#lightboxImage").src = safeUrl(item.image || placeholderCardSvg, placeholderCardSvg);
  $("#lightboxImage").alt = item.title;
  $("#lightboxTitle").textContent = item.title;
  $("#lightboxCategory").textContent = catTitle;
  const counterEl = $("#lightboxCounter");
  if (counterEl) counterEl.textContent = `${lightboxPosition + 1} / ${lightboxItems.length}`;
  const orderBtn = $("#lightboxOrderBtn");
  if (orderBtn) {
    orderBtn.href = whatsappHref(
      siteData.whatsapp || siteData.phone,
      `السلام عليكم، أعجبني تصميم «${item.title}» من قسم «${catTitle}» وأود الاستفسار وتنفيذ تصميم مشابه في المدينة المنورة.`
    );
  }
  const lbFavBtn = $("#lightboxFavBtn");
  if (lbFavBtn) {
    const key = `photo:${item.id || item.image || item.originalIndex}`;
    const saved = isFavoriteItem(key);
    lbFavBtn.classList.toggle("is-saved", saved);
    lbFavBtn.setAttribute("aria-pressed", saved ? "true" : "false");
  }
  $$(".filmstrip-thumb").forEach((el, idx) => {
    const active = idx === lightboxPosition;
    el.classList.toggle("is-active", active);
    if (active) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });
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

      trackAdsConversion("estimator");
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

  /* Night Mode Toggle with Circular View-Transition Wipe */
  const nightToggle = $("#nightToggle");
  if (nightToggle) {
    nightToggle.addEventListener("click", () => {
      const applyToggle = () => {
        const isNight = document.body.classList.toggle("night-mode");
        nightToggle.setAttribute("aria-pressed", isNight ? "true" : "false");
        nightToggle.title = isNight ? "الوضع النهاري" : "الإضاءة الليلية";
      };

      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const isMobileOrIOS = window.innerWidth <= 920 || /iPad|iPhone|iPod/.test(navigator.userAgent) || window.matchMedia?.("(pointer: coarse)").matches;
      if (!document.startViewTransition || reduced || isMobileOrIOS) {
        applyToggle();
        return;
      }

      const rect = nightToggle.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(applyToggle);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 580,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});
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
    trackAdsConversion("callback");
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
    if (event.target.closest('a[href^="tel:"]')) {
      trackAdsConversion("call");
    } else if (event.target.closest('a[href*="wa.me/"]')) {
      trackAdsConversion("whatsapp");
    }

    if (!event.target.closest("#topbar")) {
      $("#mainNav")?.classList.remove("is-open");
    }

    const categoryWorkLink = event.target.closest(".category-work-link");
    if (categoryWorkLink) {
      event.preventDefault();
      const catId = categoryWorkLink.dataset.categoryId || "all";
      const catItems = (siteData.gallery || [])
        .map((item, originalIndex) => ({ ...item, originalIndex }))
        .filter((item) => catId === "all" || item.categoryId === catId);
      if (catItems.length) {
        switchPortfolioTab("photos");
        openLightbox(catItems[0].originalIndex, catItems);
      } else {
        activeGalleryCategory = catId;
        galleryViewMode = "all";
        switchPortfolioTab("photos");
        renderGallery();
        const portfolioSection = $("#portfolio");
        if (portfolioSection && !portfolioSection.hidden) {
          const topbarHeight = $(".topbar")?.offsetHeight || 80;
          const targetTop = portfolioSection.getBoundingClientRect().top + window.pageYOffset - topbarHeight - 16;
          window.scrollTo({ top: targetTop, behavior: "smooth" });
        } else {
          showToast("سيتم إضافة صور هذا القسم قريباً", "info");
        }
      }
      $("#mainNav")?.classList.remove("is-open");
      return;
    }

    const portfolioTabBtn = event.target.closest("[data-portfolio-tab]");
    if (portfolioTabBtn) {
      triggerHaptic(10);
      switchPortfolioTab(portfolioTabBtn.dataset.portfolioTab);
      return;
    }

    const galleryModeBtn = event.target.closest("[data-gallery-mode]");
    if (galleryModeBtn) {
      galleryViewMode = galleryModeBtn.dataset.galleryMode;
      renderGallery();
      observeReveals();
      return;
    }

    const albumCard = event.target.closest(".bento-album-card");
    if (albumCard) {
      const catId = albumCard.dataset.albumId;
      const albumItems = (siteData.gallery || [])
        .map((item, originalIndex) => ({ ...item, originalIndex }))
        .filter((item) => (item.categoryId || "other") === catId);
      if (albumItems.length) {
        openLightbox(albumItems[0].originalIndex, albumItems);
      }
      return;
    }

    const filmThumb = event.target.closest(".filmstrip-thumb");
    if (filmThumb) {
      const pos = Number(filmThumb.dataset.filmPos);
      if (!Number.isNaN(pos) && pos >= 0 && pos < lightboxItems.length) {
        lightboxPosition = pos;
        updateLightbox();
      }
      return;
    }

    if (event.target.closest("#toggleAllVideosBtn")) {
      showAllVideos = !showAllVideos;
      renderVideos();
      observeReveals();
      return;
    }

    if (event.target.closest("#reviewsNextBtn")) {
      activeReviewIndex += 1;
      renderReviewsDeck();
      return;
    }

    if (event.target.closest("#reviewsPrevBtn")) {
      activeReviewIndex -= 1;
      renderReviewsDeck();
      return;
    }

    const link = event.target.closest('a[href^="#"]');
    if (link) {
      const href = link.getAttribute("href");
      if (href && href !== "#") {
        if (href === "#gallery" || href === "#videos") {
          const portfolioSection = $("#portfolio");
          if (portfolioSection && !portfolioSection.hidden) {
            event.preventDefault();
            switchPortfolioTab(href === "#videos" ? "videos" : "photos");
            const topbarHeight = $(".topbar")?.offsetHeight || 80;
            const targetTop = portfolioSection.getBoundingClientRect().top + window.pageYOffset - topbarHeight - 16;
            window.scrollTo({ top: targetTop, behavior: "smooth" });
            $("#mainNav")?.classList.remove("is-open");
            return;
          }
        }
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
      if (event.target.closest(".media-fav-btn")) return;
      openLightbox(Number(galleryThumb.dataset.galleryIndex));
      return;
    }

    const treeTabBtn = event.target.closest("[data-tree-tab-index]");
    if (treeTabBtn) {
      const idx = Number(treeTabBtn.dataset.treeTabIndex);
      const entries = getTreeEntries().slice(0, CANOPY_PIN_COORDS.length);
      if (!Number.isNaN(idx) && entries[idx]) {
        activeTreeLeafIndex = idx;
        $$(".canopy-leaf-pin").forEach((n, i) => n.classList.toggle("is-active", i === idx));
        $$(".olive-tab-chip").forEach((n, i) => {
          n.classList.toggle("is-active", i === idx);
          n.setAttribute("aria-selected", i === idx ? "true" : "false");
        });
        renderTreePreview(entries[idx], idx, entries.length);
      }
      return;
    }

    const articleCard = event.target.closest(".article-card, .canopy-leaf-pin, .tree-preview-btn");
    if (articleCard) {
      const idx = Number(articleCard.dataset.articleIndex);
      if (articleCard.classList.contains("canopy-leaf-pin") && window.matchMedia("(max-width: 760px)").matches && activeTreeLeafIndex !== idx) {
        const entries = getTreeEntries().slice(0, CANOPY_PIN_COORDS.length);
        activeTreeLeafIndex = idx;
        $$(".canopy-leaf-pin").forEach((n, i) => n.classList.toggle("is-active", i === idx));
        $$(".olive-tab-chip").forEach((n, i) => {
          n.classList.toggle("is-active", i === idx);
          n.setAttribute("aria-selected", i === idx ? "true" : "false");
          if (i === idx) n.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        });
        if (entries[idx]) renderTreePreview(entries[idx], idx, entries.length);
        return;
      }
      openArticleModal(idx);
      return;
    }

    const articlesModeBtn = event.target.closest("[data-articles-mode]");
    if (articlesModeBtn) {
      articlesViewMode = articlesModeBtn.dataset.articlesMode;
      renderArticles();
      observeReveals();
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
      if ($("#iosInstallModal")?.classList.contains("is-open")) {
        $("#iosInstallModal").classList.remove("is-open");
        $("#iosInstallModal").setAttribute("aria-hidden", "true");
        return;
      }
      if ($("#favoritesModal")?.classList.contains("is-open")) {
        $("#favoritesModal").classList.remove("is-open");
        $("#favoritesModal").setAttribute("aria-hidden", "true");
        document.documentElement.classList.remove("lb-open-lock");
        return;
      }
      if ($("#reelViewerModal")?.classList.contains("is-open")) {
        window.closeFononReelViewer?.();
        return;
      }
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
  /* Replaced seamlessly by TikTok/Reels Fullscreen Vertical Viewer */
  const reelModal = $("#reelViewerModal");
  if (!reelModal) return;
  const stage = $("#reelStage");
  const player = $("#reelPlayer");
  const iframe = $("#reelIframe");
  const counterEl = $("#reelCounter");
  const titleEl = $("#reelTitle");
  const newTag = $("#reelNewTag");
  const waBtn = $("#reelWaBtn");
  const favBtn = $("#reelFavBtn");
  const muteBtn = $("#reelMuteBtn");
  const muteLabel = $("#reelMuteLabel");
  const shareBtn = $("#reelShareBtn");
  const progressFill = $("#reelProgressFill");
  const pauseInd = $("#reelPauseIndicator");
  const hintEl = $("#reelSwipeHint");

  let reelList = [];
  let reelIndex = 0;
  let isMuted = false;
  let reelHistoryPushed = false;
  let touchStartY = 0;
  let touchStartX = 0;
  let wheelLock = false;
  let hintTimer = null;

  function currentReel() {
    return reelList[reelIndex] || null;
  }

  function syncMuteUI() {
    if (player) player.muted = isMuted;
    const onIcon = muteBtn?.querySelector(".icon-sound-on");
    const offIcon = muteBtn?.querySelector(".icon-sound-off");
    if (onIcon) onIcon.toggleAttribute("hidden", isMuted);
    if (offIcon) offIcon.toggleAttribute("hidden", !isMuted);
    if (muteLabel) muteLabel.textContent = isMuted ? "مكتوم" : "صوت";
  }

  function syncReelFav() {
    const v = currentReel();
    if (!v || !favBtn) return;
    const key = `video:${v.id || v.videoFile || v.originalIndex}`;
    const saved = isFavoriteItem(key);
    favBtn.classList.toggle("is-saved", saved);
    favBtn.setAttribute("aria-pressed", saved ? "true" : "false");
  }
  window.__syncReelFav = syncReelFav;

  function renderReel(direction = "") {
    const v = currentReel();
    if (!v) return;
    if (direction && stage) {
      stage.classList.remove("is-switching-up", "is-switching-down");
      stage.classList.add(direction === "up" ? "is-switching-up" : "is-switching-down");
      window.setTimeout(() => stage.classList.remove("is-switching-up", "is-switching-down"), 220);
    }

    const embedUrl = getYouTubeEmbedUrl(v.url);
    const hasFile = Boolean(v.videoFile);
    if (progressFill) progressFill.style.width = "0%";
    pauseInd?.classList.remove("is-visible");

    if (hasFile && player) {
      if (iframe) {
        iframe.src = "";
        iframe.hidden = true;
      }
      player.hidden = false;
      player.src = v.videoFile;
      player.muted = isMuted;
      player.play().catch(() => {
        isMuted = true;
        syncMuteUI();
        player.play().catch(() => { });
      });
    } else if (embedUrl && iframe) {
      if (player) {
        player.pause();
        player.removeAttribute("src");
        player.load();
        player.hidden = true;
      }
      iframe.hidden = false;
      iframe.src = `${embedUrl}?autoplay=1`;
    }

    if (counterEl) counterEl.textContent = `${reelIndex + 1} / ${reelList.length}`;
    if (titleEl) titleEl.textContent = v.title || "تنفيذ مشروع من الطبيعة";
    if (newTag) newTag.hidden = !isNewReelVideo(v);
    if (waBtn) {
      waBtn.href = whatsappHref(
        siteData.whatsapp || siteData.phone || defaultData.whatsapp,
        `مرحباً فنون لتنسيق الحدائق بالمدينة المنورة، أود الاستفسار وطلب تصميم وتنفيذ مثل مشروع: ${v.title || ""}`
      );
    }
    syncMuteUI();
    syncReelFav();
  }

  function openReelViewer(filteredList, startPos) {
    const playable = filteredList.filter((v) => Boolean(v.videoFile || getYouTubeEmbedUrl(v.url)));
    if (!playable.length) return;
    reelList = playable;
    reelIndex = Math.max(0, Math.min(startPos, reelList.length - 1));
    reelModal.classList.add("is-open");
    reelModal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("lb-open-lock");
    if (!reelHistoryPushed && window.history?.pushState) {
      window.history.pushState({ fononReel: true }, "");
      reelHistoryPushed = true;
    }
    if (hintEl) {
      hintEl.classList.remove("is-hidden");
      clearTimeout(hintTimer);
      hintTimer = window.setTimeout(() => hintEl.classList.add("is-hidden"), 2600);
    }
    triggerHaptic(14);
    renderReel();
  }

  function closeReelViewer(fromPopState = false) {
    const isPop = fromPopState === true;
    const wasOpen = reelModal.classList.contains("is-open");
    reelModal.classList.remove("is-open");
    reelModal.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("lb-open-lock");
    if (iframe) iframe.src = "";
    if (player) {
      player.pause();
      player.removeAttribute("src");
      player.load();
    }
    if (wasOpen && reelHistoryPushed && !isPop) {
      reelHistoryPushed = false;
      try {
        if (window.history.state?.fononReel) window.history.back();
      } catch { }
    } else if (isPop) {
      reelHistoryPushed = false;
    }
  }
  window.closeFononVideoModal = closeReelViewer;
  window.closeFononReelViewer = closeReelViewer;

  function stepReel(delta) {
    if (reelList.length <= 1) return;
    reelIndex = (reelIndex + delta + reelList.length) % reelList.length;
    triggerHaptic(10);
    renderReel(delta > 0 ? "up" : "down");
  }

  player?.addEventListener("timeupdate", () => {
    if (!progressFill || !player.duration) return;
    progressFill.style.width = `${Math.min(100, (player.currentTime / player.duration) * 100)}%`;
  });

  $("#closeReelViewerBtn")?.addEventListener("click", () => closeReelViewer(false));
  $("#reelPrevBtn")?.addEventListener("click", () => stepReel(-1));
  $("#reelNextBtn")?.addEventListener("click", () => stepReel(1));
  $("#reelTapToggle")?.addEventListener("click", () => {
    if (!player || player.hidden) return;
    if (player.paused) {
      player.play().catch(() => { });
      pauseInd?.classList.remove("is-visible");
    } else {
      player.pause();
      pauseInd?.classList.add("is-visible");
    }
  });
  muteBtn?.addEventListener("click", () => {
    isMuted = !isMuted;
    triggerHaptic(8);
    syncMuteUI();
  });
  favBtn?.addEventListener("click", () => {
    const v = currentReel();
    if (!v) return;
    toggleFavoriteItem({
      key: `video:${v.id || v.videoFile || v.originalIndex}`,
      type: "video",
      title: v.title,
      image: v.image || "assets/hero-garden-1.webp",
      meta: "فيديو ريلز",
    });
  });
  shareBtn?.addEventListener("click", () => {
    const v = currentReel();
    if (!v) return;
    shareContent({
      title: v.title,
      text: `شاهد هذا التصميم من فنون لتنسيق الحدائق: ${v.title}`,
      url: "https://www.fononmadinah.com/#videos",
    });
  });

  stage?.addEventListener("touchstart", (e) => {
    touchStartY = e.changedTouches?.[0]?.clientY || 0;
    touchStartX = e.changedTouches?.[0]?.clientX || 0;
  }, { passive: true });

  stage?.addEventListener("touchend", (e) => {
    if (!reelModal.classList.contains("is-open")) return;
    const dy = (e.changedTouches?.[0]?.clientY || 0) - touchStartY;
    const dx = (e.changedTouches?.[0]?.clientX || 0) - touchStartX;
    if (Math.abs(dy) > 55 && Math.abs(dy) > Math.abs(dx)) {
      stepReel(dy < 0 ? 1 : -1);
    }
  }, { passive: true });

  reelModal.addEventListener("wheel", (e) => {
    if (!reelModal.classList.contains("is-open") || wheelLock) return;
    if (Math.abs(e.deltaY) < 35) return;
    wheelLock = true;
    stepReel(e.deltaY > 0 ? 1 : -1);
    window.setTimeout(() => { wheelLock = false; }, 380);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!reelModal.classList.contains("is-open")) return;
    if (e.key === "ArrowDown") { e.preventDefault(); stepReel(1); }
    if (e.key === "ArrowUp") { e.preventDefault(); stepReel(-1); }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest(".media-fav-btn")) return;
    const trigger = e.target.closest(".video-play-btn, .video-card.is-playable");
    if (!trigger) return;
    const list = getFilteredVideosList();
    const origIdx = Number(trigger.dataset.videoIndex ?? trigger.closest(".video-card")?.dataset.videoIndex);
    if (Number.isNaN(origIdx)) return;
    const startPos = list.findIndex((item) => item.originalIndex === origIdx);
    openReelViewer(list, startPos >= 0 ? startPos : 0);
  });

  window.addEventListener("popstate", () => {
    if (reelModal.classList.contains("is-open")) closeReelViewer(true);
  });
}

function initCrossPlatformAppFeatures() {
  /* 1. Favorite hearts click delegation */
  document.addEventListener("click", (e) => {
    const favBtn = e.target.closest(".media-fav-btn[data-fav-key]");
    if (!favBtn) return;
    e.preventDefault();
    e.stopPropagation();
    toggleFavoriteItem({
      key: favBtn.dataset.favKey,
      type: favBtn.dataset.favType,
      title: favBtn.dataset.favTitle,
      image: favBtn.dataset.favImage,
      meta: favBtn.dataset.favMeta,
    });
  });

  /* 2. Favorites modal triggers */
  const favModal = $("#favoritesModal");
  const openFav = () => {
    if (!favModal) return;
    triggerHaptic(12);
    renderFavoritesModal();
    favModal.classList.add("is-open");
    favModal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("lb-open-lock");
  };
  const closeFav = () => {
    if (!favModal) return;
    favModal.classList.remove("is-open");
    favModal.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("lb-open-lock");
  };
  $("#favoritesTabBtn")?.addEventListener("click", openFav);
  $("#floatingFavBtn")?.addEventListener("click", openFav);
  $("#closeFavoritesBtn")?.addEventListener("click", closeFav);
  $("#closeFavoritesBackdrop")?.addEventListener("click", closeFav);
  $("#favoritesClearBtn")?.addEventListener("click", () => {
    saveFavorites([]);
    syncFavoriteUI();
    renderFavoritesModal();
    triggerHaptic(16);
    showToast("تم مسح المفضلة", "info");
  });
  $("#favoritesList")?.addEventListener("click", (e) => {
    const rm = e.target.closest("[data-fav-remove-idx]");
    if (!rm) return;
    const idx = Number(rm.dataset.favRemoveIdx);
    const list = loadFavorites();
    list.splice(idx, 1);
    saveFavorites(list);
    syncFavoriteUI();
    renderFavoritesModal();
    triggerHaptic(10);
  });

  /* 3. Lightbox favorite & share hooks */
  window.__syncLightboxFav = () => {
    const item = lightboxItems[lightboxPosition];
    const btn = $("#lightboxFavBtn");
    if (!item || !btn) return;
    const key = `photo:${item.id || item.image || item.originalIndex}`;
    const saved = isFavoriteItem(key);
    btn.classList.toggle("is-saved", saved);
    btn.setAttribute("aria-pressed", saved ? "true" : "false");
  };
  $("#lightboxFavBtn")?.addEventListener("click", () => {
    const item = lightboxItems[lightboxPosition];
    if (!item) return;
    toggleFavoriteItem({
      key: `photo:${item.id || item.image || item.originalIndex}`,
      type: "photo",
      title: item.title,
      image: item.image || "",
      meta: getCategoryTitle(item.categoryId),
    });
  });
  $("#lightboxShareBtn")?.addEventListener("click", () => {
    const item = lightboxItems[lightboxPosition];
    if (!item) return;
    shareContent({
      title: item.title,
      text: `تصميم رائع من فنون لتنسيق الحدائق: ${item.title}`,
      url: "https://www.fononmadinah.com/#gallery",
    });
  });

  /* 4. Article Share button */
  $("#articleShareBtn")?.addEventListener("click", () => {
    const t = $("#articleModalTitle")?.textContent?.trim() || "مقال من فنون لتنسيق الحدائق";
    shareContent({ title: t, text: t, url: "https://www.fononmadinah.com/#articles" });
  });

  /* 5. Video Filter Chips */
  $("#videoFilters")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-video-filter]");
    if (!chip) return;
    triggerHaptic(10);
    activeVideoFilter = chip.dataset.videoFilter || "all";
    $$("#videoFilters .video-filter-chip").forEach((el) => {
      el.classList.toggle("is-active", el === chip);
    });
    renderVideos();
    observeReveals();
  });

  /* 6. PWA Smart Install (Android native prompt + iPhone 2-step guide) */
  const installBtn = $("#pwaInstallBtn");
  const iosModal = $("#iosInstallModal");
  let deferredPrompt = null;
  const isStandalone = window.matchMedia?.("(display-mode: standalone)").matches || window.navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent || "") && !window.MSStream;

  if (!isStandalone && installBtn) {
    if (isIos) {
      installBtn.hidden = false;
    }
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      installBtn.hidden = false;
    });
    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      installBtn.hidden = true;
      showToast("تم تثبيت تطبيق فنون بنجاح!", "success");
    });
    installBtn.addEventListener("click", async () => {
      triggerHaptic(14);
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice.catch(() => { });
        deferredPrompt = null;
        installBtn.hidden = true;
      } else if (isIos && iosModal) {
        iosModal.classList.add("is-open");
        iosModal.setAttribute("aria-hidden", "false");
      } else {
        showToast("من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية»", "info");
      }
    });
  }
  const closeIosModal = () => {
    iosModal?.classList.remove("is-open");
    iosModal?.setAttribute("aria-hidden", "true");
  };
  $("#closeIosInstallBtn")?.addEventListener("click", closeIosModal);
  $("#closeIosInstallBackdrop")?.addEventListener("click", closeIosModal);
  $("#closeIosInstallOkBtn")?.addEventListener("click", closeIosModal);

  /* 7. Swipeable Services Deck Dots + Toggle on Mobile */
  const grid = $("#categoriesGrid");
  const dotsWrap = $("#servicesSwipeDots");
  const toggleBtn = $("#servicesToggleBtn");

  function rebuildServicesDots() {
    if (!grid || !dotsWrap) return;
    const cards = Array.from(grid.querySelectorAll(":scope > .service-zigzag-row"));
    if (!cards.length || !grid.classList.contains("is-swipe-mobile")) {
      dotsWrap.innerHTML = "";
      dotsWrap.hidden = true;
      return;
    }
    dotsWrap.hidden = false;
    dotsWrap.innerHTML = cards
      .map((_, i) => `<button type="button" class="svc-dot ${i === 0 ? "is-active" : ""}" data-svc-dot="${i}" aria-label="الخدمة ${i + 1}"></button>`)
      .join("");
  }
  window.__rebuildServicesDots = rebuildServicesDots;

  grid?.addEventListener("scroll", () => {
    if (!grid.classList.contains("is-swipe-mobile") || !dotsWrap) return;
    const cards = Array.from(grid.querySelectorAll(":scope > .service-zigzag-row"));
    if (!cards.length) return;
    const center = grid.getBoundingClientRect().left + grid.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    dotsWrap.querySelectorAll(".svc-dot").forEach((dot, i) => dot.classList.toggle("is-active", i === best));
  }, { passive: true });

  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-svc-dot]");
    if (!dot || !grid) return;
    const idx = Number(dot.dataset.svcDot);
    const cards = grid.querySelectorAll(":scope > .service-zigzag-row");
    cards[idx]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    triggerHaptic(8);
  });

  toggleBtn?.addEventListener("click", () => {
    if (!grid) return;
    triggerHaptic(12);
    const isSwipe = grid.classList.toggle("is-swipe-mobile");
    toggleBtn.querySelector("span").textContent = isSwipe ? "عرض الكل" : "عرض بالسحب";
    rebuildServicesDots();
    observeReveals();
  });

  syncFavoriteUI();
  rebuildServicesDots();
}

function initTimeline5DaysEngine() {
  const rail = $(".timeline-5d-rail");
  const panel = $("#timeline5dPanel");
  const badgeEl = $("#t5Badge");
  const titleEl = $("#t5Title");
  const descEl = $("#t5Desc");
  const fillEl = $("#t5ProgressFill");
  const metaEl = $("#t5Meta");
  if (!rail || !panel) return;

  const days = {
    1: {
      badge: "اليوم الأول • مجاني",
      title: "المعاينة الميدانية ورفع المقاسات",
      desc: "نزور موقعك داخل أي حي بالمدينة المنورة، نرفع المقاسات بدقة، ندرس اتجاه الشمس والظل وتصريف المياه، ونناقش التصور الأنسب لميزانيتك بدون أي التزام.",
      pct: 20,
      tags: ["رفع مقاسات دقيق", "دراسة الإضاءة والظل", "خطة عمل واضحة"],
    },
    2: {
      badge: "اليوم الثاني • تخطيط وتوريد",
      title: "اعتماد التصميم وتجهيز الخامات",
      desc: "نعتمد معك توزيع الجلسة والأرضية والنباتات والإضاءة، ونجهّز خامات مقاومة لحرارة الشمس (UV) مع تسوية الأرضية وتأسيس نقاط الكهرباء والري.",
      pct: 40,
      tags: ["اعتماد الألوان والخامات", "تسوية وضبط الميول", "تأسيس الري والكهرباء"],
    },
    3: {
      badge: "اليوم الثالث • الهيكل والأرضيات",
      title: "تركيب الأرضيات والبرجولات والعشب",
      desc: "نبدأ التنفيذ الفعلي بفريقنا المتخصص: تركيب البورسلين بميزان الليزر والكلبسات أو العشب الصناعي UV مع تجهيز هيكل البرجولة أو السواتر وتكسيات بديل الخشب.",
      pct: 60,
      tags: ["بورسلين بالليزر", "عشب صناعي UV", "برجولات وسواتر متينة"],
    },
    4: {
      badge: "اليوم الرابع • الروح والتفاصيل",
      title: "الشلالات والنباتات والإضاءة المسائية",
      desc: "نركّب الشلال الجداري أو النافورة بمضخات هادئة، نزرع الأحواض بنباتات تعيش في أجواء المدينة، ونضبط الإضاءة الدافئة (3000K) لجمال ساحر بعد الغروب.",
      pct: 82,
      tags: ["شلالات ومضخات مضمونة", "نباتات تتحمّل الحرارة", "إضاءة دافئة 3000K"],
    },
    5: {
      badge: "اليوم الخامس • تسليم المفتاح",
      title: "الفحص النهائي والتنظيف والضمان",
      desc: "نختبر كل نقطة إضاءة ومضخة ومؤقت ري، نسلّم الموقع نظيفاً تماماً وجاهزاً للاستمتاع، مع نصائح العناية السهلة وضمان واضح ومتابعة بعد التسليم.",
      pct: 100,
      tags: ["تنظيف وتسليم فوري", "اختبار الري والإضاءة", "ضمان ومتابعة"],
    },
  };

  rail.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-day]");
    if (!tab) return;
    const d = days[tab.dataset.day];
    if (!d) return;
    triggerHaptic(10);
    $$(".t5-tab", rail).forEach((btn) => {
      const active = btn === tab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    panel.classList.remove("fx-pane-enter");
    void panel.offsetWidth;
    panel.classList.add("fx-pane-enter");
    if (badgeEl) badgeEl.textContent = d.badge;
    if (titleEl) titleEl.textContent = d.title;
    if (descEl) descEl.textContent = d.desc;
    if (fillEl) fillEl.style.width = `${d.pct}%`;
    if (metaEl) metaEl.innerHTML = d.tags.map((t) => `<span>✓ ${escapeHtml(t)}</span>`).join("");
    tab.scrollIntoView?.({ behavior: "smooth", inline: "center", block: "nearest" });
  });
}

function initPlantGuideEngine() {
  const grid = $("#plantGrid");
  const tabsWrap = $(".plant-tabs");
  if (!grid || !tabsWrap) return;

  const leafSvg = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;

  const catalog = {
    sun: [
      { name: "الجهنمية (المجنونة)", heat: "تحمّل فائق", desc: "ملكة الألوان تحت شمس المدينة الحارة؛ مثالية على الأسوار والبرجولات بأقل عناية.", water: "منخفض", waterPct: 28, care: "سهل جداً" },
      { name: "النخيل الواشنطونيا", heat: "شمس كاملة", desc: "تمنح فخامة معمارية وظلاً خفيفاً في الأحواش الكبيرة والمداخل المفتوحة.", water: "متوسط", waterPct: 48, care: "سهل" },
      { name: "شجرة النيم / الكونوكاربس", heat: "تحمّل فائق", desc: "خضرة كثيفة وسريعة النمو، ممتازة للخصوصية وتخفيف الغبار وحرارة الصيف.", water: "منخفض–متوسط", waterPct: 38, care: "سهل جداً" },
      { name: "الياسمين الهندي (البلميريا)", heat: "شمس مباشرة", desc: "أزهار عطرية فاخرة وأوراق أنيقة تناسب الأحواض الجانبية والجلسات.", water: "منخفض", waterPct: 30, care: "سهل" },
    ],
    shade: [
      { name: "الفل والياسمين البلدي", heat: "ظل جزئي", desc: "رائحة هادئة ساحرة في الأمسيات، يتألق قرب الجلسات والممرات المضاءة.", water: "متوسط", waterPct: 55, care: "متوسط" },
      { name: "الأوليف (الزيتون القزمي)", heat: "مرن ومقاوم", desc: "إطلالة متوسطية راقية بجانب البورسلين والحجر الأبيض والإضاءة الأرضية.", water: "منخفض", waterPct: 32, care: "سهل" },
      { name: "الفيكس باندا", heat: "ظل خفيف", desc: "أوراق خضراء لامعة تمنح عمقاً ديكورياً داخل الأحواض الجدارية والممرات.", water: "متوسط", waterPct: 52, care: "سهل" },
      { name: "نبات البرد أوفيس / الأسبارجس", heat: "مناسب للممرات", desc: "يملأ الفراغات أسفل الشلالات وحول البحص الأبيض بنعومة خضراء مستمرة.", water: "متوسط", waterPct: 50, care: "سهل" },
    ],
    roof: [
      { name: "الصباريات والعصاريات", heat: "مقاوم جداً", desc: "الأفضل للأسطح المشمسة: أشكال هندسية عصرية وتستهلك كمية مياه قليلة جداً.", water: "قليل جداً", waterPct: 18, care: "الأسهل" },
      { name: "الأوليفيرا والروزماري", heat: "مثالي للأحواض", desc: "نباتات عطرية عملية تتحمّل حرارة السطح وتضيف لمسة خضراء هادئة.", water: "منخفض", waterPct: 28, care: "سهل جداً" },
      { name: "شجيرات اللانتانا الملونة", heat: "أزهار دائمة", desc: "تزهر معظم شهور السنة بألوان دافئة وتتحمّل الهواء الجاف فوق الأسطح.", water: "منخفض", waterPct: 34, care: "سهل" },
      { name: "العشب الجداري مع نباتات صناعية UV", heat: "صفر صيانة", desc: "حل مثالي للأسطح والزوايا المغلقة بدون أي حاجة للري أو التعرض للشمس.", water: "بدون ري", waterPct: 5, care: "بدون عناية" },
    ],
  };

  function renderZone(zone) {
    const items = catalog[zone] || catalog.sun;
    grid.classList.remove("fx-pane-enter");
    void grid.offsetWidth;
    grid.classList.add("fx-pane-enter");
    grid.innerHTML = items
      .map(
        (p) => `
          <article class="plant-card">
            <div class="plant-card-top">
              <span class="plant-icon">${leafSvg}</span>
              <span class="plant-heat-pill">${escapeHtml(p.heat)}</span>
            </div>
            <h3>${escapeHtml(p.name)}</h3>
            <p>${escapeHtml(p.desc)}</p>
            <div class="plant-meter">
              <div class="plant-meter-row"><span>الري: ${escapeHtml(p.water)}</span><span>${escapeHtml(p.care)}</span></div>
              <i style="--w:${p.waterPct}%"></i>
            </div>
          </article>
        `
      )
      .join("");
  }

  tabsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-plant-zone]");
    if (!btn) return;
    triggerHaptic(10);
    $$(".plant-tab", tabsWrap).forEach((el) => {
      const active = el === btn;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", active ? "true" : "false");
    });
    renderZone(btn.dataset.plantZone);
  });

  renderZone("sun");
}

function initFloatingActionBarEngine() {
  const bar = $("#floatingActionBar");
  const topBtn = $("#barTopBtn");
  if (!bar) return;
  updateContactLinks();
  topBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const sync = () => bar.classList.toggle("is-visible", window.scrollY > 120);
  window.addEventListener("scroll", sync, { passive: true });
  sync();
}

function initPreloaderEngine() {
  const preloader = $("#fononPreloader");
  if (!preloader) return;

  const titleEl = $("#preloaderTitle");
  const percentEl = $("#preloaderPercent");
  const barEl = $("#preloaderBarFill");
  const phraseEl = $("#preloaderPhrase");

  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  try {
    seen = sessionStorage.getItem("fonon_intro_seen") === "1";
  } catch { }

  const minDuration = reduced ? 200 : seen ? 480 : 1850;
  const phrases = [
    { at: 0, text: "نرسم ملامح مساحتك…" },
    { at: 26, text: "نختار خامات تتحمل حرارة المدينة…" },
    { at: 54, text: "ننسّق الظل والخضرة والمياه…" },
    { at: 80, text: "نضع اللمسات الأخيرة…" },
  ];
  let lastPhraseIdx = 0;
  let loaded = document.readyState === "complete";
  let finished = false;
  const startTime = performance.now();

  document.documentElement.classList.add("preloader-lock");

  window.addEventListener("load", () => {
    loaded = true;
  }, { once: true });

  function updateUI(pct) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)));
    if (percentEl) percentEl.textContent = `${clamped}%`;
    if (titleEl) titleEl.style.setProperty("--p", `${clamped}%`);
    if (barEl) barEl.style.width = `${clamped}%`;

    if (clamped < 100 && phraseEl) {
      let nextIdx = 0;
      phrases.forEach((p, i) => {
        if (clamped >= p.at) nextIdx = i;
      });
      if (nextIdx !== lastPhraseIdx) {
        lastPhraseIdx = nextIdx;
        phraseEl.classList.add("is-swapping");
        window.setTimeout(() => {
          phraseEl.textContent = phrases[nextIdx].text;
          phraseEl.classList.remove("is-swapping");
        }, 160);
      }
    }
  }

  function finish() {
    if (finished) return;
    finished = true;
    updateUI(100);
    if (phraseEl) phraseEl.textContent = "مرحباً بك في فنون";
    try {
      sessionStorage.setItem("fonon_intro_seen", "1");
    } catch { }
    window.setTimeout(() => {
      preloader.classList.add("is-done");
      document.documentElement.classList.remove("preloader-lock");
      document.body.classList.add("hero-reveal-ready");
      window.setTimeout(() => preloader.remove(), 900);
    }, reduced ? 80 : 380);
  }

  function tick(now) {
    if (finished) return;
    const elapsed = now - startTime;
    const crawl = 92 * (1 - Math.exp(-elapsed / 1200));
    const timeReady = elapsed >= minDuration;
    if ((loaded && timeReady) || elapsed >= 5200) {
      finish();
      return;
    }
    updateUI(Math.min(96, crawl));
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

function initScrollProgressEngine() {
  const bar = $("#scrollProgressBar span");
  const topBtn = $("#barTopBtn");
  const update = () => {
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    if (bar) bar.style.width = `${pct.toFixed(2)}%`;
    if (topBtn) topBtn.style.setProperty("--scroll-pct", `${pct.toFixed(1)}%`);
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

function initHeroCinemaSlider() {
  const slides = $$(".hero-slide");
  const dots = $$(".hero-dot");
  const nextBtn = $("#heroSlideNext");
  const hero = $("#home");
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
  }

  function startAuto() {
    stopAuto();
    timer = window.setInterval(() => showSlide(current + 1), 6500);
  }

  function stopAuto() {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  }

  nextBtn?.addEventListener("click", () => {
    showSlide(current + 1);
    startAuto();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slideTo || 0));
      startAuto();
    });
  });

  hero?.addEventListener("mouseenter", stopAuto);
  hero?.addEventListener("mouseleave", startAuto);

  let touchX = 0;
  hero?.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches?.[0]?.screenX || 0;
  }, { passive: true });
  hero?.addEventListener("touchend", (e) => {
    const dx = (e.changedTouches?.[0]?.screenX || 0) - touchX;
    if (Math.abs(dx) > 55) {
      showSlide(dx > 0 ? current - 1 : current + 1);
      startAuto();
    }
  }, { passive: true });

  startAuto();
}

function initButtonRippleEngine() {
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(
      ".btn, .btn-service-pill, .btn-gold, .btn-outline-green, .btn-outline-light, .portfolio-tab, .view-chip, .gallery-filter, .deck-nav-btn, .hero-slide-btn, .bar-btn, .hero-mini-social"
    );
    if (!target) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.45;
    const ripple = document.createElement("span");
    ripple.className = "fx-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    window.setTimeout(() => ripple.remove(), 650);
  }, { passive: true });
}

function initStatsCounterEngine() {
  const items = $$(".counter-item strong");
  if (!items.length || !("IntersectionObserver" in window)) return;

  const animate = (el) => {
    if (el.dataset.counted === "1") return;
    el.dataset.counted = "1";
    const raw = el.textContent.trim();
    const match = raw.match(/^([^0-9]*)([0-9]+)([^0-9]*)$/);
    if (!match) return;
    const prefix = match[1];
    const target = Number(match[2]);
    const suffix = match[3];
    const duration = 1250;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = raw;
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  items.forEach((el) => io.observe(el));
}

function initScrollSpyEngine() {
  const sectionMap = [
    { id: "home", href: "#home" },
    { id: "sections", href: "#sections" },
    { id: "portfolio", href: "#gallery" },
    { id: "contact", href: "#contact" },
  ];

  const updateActive = () => {
    const scrollPos = window.scrollY + 180;
    let currentHref = "#home";
    sectionMap.forEach(({ id, href }) => {
      const sec = document.getElementById(id);
      if (sec && !sec.hidden && sec.offsetTop <= scrollPos) {
        currentHref = href;
      }
    });
    $$(".topbar .main-nav a").forEach((a) => {
      a.classList.toggle("is-current", a.getAttribute("href") === currentHref);
    });
  };

  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive, { passive: true });
  updateActive();
}

function initBotanicalTreeEngine() {
  const updatePreview = (el) => {
    const leaf = el?.closest?.("[data-tree-leaf-index]");
    if (!leaf) return;
    const idx = Number(leaf.dataset.treeLeafIndex);
    if (Number.isNaN(idx) || idx === activeTreeLeafIndex) return;
    const entries = getTreeEntries().slice(0, CANOPY_PIN_COORDS.length);
    if (!entries[idx]) return;
    activeTreeLeafIndex = idx;
    $$(".canopy-leaf-pin").forEach((n, i) => n.classList.toggle("is-active", i === idx));
    $$(".olive-tab-chip").forEach((n, i) => {
      n.classList.toggle("is-active", i === idx);
      n.setAttribute("aria-selected", i === idx ? "true" : "false");
    });
    renderTreePreview(entries[idx], idx, entries.length);
  };

  document.addEventListener("pointerover", (e) => updatePreview(e.target));
  document.addEventListener("focusin", (e) => updatePreview(e.target));
}

function initDayNightEngine() {
  const stage = $("#dayNightStage");
  const range = $("#dayNightRange");
  const modeBtns = $$("[data-dn-target]");
  if (!stage || !range) return;

  const setPos = (val) => {
    const clamped = Math.max(0, Math.min(100, Number(val)));
    stage.style.setProperty("--dn-pos", `${clamped}%`);
    range.value = String(clamped);
    modeBtns.forEach((btn) => {
      const target = Number(btn.dataset.dnTarget);
      btn.classList.toggle("is-active", Math.abs(clamped - target) <= 8);
    });
  };

  range.addEventListener("input", () => setPos(range.value));
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => setPos(btn.dataset.dnTarget));
  });
}

function initDesignQuizEngine() {
  const body = $("#quizBody");
  const card = $("#quizCard");
  if (!body || !card) return;

  const steps = [
    {
      key: "space",
      title: "1. ما نوع المساحة التي تريد تنسيقها؟",
      options: [
        { label: "حوش فيلا أو منزل", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`, desc: "تنسيق متكامل للجلسة والأرضية" },
        { label: "سطح منزل (روف)", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18"/><path d="M5 20V9l7-4 7 4v11"/><path d="M9 13h6"/></svg>`, desc: "استغلال ذكي مع خصوصية وظل" },
        { label: "استراحة أو شاليه", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V9"/><path d="M12 9c-2-4-6-4-8-2 3 0 6 1 8 2Z"/><path d="M12 9c2-4 6-4 8-2-3 0-6 1-8 2Z"/><path d="M5 21h14"/></svg>`, desc: "مساحات رحبة وشلالات وممرات" },
        { label: "مجلس أو غرفة زجاجية", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M12 5v14M3 12h18"/></svg>`, desc: "مظهر فاخر وإضاءة دافئة" },
      ],
    },
    {
      key: "style",
      title: "2. أي طراز يعجبك أكثر؟",
      options: [
        { label: "مودرن هادئ ومرتّب", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="18" height="8" rx="1.5"/></svg>`, desc: "خطوط نظيفة وبورسلين مع عشب" },
        { label: "خشبي دافئ مع برجولة", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M5 6v14M19 6v14M9 6v4M15 6v4"/><path d="M3 20h18"/></svg>`, desc: "بديل خشب وإضاءات مخفية" },
        { label: "حجر طبيعي وشلالات", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l6 8a6 6 0 1 1-12 0l6-8z"/></svg>`, desc: "صوت ماء هادئ وأحجار ديكورية" },
        { label: "بسيط وموفّر للصيانة", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`, desc: "عشب صناعي UV وتفاصيل عملية" },
      ],
    },
    {
      key: "size",
      title: "3. ما المساحة التقريبية للمكان؟",
      options: [
        { label: "صغيرة (أقل من 30 م²)", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V4h16"/><path d="M4 14h6v6"/></svg>`, desc: "مثالية للمداخل والزوايا" },
        { label: "متوسطة (30 – 80 م²)", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="16" height="12" rx="2"/><path d="M4 12h16"/></svg>`, desc: "تتسع لجلسة مع عشب وممر" },
        { label: "كبيرة (80 – 180 م²)", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l6-3 6 3 6-3v13l-6 3-6-3-6 3V7z"/><path d="M9 4v13M15 7v13"/></svg>`, desc: "مناسبة لبرجولة وشلال ومسطحات" },
        { label: "واسعة (+180 م²)", icon: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18l6-7 4 5 4-6 6 8H2z"/><circle cx="17" cy="6" r="2"/></svg>`, desc: "تخطيط معماري متكامل" },
      ],
    },
  ];

  const recommendations = {
    "مودرن هادئ ومرتّب": "ننصحك بدمج بورسلين خارجي بميزان الليزر مع خطوات حجرية مضاءة وعشب صناعي UV كثيف يمنح هدوءاً بصرياً وأناقة عصرية.",
    "خشبي دافئ مع برجولة": "الخيار الأمثل لك برجولة حديد أو خشب معالج مع تكسية بديل الخشب وإضاءة سبوت لايت دافئة (3000K) لسهرات مريحة طوال العام.",
    "حجر طبيعي وشلالات": "شلال جداري من الحجر الطبيعي مع حوض مائي هادئ ونباتات تتحمّل أجواء المدينة سيحوّل المكان إلى ملاذ استرخاء متكامل.",
    "بسيط وموفّر للصيانة": "عشب صناعي مقاوم لأشعة الشمس مع ممرات بحص أبيض وشبكة إضاءة أرضية خفيفة سيبقي مساحتك خضراء طوال السنة بأقل جهد.",
  };

  let stepIdx = 0;
  const answers = { space: "", style: "", size: "" };

  function updateDots() {
    $$("[data-q-dot]").forEach((dot) => {
      const n = Number(dot.dataset.qDot);
      dot.classList.toggle("is-active", n === stepIdx + 1 || stepIdx === 3);
      dot.classList.toggle("is-done", n <= stepIdx);
    });
  }

  function render() {
    updateDots();
    body.classList.remove("fx-pane-enter");
    void body.offsetWidth;
    body.classList.add("fx-pane-enter");
    if (stepIdx < steps.length) {
      const s = steps[stepIdx];
      body.innerHTML = `
        <h3 class="quiz-question">${s.title}</h3>
        <div class="quiz-options-grid">
          ${s.options
            .map(
              (opt) => `
                <button class="quiz-opt-card ${answers[s.key] === opt.label ? "is-selected" : ""}" type="button" data-q-key="${s.key}" data-q-val="${escapeHtml(opt.label)}">
                  <span class="quiz-opt-icon" aria-hidden="true">${opt.icon}</span>
                  <strong>${escapeHtml(opt.label)}</strong>
                  <small>${escapeHtml(opt.desc)}</small>
                </button>
              `
            )
            .join("")}
        </div>
        ${
          stepIdx > 0
            ? `<div class="quiz-nav-row"><button class="quiz-back-btn" type="button" data-q-back="1">→ الخطوة السابقة</button></div>`
            : ""
        }
      `;
      return;
    }

    const rec = recommendations[answers.style] || recommendations["مودرن هادئ ومرتّب"];
    const msg = `السلام عليكم فنون لتنسيق الحدائق، استخدمت مساعد التصميم ودي اختياراتي:\n• نوع المساحة: ${answers.space}\n• الطراز المفضل: ${answers.style}\n• المساحة التقريبية: ${answers.size}\nأود الاستشارة وحجز معاينة مجانية.`;
    const waUrl = whatsappHref(siteData.whatsapp || siteData.phone, msg);

    body.innerHTML = `
      <div class="quiz-result-box">
        <span class="quiz-result-pill">توصية فنون المخصّصة لك</span>
        <h3>${escapeHtml(answers.space)} بطراز «${escapeHtml(answers.style)}»</h3>
        <p>${escapeHtml(rec)}</p>
        <div class="quiz-result-tags">
          <span>${escapeHtml(answers.space)}</span>
          <span>${escapeHtml(answers.style)}</span>
          <span>${escapeHtml(answers.size)}</span>
        </div>
        <div class="quiz-result-actions">
          <a class="btn btn-gold" href="${waUrl}" target="_blank" rel="noreferrer">أرسل اختياراتك للواتساب</a>
          <button class="btn btn-outline-green" type="button" data-q-reset="1">إعادة الاختيار</button>
        </div>
      </div>
    `;
  }

  body.addEventListener("click", (e) => {
    const opt = e.target.closest("[data-q-val]");
    if (opt) {
      answers[opt.dataset.qKey] = opt.dataset.qVal;
      stepIdx += 1;
      render();
      return;
    }
    if (e.target.closest("[data-q-back]")) {
      stepIdx = Math.max(0, stepIdx - 1);
      render();
      return;
    }
    if (e.target.closest("[data-q-reset]")) {
      stepIdx = 0;
      answers.space = "";
      answers.style = "";
      answers.size = "";
      render();
    }
  });

  render();
}

function initInteractiveDistrictsEngine() {
  const titleEl = $("#districtLiveTitle");
  const subEl = $("#districtLiveSub");
  const waEl = $("#districtLiveWa");
  const allBtns = $$(".district-btn");
  if (!titleEl || !waEl || !allBtns.length) return;

  allBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const area = btn.dataset.area || "المدينة المنورة";
      allBtns.forEach((b) => b.classList.toggle("is-selected", b === btn));
      titleEl.textContent = `نخدم ${area} بمعاينة مجانية سريعة`;
      subEl.textContent = `فريق فنون متاح لرفع المقاسات واقتراح أفضل تصور لمساحتك في ${area}.`;
      waEl.dataset.customArea = "1";
      waEl.href = whatsappHref(
        siteData.whatsapp || siteData.phone,
        `السلام عليكم فنون لتنسيق الحدائق، أنا من ${area} وأود حجز معاينة مجانية وتصوّر لمساحتي.`
      );
      waEl.textContent = `احجز في ${area}`;
    });
  });
}

function initSmartWhatsAppEngine() {
  const barWa = $("#barWhatsappBtn");
  if (!barWa) return;

  const sectionMessages = {
    home: "السلام عليكم فنون لتنسيق الحدائق، أود الاستفسار عن تصميم وتنفيذ حديقة بالمدينة المنورة.",
    sections: "السلام عليكم فنون، أود الاستفسار عن خدمات تنسيق الحدائق والبلاط والمظلات.",
    dayNight: "السلام عليكم فنون، أعجبتني تجربة الإضاءة الليلية وأود الاستفسار عن الإضاءة المخفية والبرجولات.",
    process: "السلام عليكم فنون، أود حجز معاينة ميدانية مجانية لموقعي.",
    designQuiz: "السلام عليكم فنون، أود مساعدة فريقكم في اختيار التصميم الأنسب لمساحتي.",
    grassCompare: "السلام عليكم فنون، أود استشارة لاختيار الأنسب بين العشب الصناعي والطبيعي لمساحتي.",
    estimator: "السلام عليكم فنون، أود معرفة تفاصيل التنفيذ والمدة المناسبة لمشروعي.",
    transformation: "السلام عليكم فنون، شاهدت أعمال قبل وبعد وأود تحويل مساحتي بنفس المستوى.",
    portfolio: "السلام عليكم فنون، أعجبني معرض أعمالكم وأود تنفيذ تصميم مشابه.",
    articles: "السلام عليكم فنون، قرأت دليل العناية على الموقع وأود استشارة لحديقتي.",
    contact: "السلام عليكم فنون، أود التواصل وحجز معاينة مجانية.",
  };

  let lastKey = "";
  const updateMsg = () => {
    const pos = window.scrollY + window.innerHeight * 0.45;
    let activeKey = "home";
    Object.keys(sectionMessages).forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.hidden && el.offsetTop <= pos) activeKey = id;
    });
    if (activeKey === lastKey) return;
    lastKey = activeKey;
    barWa.href = whatsappHref(siteData.whatsapp || siteData.phone, sectionMessages[activeKey]);
  };

  window.addEventListener("scroll", updateMsg, { passive: true });
  updateMsg();
}

function initParallaxEngine() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (window.innerWidth <= 920 || window.matchMedia?.("(pointer: coarse)").matches) return;
  const heroSlides = $("#heroCinemaSlides");
  const treePhoto = $(".olive-tree-photo");
  if (!heroSlides && !treePhoto) return;

  let ticking = false;
  const apply = () => {
    ticking = false;
    const sy = window.scrollY;
    if (heroSlides && sy < window.innerHeight * 1.15) {
      heroSlides.style.transform = `translate3d(0, ${(sy * 0.18).toFixed(1)}px, 0)`;
    }
    if (treePhoto) {
      const rect = treePhoto.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const offset = ((rect.top + rect.height / 2) - window.innerHeight / 2) * -0.04;
        treePhoto.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      }
    }
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(apply);
    }
  }, { passive: true });
}

function initGoldenDustEngine() {
  const layers = $$(".golden-dust-layer");
  if (!layers.length) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (window.innerWidth <= 920 || window.matchMedia?.("(pointer: coarse)").matches) return;
  const count = 12;
  layers.forEach((layer) => {
    if (layer.dataset.ready === "1") return;
    layer.dataset.ready = "1";
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const speck = document.createElement("span");
      speck.className = "gold-speck";
      const size = (2.2 + Math.random() * 3.8).toFixed(1);
      speck.style.width = `${size}px`;
      speck.style.height = `${size}px`;
      speck.style.left = `${(4 + Math.random() * 92).toFixed(1)}%`;
      speck.style.top = `${(8 + Math.random() * 84).toFixed(1)}%`;
      speck.style.setProperty("--gs-dur", `${(6 + Math.random() * 7).toFixed(1)}s`);
      speck.style.setProperty("--gs-delay", `${(-Math.random() * 8).toFixed(1)}s`);
      frag.appendChild(speck);
    }
    layer.appendChild(frag);
  });
}

function initSpotlightEngine() {
  const selector = ".step-card, .feature-card, .guarantee-item, .grass-card, .quiz-opt-card, .faq-item";
  const apply = (card, clientX, clientY) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${(clientX - r.left).toFixed(0)}px`);
    card.style.setProperty("--my", `${(clientY - r.top).toFixed(0)}px`);
  };
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const card = e.target.closest(selector);
    if (card) apply(card, e.clientX, e.clientY);
  }, { passive: true });
  document.addEventListener("pointerdown", (e) => {
    const card = e.target.closest(selector);
    if (!card) return;
    apply(card, e.clientX, e.clientY);
    card.classList.add("is-touched");
    window.setTimeout(() => card.classList.remove("is-touched"), 450);
  }, { passive: true });
}

function initAlbumTiltAndGlareEngine() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;

  const selector = ".bento-album-card, .bento-video-card";
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(selector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(1, rect.width);
    const py = (e.clientY - rect.top) / Math.max(1, rect.height);
    const rotY = (px - 0.5) * 9;
    const rotX = (0.5 - py) * 8;
    card.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(-5px)`;
    card.classList.add("is-tilting");
  }, { passive: true });

  document.addEventListener("pointerout", (e) => {
    const card = e.target.closest(selector);
    if (!card || card.contains(e.relatedTarget)) return;
    card.style.transform = "";
    card.classList.remove("is-tilting");
  }, { passive: true });
}

function initVideoHoverPreviewEngine() {
  if (!window.matchMedia?.("(hover: hover) and (pointer: fine)").matches) return;
  let activePreview = null;

  const stopPreview = () => {
    if (!activePreview) return;
    activePreview.pause();
    activePreview.remove();
    activePreview = null;
  };

  document.addEventListener("pointerenter", (e) => {
    const card = e.target.closest?.(".bento-video-card.is-playable");
    if (!card) return;
    const idx = Number(card.dataset.videoIndex);
    const data = siteData.videos?.[idx];
    if (!data?.videoFile) return;
    const frame = card.querySelector(".video-media-frame");
    if (!frame) return;

    stopPreview();
    const vid = document.createElement("video");
    vid.className = "video-hover-preview";
    vid.src = safeUrl(data.videoFile);
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.preload = "auto";
    frame.appendChild(vid);
    activePreview = vid;
    vid.play().catch(() => {});
  }, true);

  document.addEventListener("pointerleave", (e) => {
    const card = e.target.closest?.(".bento-video-card.is-playable");
    if (card && !card.contains(e.relatedTarget)) stopPreview();
  }, true);
}

function initCornerOfferEngine() {
  const btn = $("#cornerOfferBtn");
  const modal = $("#offerModal");
  const closeBtn = $("#closeOfferBtn");
  const backdrop = $("#closeOfferBackdrop");
  if (!btn || !modal) return;

  const open = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  };
  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };

  btn.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  backdrop?.addEventListener("click", close);
  const syncOffer = () => btn.classList.toggle("is-visible", window.scrollY > 160);
  window.addEventListener("scroll", syncOffer, { passive: true });
  syncOffer();
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) close();
  });
}

let activeStories = [];
let activeStoryIdx = 0;
let activeStoryGroupTitle = "";
let storyTimer = null;
let storyHistoryPushed = false;

function getShortStoryLabel(cat) {
  const id = String(cat?.id || "");
  const map = {
    roofs: "الأحواش",
    grass: "العشب",
    pergolas: "البرجولات",
    waterfalls: "الشلالات",
    tiles: "البلاط",
  };
  if (map[id]) return map[id];
  const clean = String(cat?.title || "").replace(/^قسم\s+|^تنسيق\s+/g, "").trim();
  return clean.split(/\s+/).slice(0, 2).join(" ") || "أعمالنا";
}

function getStoriesGroups() {
  const localCovers = {
    roofs: "assets/categories/roofs.webp",
    grass: "assets/categories/grass.webp",
    pergolas: "assets/categories/pergolas.webp",
    waterfalls: "assets/categories/waterfalls.webp",
    tiles: "assets/categories/tiles.webp",
  };

  return (siteData.categories || []).map((cat) => {
    const galleryItems = (siteData.gallery || []).filter((g) => g.categoryId === cat.id && g.image);
    const slides = galleryItems.length
      ? galleryItems.slice(0, 7).map((g) => ({ image: g.image, title: g.title || cat.title }))
      : [{ image: cat.image || localCovers[cat.id] || "assets/hero-garden-1.webp", title: cat.title }];
    return {
      id: cat.id,
      shortLabel: getShortStoryLabel(cat),
      title: cat.title,
      cover: slides[0].image || localCovers[cat.id] || "assets/hero-garden-1.webp",
      slides,
    };
  });
}

function renderStoriesBar() {
  const track = $("#storiesTrack");
  if (!track) return;
  const groups = getStoriesGroups();
  if (!groups.length) {
    $("#storiesBar").hidden = true;
    return;
  }
  $("#storiesBar").hidden = false;
  track.innerHTML = groups
    .map(
      (g, idx) => `
        <button class="story-circle-btn" type="button" data-story-group="${idx}" aria-label="مشاهدة قصص ${escapeHtml(g.title)}">
          <span class="story-ring">
            <img src="${escapeHtml(safeUrl(g.cover, "assets/hero-garden-1.webp"))}" alt="${escapeHtml(g.shortLabel)}" loading="lazy" decoding="async" />
          </span>
          <span class="story-label">${escapeHtml(g.shortLabel)}</span>
        </button>
      `
    )
    .join("");
}

function initStoriesPlayerEngine() {
  const modal = $("#storyPlayerModal");
  const shell = $("#storyPlayerShell");
  const bars = $("#storyProgressBars");
  const img = $("#storyActiveImg");
  const thumb = $("#storyThumbImg");
  const title = $("#storyGroupTitle");
  const counter = $("#storyItemCounter");
  const caption = $("#storyCaption");
  const waBtn = $("#storyWaBtn");
  const closeBtn = $("#closeStoryBtn");
  const prevZone = $("#storyPrevZone");
  const nextZone = $("#storyNextZone");
  if (!modal) return;

  const stopTimer = () => {
    if (storyTimer) {
      window.clearTimeout(storyTimer);
      storyTimer = null;
    }
  };

  const close = (fromPop = false) => {
    stopTimer();
    const wasOpen = modal.classList.contains("is-open");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.documentElement.classList.remove("lb-open-lock");
    if (wasOpen && storyHistoryPushed && fromPop !== true) {
      storyHistoryPushed = false;
      try {
        if (window.history.state?.fononStory) window.history.back();
      } catch {}
    } else if (fromPop === true) {
      storyHistoryPushed = false;
    }
  };

  const showSlide = (idx) => {
    stopTimer();
    if (!activeStories.length) return close();
    if (idx < 0) idx = 0;
    if (idx >= activeStories.length) return close();
    activeStoryIdx = idx;

    const item = activeStories[idx];
    if (img) img.src = safeUrl(item.image, "assets/hero-garden-1.webp");
    if (thumb) thumb.src = safeUrl(activeStories[0].image, "assets/hero-garden-1.webp");
    if (title) title.textContent = activeStoryGroupTitle;
    if (counter) counter.textContent = `${idx + 1} / ${activeStories.length}`;
    if (caption) caption.textContent = item.title || activeStoryGroupTitle;
    if (waBtn) {
      waBtn.href = whatsappHref(
        siteData.whatsapp || siteData.phone,
        `السلام عليكم فنون، شاهدت قصة «${item.title || activeStoryGroupTitle}» وأود الاستفسار عن تنفيذ تصميم مشابه.`
      );
    }
    if (bars) {
      bars.innerHTML = activeStories
        .map(
          (_, i) =>
            `<span class="story-bar ${i < idx ? "is-done" : i === idx ? "is-active" : ""}"><i></i></span>`
        )
        .join("");
    }
    storyTimer = window.setTimeout(() => showSlide(activeStoryIdx + 1), 4500);
  };

  const openGroup = (groupIdx) => {
    const groups = getStoriesGroups();
    const g = groups[groupIdx];
    if (!g || !g.slides?.length) return;
    activeStories = g.slides;
    activeStoryGroupTitle = g.title;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.documentElement.classList.add("lb-open-lock");
    if (!storyHistoryPushed && window.history?.pushState) {
      window.history.pushState({ fononStory: true }, "");
      storyHistoryPushed = true;
    }
    showSlide(0);
  };

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-story-group]");
    if (!trigger) return;
    openGroup(Number(trigger.dataset.storyGroup));
  });

  prevZone?.addEventListener("click", () => showSlide(activeStoryIdx - 1));
  nextZone?.addEventListener("click", () => showSlide(activeStoryIdx + 1));
  closeBtn?.addEventListener("click", () => close(false));

  /* Swipe down to dismiss on touch screens */
  let startY = 0;
  shell?.addEventListener("touchstart", (e) => {
    startY = e.changedTouches?.[0]?.screenY || 0;
  }, { passive: true });
  shell?.addEventListener("touchend", (e) => {
    const dy = (e.changedTouches?.[0]?.screenY || 0) - startY;
    if (dy > 85) close(false);
  }, { passive: true });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") close(false);
    if (e.key === "ArrowLeft") showSlide(activeStoryIdx + 1);
    if (e.key === "ArrowRight") showSlide(activeStoryIdx - 1);
  });

  window.addEventListener("popstate", () => {
    if (modal.classList.contains("is-open")) close(true);
  });
}

function initTimeGreetingEngine() {
  const el = $("#heroTimeGreeting");
  if (!el) return;
  const h = new Date().getHours();
  if (h >= 5 && h < 12) {
    el.textContent = "صباح الخير — وقت مثالي لمعاينة حديقتك تحت ضوء النهار";
  } else if (h >= 12 && h < 17) {
    el.textContent = "طاب يومك — استكشف حلول التظليل والعشب المقاوم للحرارة";
  } else {
    el.textContent = "مساء الخير — تخيّل جلستك الآن بإضاءة دافئة وشلال هادئ";
  }
}

function initAmbientWaterfallAudio() {
  const btn = $("#ambientAudioBtn");
  const label = $("#ambientAudioLabel");
  if (!btn) return;

  let ctx = null;
  let masterGain = null;
  let playing = false;
  let dropTimer = null;

  const PENTATONIC = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

  function playSoftDroplet() {
    if (!ctx || !masterGain || !playing) return;
    const now = ctx.currentTime;
    const freq = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.992, now + 2.2);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.065, now + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 2.7);
  }

  function scheduleNextDrop() {
    clearTimeout(dropTimer);
    if (!playing) return;
    dropTimer = window.setTimeout(() => {
      playSoftDroplet();
      scheduleNextDrop();
    }, 2400 + Math.random() * 2200);
  }

  function buildCalmGardenGraph() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();

    masterGain = ctx.createGain();
    masterGain.gain.value = 0.0001;
    masterGain.connect(ctx.destination);

    // 1. Warm velvety harmonic pad (C3 + G3 — zero harsh hiss)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 420;
    const padGain = ctx.createGain();
    padGain.gain.value = 0.04;
    padFilter.connect(padGain);
    padGain.connect(masterGain);

    [130.81, 196.0].forEach((freq) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(padFilter);
      osc.start();
    });

    // 2. Whisper-quiet warm breeze (capped under 340Hz, seamless crossfaded 5s buffer)
    const len = Math.floor(ctx.sampleRate * 5);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.015 * white) / 1.015;
      // Smooth sine envelope at edges to eliminate loop click
      const env = Math.sin((Math.PI * i) / len);
      data[i] = last * 2.2 * (0.35 + 0.65 * env);
    }
    const breeze = ctx.createBufferSource();
    breeze.buffer = buffer;
    breeze.loop = true;

    const breezeLp = ctx.createBiquadFilter();
    breezeLp.type = "lowpass";
    breezeLp.frequency.value = 340;
    const breezeGain = ctx.createGain();
    breezeGain.gain.value = 0.07;

    breeze.connect(breezeLp);
    breezeLp.connect(breezeGain);
    breezeGain.connect(masterGain);
    breeze.start();

    // Gentle breathing swell
    const lfo = ctx.createOscillator();
    lfo.type = "sine";
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 90;
    lfo.connect(lfoGain);
    lfoGain.connect(breezeLp.frequency);
    lfo.start();

    return ctx;
  }

  btn.addEventListener("click", async () => {
    try {
      if (!ctx) buildCalmGardenGraph();
      if (!ctx || !masterGain) {
        showToast("المتصفح لا يدعم تشغيل الصوت الهادئ.", "info");
        return;
      }
      if (ctx.state === "suspended") await ctx.resume();
      const now = ctx.currentTime;
      playing = !playing;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.linearRampToValueAtTime(playing ? 0.55 : 0.0001, now + 0.85);

      if (playing) {
        window.setTimeout(playSoftDroplet, 350);
        scheduleNextDrop();
      } else {
        clearTimeout(dropTimer);
      }

      btn.classList.toggle("is-playing", playing);
      btn.setAttribute("aria-pressed", playing ? "true" : "false");
      if (label) label.textContent = playing ? "إيقاف الصوت" : "أجواء هادئة";
    } catch {
      showToast("تعذّر تشغيل الصوت في هذا المتصفح.", "info");
    }
  });
}

function initMoodboardEngine() {
  const board = $("#moodboardArtboard");
  const nameInput = $("#mbClientName");
  const titleEl = $("#mbPreviewTitle");
  const floorText = $("#mbFloorText");
  const lightText = $("#mbLightText");
  const waterText = $("#mbWaterText");
  const dotFloor = $("#mbDotFloor");
  const dotLight = $("#mbDotLight");
  const dotWater = $("#mbDotWater");
  const waBtn = $("#mbWhatsappBtn");
  const dlBtn = $("#mbDownloadBtn");
  if (!board) return;

  const state = {
    name: "",
    floor: "بورسلين مطفي",
    floorColor: "#d8d1c5",
    floorAccent: "#a69b8a",
    light: "دافئة 3000K",
    lightColor: "#f5c65d",
    water: "شلال جداري",
    waterColor: "#2c7f8c",
  };

  const sync = () => {
    board.style.setProperty("--mb-floor", state.floorColor);
    board.style.setProperty("--mb-floor-2", state.floorAccent);
    board.style.setProperty("--mb-light", state.lightColor);
    board.style.setProperty("--mb-water", state.waterColor);
    if (titleEl) titleEl.textContent = state.name ? `لوحة ذوق ${state.name}` : "لوحة ذوق حديقتك";
    if (floorText) floorText.textContent = state.floor;
    if (lightText) lightText.textContent = state.light;
    if (waterText) waterText.textContent = state.water;
    if (dotFloor) dotFloor.style.background = state.floorColor;
    if (dotLight) dotLight.style.background = state.lightColor;
    if (dotWater) dotWater.style.background = state.waterColor;
    if (waBtn) {
      const greeting = state.name ? `أنا ${state.name}، ` : "";
      const msg = `السلام عليكم فنون لتنسيق الحدائق، ${greeting}جهّزت لوحة ذوق حديقتي:\n• الأرضية: ${state.floor}\n• الإضاءة: ${state.light}\n• العنصر المائي: ${state.water}\nأود الاستشارة وحجز معاينة مجانية.`;
      waBtn.href = whatsappHref(siteData.whatsapp || siteData.phone, msg);
    }
  };

  nameInput?.addEventListener("input", () => {
    state.name = nameInput.value.trim();
    sync();
  });

  $$("[data-mb-group]").forEach((group) => {
    const key = group.dataset.mbGroup;
    group.addEventListener("click", (e) => {
      const chip = e.target.closest(".mb-chip");
      if (!chip) return;
      group.querySelectorAll(".mb-chip").forEach((c) => c.classList.toggle("is-active", c === chip));
      if (key === "floor") {
        state.floor = chip.dataset.mbVal;
        state.floorColor = chip.dataset.mbColor;
        state.floorAccent = chip.dataset.mbAccent || chip.dataset.mbColor;
      } else if (key === "light") {
        state.light = chip.dataset.mbVal;
        state.lightColor = chip.dataset.mbColor;
      } else if (key === "water") {
        state.water = chip.dataset.mbVal;
        state.waterColor = chip.dataset.mbColor;
      }
      sync();
    });
  });

  dlBtn?.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 680;
    const c = canvas.getContext("2d");
    if (!c) return;

    const bg = c.createLinearGradient(0, 0, 1080, 680);
    bg.addColorStop(0, "#0b462c");
    bg.addColorStop(1, "#062015");
    c.fillStyle = bg;
    c.fillRect(0, 0, 1080, 680);

    const glow = c.createRadialGradient(220, 120, 20, 220, 120, 420);
    glow.addColorStop(0, state.lightColor + "66");
    glow.addColorStop(1, "rgba(0,0,0,0)");
    c.fillStyle = glow;
    c.fillRect(0, 0, 1080, 680);

    c.strokeStyle = "rgba(229,185,58,0.65)";
    c.lineWidth = 4;
    c.strokeRect(32, 32, 1016, 616);

    c.direction = "rtl";
    c.textAlign = "right";
    c.fillStyle = "#f5da7d";
    c.font = "700 28px Cairo, Arial, sans-serif";
    c.fillText("فنون لتنسيق الحدائق • المدينة المنورة", 996, 105);

    c.fillStyle = "#ffffff";
    c.font = "700 50px Cairo, Arial, sans-serif";
    c.fillText(state.name ? `لوحة ذوق ${state.name}` : "لوحة ذوق حديقتك", 996, 185);

    const tiles = [
      { label: "الأرضية", val: state.floor, color: state.floorColor, x: 706 },
      { label: "الإضاءة", val: state.light, color: state.lightColor, x: 386 },
      { label: "العنصر المائي", val: state.water, color: state.waterColor, x: 66 },
    ];
    tiles.forEach((t) => {
      c.fillStyle = t.color;
      c.fillRect(t.x, 240, 290, 220);
      c.fillStyle = "rgba(6,28,18,0.72)";
      c.fillRect(t.x, 378, 290, 82);
      c.fillStyle = "#f5da7d";
      c.font = "600 22px Cairo, Arial, sans-serif";
      c.fillText(t.label, t.x + 266, 412);
      c.fillStyle = "#ffffff";
      c.font = "700 26px Cairo, Arial, sans-serif";
      c.fillText(t.val, t.x + 266, 446);
    });

    c.fillStyle = "rgba(255,255,255,0.85)";
    c.font = "600 24px Cairo, Arial, sans-serif";
    c.fillText("fononmadinah.com  •  0541501032", 996, 590);

    try {
      const a = document.createElement("a");
      a.download = "fonon-moodboard.png";
      a.href = canvas.toDataURL("image/png");
      a.click();
      showToast("تم حفظ لوحة ذوقك بنجاح", "success");
    } catch {
      showToast("اضغط على أرسلها للواتساب لحفظ اختياراتك.", "info");
    }
  });

  sync();
}

function initInteractiveEnginesOnce() {
  if (enginesInitialized) return;
  enginesInitialized = true;
  initScrollProgressEngine();
  initStatsCounterEngine();
  initScrollSpyEngine();
  initTimeGreetingEngine();
  initStoriesPlayerEngine();
  initAmbientWaterfallAudio();
  initMoodboardEngine();
  initGoldenDustEngine();
  initSpotlightEngine();
  initAlbumTiltAndGlareEngine();
  initVideoHoverPreviewEngine();
  initCornerOfferEngine();
  initDayNightEngine();
  initDesignQuizEngine();
  initInteractiveDistrictsEngine();
  initSmartWhatsAppEngine();
  initParallaxEngine();
  initBotanicalTreeEngine();
  initHeroCinemaSlider();
  initButtonRippleEngine();
  initHero3DEngine();
  init3DTiltEngine();
  initGlowCursorEngine();
  initVideoModalEngine();
  initCrossPlatformAppFeatures();
  initTimeline5DaysEngine();
  initPlantGuideEngine();
  initFloatingActionBarEngine();
  window.addEventListener("popstate", () => {
    if ($("#lightbox")?.classList.contains("is-open")) {
      closeLightbox(true);
    }
  });
  let lbTouchStartX = 0;
  const lbStage = $("#lightbox");
  lbStage?.addEventListener("touchstart", (e) => {
    lbTouchStartX = e.changedTouches?.[0]?.screenX || 0;
  }, { passive: true });
  lbStage?.addEventListener("touchend", (e) => {
    if (!lbStage.classList.contains("is-open")) return;
    if (e.target.closest(".lightbox-filmstrip")) return;
    const dx = (e.changedTouches?.[0]?.screenX || 0) - lbTouchStartX;
    if (Math.abs(dx) > 48) moveLightbox(dx > 0 ? -1 : 1);
  }, { passive: true });
}

/* ==========================================================================
   BOOT
   ========================================================================== */
initPreloaderEngine();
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
