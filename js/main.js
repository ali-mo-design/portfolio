/* ==========================================================================
   Portfolio — Main Script
   ========================================================================== */

document.documentElement.classList.add("js");

/* ==========================================================================
   ✏️ ١. بياناتك — عدّل من هنا فقط
   ========================================================================== */

const CONFIG = {
  brandName: "علي محمد", // اسمك أو اسم البراند
  whatsapp: "201060905808", // 01060905808 بالصيغة الدولية بدون +
  email: "alialsaka395@gmail.com",
  instagram: "", // اختياري: حط لينك إنستجرام هنا ولو سيبته فاضي مش هيظهر في الموقع
  defaultWaMsg: "أهلاً علي! شفت البورتفوليو وحابب أتكلم عن تصميم محتوى لمشروعي.",
};

/* ==========================================================================
   ✏️ ٢. الأعمال — ضيف أو عدّل أي مشروع من هنا
   cat: food | product | fashion | auto | realestate | travel | furniture
   fit: "contain" (اختياري) لو الصورة مش مربعة وعايز تظهر كاملة في الكارت
   ========================================================================== */

const CATS = {
  food: "مطاعم وكافيهات",
  product: "منتجات وعطور",
  fashion: "أزياء",
  auto: "سيارات",
  realestate: "عقارات",
  travel: "سفر وسياحة",
  furniture: "أثاث وديكور",
};

const PROJECTS = [
  {
    id: "bun-house",
    cat: "food",
    title: "BUN HOUSE — عرض البرجر المزدوج",
    type: "بوست عرض / Offer Post",
    img: "assets/img/burger-offer.png",
    alt: "بوست عرض من BUN HOUSE: اشتري واحد وخد التاني بنص السعر، خصم 50% على التاني",
    desc: "بوست عرض لمطعم برجر بستايل جريء: «اشتري واحد وخد التاني بنص السعر» مع إبراز خصم 50% على التاني ودعوة واضحة للطلب.",
    points: [
      "هيدلاين عربي كبير يشد العين",
      "إبراز الخصم في دايرة بلون متباين",
      "ألوان أحمر وأصفر بتفتّح الشهية",
      "دعوة مباشرة للطلب: اطلب دلوقتي",
    ],
    palette: [
      { name: "أحمر", hex: "#e23a22" },
      { name: "أصفر", hex: "#f7b32b" },
      { name: "بني", hex: "#6e2e12" },
    ],
  },
  {
    id: "aura-travel",
    cat: "travel",
    title: "AURA TRAVEL — عرض المالديف",
    type: "إعلان عرض سفر / Travel Offer",
    img: "assets/img/aura-travel.jpeg",
    alt: "بوست عرض AURA TRAVEL للمالديف: 5 أيام و4 ليالي بسعر 29,900 جنيه للفرد",
    desc: "بوست عرض لرحلة المالديف من AURA TRAVEL بستايل فخم: «المالديف بتناديك!» مع سعر 29,900 جنيه للفرد، 5 أيام / 4 ليالي إقامة 5 نجوم، وخصم Early Booking 15%.",
    points: [
      "هيدلاين عربي كبير: «المالديف بتناديك!»",
      "أرقام العرض واضحة: 5 أيام / 4 ليالي — 29,900 جنيه للفرد",
      "بادجات Early Booking 15% OFF بتبرز العرض",
      "شروط واضحة: الطيران غير شامل — التفاصيل في DM",
      "دعوة للحجز قبل 30 يناير 2027: BOOK YOUR ESCAPE",
    ],
    palette: [
      { name: "كحلي", hex: "#072b3c" },
      { name: "ذهبي", hex: "#cfae70" },
      { name: "تركواز", hex: "#478280" },
    ],
  },
  {
    id: "moon-cafe",
    cat: "food",
    title: "MOON CAFE — عرض البريك المثالي",
    type: "بوست عرض / Offer Post",
    img: "assets/img/perfect-break.png",
    alt: "بوست عرض من MOON CAFE: آيس سبانش لاتيه + كرواسون دافي بـ 120 جنيه",
    desc: "بوست عرض لكافيه بستايل هادي وفاتح: آيس سبانش لاتيه + كرواسون دافي بـ 120 جنيه، مع مساحة كبيرة للمنتج والسعر.",
    points: [
      "ستايل فاتح ومريح للعين",
      "تكوين بسيط: المنتج + السعر",
      "مناسب لبرومبت الكافيه اليومي",
      "سهل إضافة نسخة عربية أو إنجليزية",
    ],
    palette: [
      { name: "كريمي", hex: "#efe6d6" },
      { name: "بيج", hex: "#c29a6b" },
      { name: "بني", hex: "#4a2c17" },
    ],
  },
  {
    id: "nordic-living",
    cat: "furniture",
    title: "NORDIC LIVING — عرض LUNA SOFA",
    type: "إعلان أثاث / Furniture Ad",
    img: "assets/img/nordic-living.jpeg",
    alt: "بوست NORDIC LIVING لكانباية LUNA SOFA بسعر 25,600 جنيه بدل 32,000",
    desc: "إعلان أثاث بستايل فاتح وهادي: كانباية LUNA SOFA من NORDIC LIVING بسعر 25,600 جنيه بدل 32,000 (خصم 20%)، مع توصيل مجاني في القاهرة — «راحة تليق ببيتك.»",
    points: [
      "ستايل مينيمال فاتح ومريح للعين",
      "الهيدلاين العربي: «راحة تليق ببيتك.»",
      "السعر القديم مشطوب والجديد بارز مع بادج 20% OFF",
      "ميزة واضحة: FREE DELIVERY IN CAIRO",
      "دعوة هادية للاكتشاف: DISCOVER MORE",
    ],
    palette: [
      { name: "كريمي", hex: "#eae4d8" },
      { name: "بيج", hex: "#c3b9ab" },
      { name: "بني فاتح", hex: "#a6825b" },
    ],
  },
  {
    id: "voltix-air-pro",
    cat: "product",
    title: "VOLTIX AIR PRO — إعلان سماعات",
    type: "إعلان منتج / Product Ad",
    img: "assets/img/earbuds-voltix.jpeg",
    alt: "إعلان سماعات VOLTIX AIR PRO بخصم 20% وسعر 1,199 جنيه",
    desc: "إعلان منتج إلكتروني بستايل تقني غامق: أهم 4 مواصفات، خصم 20%، السعر الجديد 1,199 جنيه بدل 1,499، وضمان سنة وشحن مجاني.",
    points: [
      "قائمة مواصفات مختصرة بأيقونات",
      "إبراز السعر القديم مشطوب للمقارنة",
      "ستايل داكن يناسب الإلكترونيات",
      "زر شراء واضح: SHOP NOW",
    ],
    palette: [
      { name: "كحلي غامق", hex: "#0b1a2e" },
      { name: "أزرق", hex: "#2f7bf6" },
      { name: "أبيض", hex: "#e8eef7" },
    ],
  },
  {
    id: "dash-delivery",
    cat: "food",
    title: "DASH DELIVERY — خصم 25% على أول طلب",
    type: "إعلان تطبيق توصيل / App Promo",
    img: "assets/img/dash-delivery.jpeg",
    alt: "بوست DASH DELIVERY: جوعان؟ طلبك في الطريق! خصم 25% على أول طلب بكود DASH25",
    desc: "إعلان لتطبيق توصيل الطلبات DASH DELIVERY بستايل غامق وأصفر: «جوعان؟ طلبك في الطريق!» مع خصم 25% على أول طلب (بحد أقصى 75 جنيه) بكود DASH25، وتوصيل مجاني للطلبات فوق 350 جنيه.",
    points: [
      "ألوان قوية: أسود + أصفر يشدّ العين",
      "هيدلاين عربي مباشر: «جوعان؟ طلبك في الطريق!»",
      "بادج دائري كبير للخصم: 25% OFF",
      "تفاصيل العرض واضحة: الكود، الحد الأقصى، والحد الأدنى للطلب",
      "دعوة مباشرة: ORDER NOW",
    ],
    palette: [
      { name: "أسود", hex: "#0f0f0e" },
      { name: "أصفر", hex: "#fec92b" },
      { name: "فحمي", hex: "#2d2d2d" },
    ],
  },
  {
    id: "noir-09",
    cat: "product",
    title: "NOIR 09 — إطلاق عطر فاخر",
    type: "إعلان إطلاق / Launch Post",
    img: "assets/img/noir-09.png",
    alt: "إعلان إطلاق عطر NOIR 09 بسعر 1,250 جنيه بستايل أسود وذهبي",
    desc: "إعلان إطلاق لعطر NOIR 09 بستايل فاخر: خلفية سوداء مع إضاءة ذهبية، اسم المنتج بخط أنيق، رسالة «BE UNFORGETTABLE» وسعر 1,250 جنيه.",
    points: [
      "إحساس فخامة: أسود + ذهبي",
      "تكوين هادي يبرز زجاجة العطر",
      "رسالة قصيرة سهلة التذكر",
      "مناسب لإطلاق منتج أو براند جديد",
    ],
    palette: [
      { name: "أسود", hex: "#0a0906" },
      { name: "ذهبي", hex: "#c9a24b" },
      { name: "عنبري", hex: "#7a5a2b" },
    ],
  },
  {
    id: "pure-skin-serum",
    cat: "product",
    title: "PURE SKIN — Hydra Boost Serum",
    type: "إعلان منتج / Product Ad",
    img: "assets/img/pure-skin-serum.jpeg",
    alt: "بوست منتج PURE SKIN Hydra Boost Serum بسعر 337.50 جنيه وحجم 30 مل",
    desc: "بوست منتج لسيروم العناية بالبشرة Hydra Boost Serum من PURE SKIN بستايل فاتح ودافئ: حجم 30 مل، رسالة «DEEP HYDRATION»، وسعر 337.50 جنيه.",
    points: [
      "لوحة ألوان فاتحة ودافئة تناسب منتجات السكين كير",
      "اسم المنتج HYDRA BOOST SERUM مع حجم 30 مل",
      "السعر 337.50 جنيه ظاهر بشكل واضح",
      "رسالة قصيرة سهلة التذكر: DEEP HYDRATION",
    ],
    palette: [
      { name: "كريمي", hex: "#e2dcd1" },
      { name: "بيج", hex: "#c2b9ab" },
      { name: "زيتوني ذهبي", hex: "#897d57" },
    ],
  },
  {
    id: "urban-district",
    cat: "fashion",
    title: "URBAN DISTRICT — خصومات تصل 40%",
    type: "بوست تخفيضات / Sale Post",
    img: "assets/img/sale-post.png",
    alt: "بوست تخفيضات URBAN DISTRICT بخصم يصل إلى 40% على الملابس",
    desc: "بوست سيل لبراند ملابس بستايل أسود ونيون أخضر: خصم يصل 40% على مجموعة مختارة، مع عرض المنتجات وتسميتها بالعربي.",
    points: [
      "تباين قوي: أسود + أخضر ليموني",
      "عرض 3 منتجات بأسمائها",
      "تنبيه واضح: العروض على المنتجات المختارة فقط",
      "شكل شبابي يناسب براندات الملابس",
    ],
    palette: [
      { name: "أسود", hex: "#0a0a0a" },
      { name: "ليموني", hex: "#c6f432" },
      { name: "رمادي", hex: "#9ca3af" },
    ],
  },
  {
    id: "aurex-s7",
    cat: "auto",
    fit: "contain",
    title: "AUREX S7 — إطلاق سيدان فاخرة 2026",
    type: "إعلان سيارة / Automotive Ad",
    img: "assets/img/aurex-s7.jpeg",
    alt: "إعلان AUREX S7 2026 لاكشري سيدان: 250 حصان، دفع رباعي، 2.0 توربو، بسعر 2,550,000 جنيه",
    desc: "إعلان إطلاق لسيدان فاخرة 2026 من AUREX MOTORS بستايل داكن: شعار «DRIVE THE EXTRAORDINARY»، مواصفات مختصرة (250 HP / AWD / 2.0 TURBO)، سعر 2,550,000 جنيه مع توفير 250,000 جنيه، ودعوة لحجز تجربة قيادة.",
    points: [
      "لوحة داكنة (أسود وكحلي) بإحساس فخم يناسب فئة السيارات",
      "المواصفات الأساسية في لمحة: 250 HP، AWD، 2.0 TURBO",
      "السعر 2,550,000 جنيه مع إبراز توفير 250,000 جنيه",
      "دعوة واضحة لحجز تجربة قيادة: BOOK YOUR TEST DRIVE",
      "مقاس عمودي 4:5 مناسب لبوستات فيسبوك وإنستجرام",
    ],
    palette: [
      { name: "أسود ليلي", hex: "#080c13" },
      { name: "كحلي فحمي", hex: "#1b232a" },
      { name: "أزرق معدني", hex: "#4d7da2" },
    ],
  },
  {
    id: "skyline-residences",
    cat: "realestate",
    title: "SKYLINE RESIDENCES — إعلان مشروع سكني",
    type: "إعلان عقاري / Real Estate Ad",
    img: "assets/img/skyline-residences.png",
    alt: "إعلان مشروع SKYLINE RESIDENCES: يبدأ من 3,500,000 جنيه، مقدم 10%، تقسيط 8 سنين",
    desc: "إعلان كمبوند سكني في العاصمة الإدارية بستايل كحلي وذهبي: السعر يبدأ من 3,500,000 جنيه، مقدم 10%، وتقسيط حتى 8 سنين.",
    points: [
      "ستايل راقٍ: كحلي + ذهبي",
      "أهم الأرقام في بلوك واحد واضح",
      "توازن بين صورة المشروع والبيانات",
      "مناسب للمطورين والمكاتب العقارية",
    ],
    palette: [
      { name: "كحلي", hex: "#0e2340" },
      { name: "ذهبي", hex: "#c9a24b" },
      { name: "برتقالي", hex: "#e88a3a" },
    ],
  },
  {
    id: "veltor-x9",
    cat: "auto",
    title: "VELTOR X9 — إطلاق SUV فاخر 2027",
    type: "إعلان سيارة / Automotive Ad",
    img: "assets/img/veltor-x9.jpeg",
    alt: "إعلان VELTOR X9 2027 لوكشري SUV: 320 حصان، دفع رباعي، 7 مقاعد، بسعر 3,850,000 جنيه",
    desc: "إعلان إطلاق لـ SUV فاخر 2027 من VELTOR AUTOMOTIVE بستايل أسود وذهبي: «قوة تتخطى التوقعات.» مع مواصفات 320 HP / AWD / 7 مقاعد، سعر 3,850,000 جنيه مع توفير 350,000 جنيه، ودعوة لحجز تجربة قيادة.",
    points: [
      "ستايل أسود فاخر مع لمسات ذهبية",
      "الهيدلاين العربي: «قوة تتخطى التوقعات.»",
      "شريط مواصفات مرتب: LUXURY SUV | 320 HP | AWD | 7 SEATS",
      "السعر 3,850,000 جنيه مع إبراز توفير 350,000 جنيه",
      "دعوة واضحة: BOOK YOUR TEST DRIVE",
    ],
    palette: [
      { name: "أسود", hex: "#080b0f" },
      { name: "فحمي", hex: "#2d3035" },
      { name: "ذهبي", hex: "#c1a46e" },
    ],
  },
  {
    id: "zr-one",
    cat: "auto",
    title: "ZENITH ZR ONE — رياضية كهربائية 2027",
    type: "إعلان سيارة كهربائية / EV Ad",
    img: "assets/img/zr-one.jpeg",
    alt: "إعلان ZENITH MOTORS ZR ONE 2027: سيارة رياضية كهربائية بالكامل، 480 حصان، مدى 620 كم، بسعر 3,250,000 جنيه",
    desc: "إعلان إطلاق لسيارة رياضية كهربائية بالكامل من ZENITH MOTORS بستايل مستقبلي غامق ولمسات سماوية: «المستقبل يبدأ يتحرك.» مع 480 HP، مدى 620 كم، دفع رباعي AWD، سعر 3,250,000 جنيه مع توفير 350,000 جنيه، ودعوة: DISCOVER THE FUTURE.",
    points: [
      "ستايل مستقبلي: أسود/كحلي مع إضاءة سماوية",
      "الهيدلاين العربي: «المستقبل يبدأ يتحرك.»",
      "شريط مواصفات واضح: 480 HP | 620 KM | AWD",
      "السعر 3,250,000 جنيه مع إبراز توفير 350,000 جنيه",
      "بادج FULLY ELECTRIC SPORTS CAR بيوضح نوع المنتج فوراً",
    ],
    palette: [
      { name: "كحلي ليلي", hex: "#091018" },
      { name: "أزرق فولاذي", hex: "#455b6b" },
      { name: "سماوي كهربائي", hex: "#38b8f3" },
    ],
  },
];

/* ==========================================================================
   ٣. تطبيق بيانات التواصل
   ========================================================================== */

function applyConfig() {
  document.querySelectorAll("[data-brand]").forEach((el) => {
    el.textContent = CONFIG.brandName;
  });

  const waBase = "https://wa.me/" + CONFIG.whatsapp + "?text=";
  document.querySelectorAll("[data-wa]").forEach((el) => {
    const msg = el.getAttribute("data-wa-msg") || CONFIG.defaultWaMsg;
    el.setAttribute("href", waBase + encodeURIComponent(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  document.querySelectorAll("[data-email]").forEach((el) => {
    el.setAttribute("href", "mailto:" + CONFIG.email);
  });

  document.querySelectorAll("[data-email-text]").forEach((el) => {
    el.textContent = CONFIG.email;
  });

  document.querySelectorAll("[data-ig]").forEach((el) => {
    if (!CONFIG.instagram) {
      const sep = el.previousElementSibling;
      if (sep && sep.classList.contains("sep")) sep.remove();
      el.remove();
      return;
    }
    el.setAttribute("href", CONFIG.instagram);
  });
}

/* ==========================================================================
   ٤. رسم كروت الأعمال
   ========================================================================== */

const grid = document.getElementById("workGrid");
const arrowSvg =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';

function cardHTML(p) {
  const dots = p.palette
    .map((c) => `<span class="dot" style="--c:${c.hex}" title="${c.name}"></span>`)
    .join("");

  return `
    <article class="work-card" role="button" tabindex="0" data-cat="${p.cat}" data-id="${p.id}" aria-label="اعرض تفاصيل: ${p.title}">
      <div class="card-media${p.fit === "contain" ? " is-contain" : ""}">
        <img src="${p.img}" alt="${p.alt}" loading="lazy" width="1080" height="1080">
        <span class="badge-concept">Concept</span>
        <div class="card-view"><span>اعرض التفاصيل</span></div>
      </div>
      <div class="card-body">
        <span class="card-type">${p.type}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="card-foot">
          <div class="dots" aria-hidden="true">${dots}</div>
          <span class="card-more">التفاصيل ${arrowSvg}</span>
        </div>
      </div>
    </article>`;
}

function renderCards() {
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(cardHTML).join("");
}

/* ==========================================================================
   ٥. الفلترة + الـ Lightbox
   ========================================================================== */

let activeFilter = "all";
let visibleProjects = PROJECTS.slice();

const filterButtons = document.querySelectorAll(".filter-btn");

function applyFilter(filter) {
  activeFilter = filter;
  visibleProjects = filter === "all" ? PROJECTS.slice() : PROJECTS.filter((p) => p.cat === filter);

  filterButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.filter === filter);
    btn.setAttribute("aria-pressed", btn.dataset.filter === filter ? "true" : "false");
  });

  if (grid) {
    grid.querySelectorAll(".work-card").forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("is-hidden", !show);
    });
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

/* ---------- Lightbox ---------- */

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
const lbType = document.getElementById("lbType");
const lbDesc = document.getElementById("lbDesc");
const lbCat = document.getElementById("lbCat");
const lbPoints = document.getElementById("lbPoints");
const lbPalette = document.getElementById("lbPalette");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

let currentIndex = 0;
let lastFocused = null;

function fillLightbox(p) {
  lbImg.src = p.img;
  lbImg.alt = p.alt;
  lbTitle.textContent = p.title;
  lbType.textContent = p.type;
  lbDesc.textContent = p.desc;
  lbCat.textContent = CATS[p.cat] || "";
  lbPoints.innerHTML = p.points.map((pt) => `<li>${pt}</li>`).join("");
  lbPalette.innerHTML = p.palette
    .map((c) => `<span class="lb-swatch" style="--c:${c.hex}" title="${c.name}"></span>`)
    .join("");
}

function openLightbox(index) {
  if (!visibleProjects.length) return;
  currentIndex = (index + visibleProjects.length) % visibleProjects.length;
  fillLightbox(visibleProjects[currentIndex]);
  lastFocused = document.activeElement;
  lightbox.hidden = false;
  document.body.classList.add("no-scroll");
  const closeBtn = lightbox.querySelector(".lb-close");
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("no-scroll");
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function stepLightbox(dir) {
  const total = visibleProjects.length;
  if (!total) return;
  currentIndex = (currentIndex + dir + total) % total;
  fillLightbox(visibleProjects[currentIndex]);
}

function onGridActivate(e) {
  const card = e.target.closest(".work-card");
  if (!card || card.classList.contains("is-hidden")) return;
  const id = card.dataset.id;
  const index = visibleProjects.findIndex((p) => p.id === id);
  if (index !== -1) openLightbox(index);
}

if (grid) {
  grid.addEventListener("click", onGridActivate);
  grid.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onGridActivate(e);
    }
  });
}

if (lightbox) {
  lightbox.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowLeft") {
      stepLightbox(1); // في العربي: الشمال = التالي
    } else if (e.key === "ArrowRight") {
      stepLightbox(-1);
    } else if (e.key === "Tab") {
      // حصر التركيز جوه الـ Lightbox
      const focusables = lightbox.querySelectorAll("button, [href]");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================================================
   ٦. الهيدر + قائمة الموبايل
   ========================================================================== */

const header = document.getElementById("header");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

function onScroll() {
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

function closeNav() {
  if (!nav || !navToggle) return;
  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "فتح القائمة");
}

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    navToggle.setAttribute("aria-label", isOpen ? "إغلاق القائمة" : "فتح القائمة");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (e) => {
    if (!nav.classList.contains("open")) return;
    if (nav.contains(e.target) || navToggle.contains(e.target)) return;
    closeNav();
  });
}

/* ==========================================================================
   ٧. Scroll reveal
   ========================================================================== */

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    // threshold 0 + هامش سفلي: العنصر يظهر أول ما يدخل الشاشة حتى لو طويل جداً (زي جريد الأعمال في الموبايل)
    { threshold: 0, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach((el) => io.observe(el));
}

/* ==========================================================================
   ٨. التشغيل
   ========================================================================== */

applyConfig();
renderCards();
initReveal();
applyFilter("all");

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
