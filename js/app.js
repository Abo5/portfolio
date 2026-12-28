/* ==========================================================================
   ABO5 SPATIAL 3D STUDIO (v10) — APPLICATION CONTROLLER
   Wires Live WebGL 3D Sculpture Engine + Reversible Hardware Scroll Engine +
   Full Bilingual AR/EN (including live hardware screen UI) + Dark/Light +
   Story Sheet + Searchable 47-Work Archive + Direct Contact Form.
   ========================================================================== */

import { PROFILE, REPOSITORIES } from "./data.js";
import { createLusion3DStage } from "./lusion-3d.js";
import { initSpatialScroll } from "./spatial-scroll.js";

const STORIES = {
  traceo: {
    url: "https://github.com/Abo5/traceo",
    img: "assets/v9-traceo.webp",
    ar: {
      kicker: "ذكاء اصطناعي للجودة",
      title: "تدقيق · Traceo",
      summary: "منصة ذكية تساعد فرق العمل على التأكد من أن منتجاتهم الرقمية تعمل بدقة وموثوقية تامة قبل إطلاقها للناس.",
      points: [
        "تحوّل متطلبات المشروع المكتوبة إلى خطة فحص واضحة ومنظمة تلقائياً.",
        "تمنع الأخطاء العشوائية وتتأكد من صحة كل خطوة قبل اعتمادها.",
        "مصممة للعمل بخصوصية عالية داخل بيئات العمل المغلقة والحساسة."
      ]
    },
    en: {
      kicker: "Intelligent Quality",
      title: "Traceo",
      summary: "An intelligent platform that helps teams make sure their digital products work reliably before reaching people.",
      points: [
        "Turns written product requirements into clear, dependable verification plans automatically.",
        "Eliminates guesswork by checking every detail against real specifications.",
        "Built to operate privately inside high-trust, airgapped environments."
      ]
    }
  },
  pi: {
    url: "https://github.com/Abo5/raspberry-pi-monitor",
    img: "assets/v9-hardware.webp",
    ar: {
      kicker: "تحكّم ذكي عن بُعد",
      title: "التحكّم من جيبك",
      summary: "تجربة سلسة تربط هاتفك الآيفون بأجهزتك الشخصية لمتابعة حالتها والتحكّم بها بضغطة زر وبخصوصية كاملة.",
      points: [
        "اتصال مشفّر مباشر بين جهازك وهاتفك دون الحاجة لأي حساب سحابي وسيط.",
        "إعداد سريع بخطوة واحدة ومتابعة فورية لحالة الجهاز وأدائه.",
        "واجهة هادئة وسريعة الاستجابة للتحكّم السلس من أي مكان."
      ]
    },
    en: {
      kicker: "Private Remote Control",
      title: "Control From Your Pocket",
      summary: "A calm iPhone companion that lets you check on and control your personal devices from anywhere with total privacy.",
      points: [
        "Direct encrypted connection between your phone and your device with no third-party cloud.",
        "Effortless setup with instant visibility into device health and activity.",
        "Fluid, responsive interface designed for one-handed use."
      ]
    }
  },
  anaa: {
    url: "https://github.com/Abo5/Anaa-app",
    img: "assets/v9-anaa.webp",
    ar: {
      kicker: "تطبيق يومي للآيفون",
      title: "آناء · سكينة يومية",
      summary: "رفيق يومي هادئ للأذكار ومواقيت الصلاة على الآيفون، بُني بلونين فقط ليبعدك عن الضجيج البصري ويمنحك صفاءً كاملاً.",
      points: [
        "تصميم عربي أصيل فائق الهدوء بلا إعلانات وبلا تشتيت.",
        "يعمل معك في كل وقت ومكان دون الحاجة لاتصال بالإنترنت.",
        "يدعم الويدجت على شاشة الآيفون لمتابعة المواقيت بلمحة سريعة."
      ]
    },
    en: {
      kicker: "Daily iPhone Companion",
      title: "Anaa · Daily Stillness",
      summary: "A calm Arabic-first prayer and adhkar companion for iPhone crafted strictly in two tones to remove visual noise.",
      points: [
        "Serene monochrome design with zero ads and zero distractions.",
        "Works everywhere with complete offline reliability.",
        "Clean iPhone home-screen widgets for effortless daily glances."
      ]
    }
  },
  odysseus: {
    url: "https://github.com/Abo5/odysseus-go",
    img: "assets/v9-odysseus.webp",
    ar: {
      kicker: "مساعد شخصي خاص",
      title: "أوديسيوس · مساحتك الخاصة",
      summary: "مساحة عمل شخصية واحدة تجمع مهامك وملاحظاتك ومواعيدك، مدعومة بمساعد ذكي يعمل لصالحك ويبقى تحت سيطرتك.",
      points: [
        "تجمع المهام والملاحظات والجدول اليومي في مكان واحد بسيط ومنظم.",
        "ذاكرة ذكية تساعدك على استرجاع أفكارك وأعمالك بسرعة.",
        "خصوصية وحماية كاملة لبياناتك الشخصية دون الاعتماد على أطراف خارجية."
      ]
    },
    en: {
      kicker: "Private Personal Workspace",
      title: "Odysseus",
      summary: "One quiet workspace bringing together your tasks, notes, and schedule with a personal AI assistant that stays private.",
      points: [
        "Unifies daily tasks, notes, and calendar in a calm personal space.",
        "Intelligent recall helps you find past ideas and notes effortlessly.",
        "Built from the ground up so your personal information stays yours."
      ]
    }
  }
};

const COPY = {
  ar: {
    title: "عبدالله صالح (Abo5) — يصنع منتجات رقمية تبقى",
    skip: "انتقل إلى المحتوى الرئيسي",
    brand: "عبدالله صالح",
    navWorks: "الأعمال",
    navContact: "تواصل",
    themeToLight: "التبديل إلى الوضع الفاتح",
    themeToDark: "التبديل إلى الوضع الداكن",
    closeLabel: "إغلاق",
    heroKicker: "عبدالله صالح · الرياض",
    heroTop: "أصنع منتجات رقمية",
    heroAccent: "تبقى في الذاكرة.",
    heroLead: "أحوّل الأفكار المعقّدة إلى تطبيقات ومنصات هادئة، دقيقة، وممتعة في الاستخدام اليومي — من الفكرة الأولى حتى الإطلاق.",
    heroCta1: "استكشف الأعمال",
    heroCta2: "تواصل معي",
    heroScroll: "اسحب للأسفل لمشاهدة تركيب الأجهزة ↓",
    dock: [
      { name: "تدقيق · Traceo", meta: "منصة جودة ذكية" },
      { name: "التحكّم من جيبك", meta: "ربط آيفون خاص" },
      { name: "تطبيق آناء", meta: "تطبيق يومي هادئ" },
      { name: "أوديسيوس", meta: "مساحة عمل خاصة" }
    ],
    storyCta: "اقرأ القصة",
    w: [
      { label: "ذكاء اصطناعي للجودة", title: "تدقيق · Traceo", story: "منصة ذكية تتأكد من أن منتجاتك الرقمية تعمل بدقة وموثوقية تامة قبل وصولها للناس — تحوّل متطلبات العمل إلى فحوصات واضحة بلا تخمين." },
      { label: "تحكّم ذكي عن بُعد", title: "التحكّم من جيبك", story: "تطبيق آيفون خاص يربطك مباشرة بأجهزتك الشخصية لمتابعة حالتها والتحكّم بها بضغطة زر — دون أي حساب سحابي أو طرف ثالث." },
      { label: "تطبيق يومي للآيفون", title: "آناء · سكينة يومية", story: "رفيق أذكار ومواقيت صلاة مصمّم بلونين فقط ليزيل الضجيج البصري — يعمل معك في كل مكان بلا إنترنت وبلا إعلانات." },
      { label: "مساعد شخصي خاص", title: "أوديسيوس · مساحتك الخاصة", story: "مساحة عمل شخصية واحدة تجمع مهامك وملاحظاتك ومواعيدك مع مساعد ذكي يتذكّر سياقك ويحفظ خصوصيتك بالكامل." }
    ],
    // Live translated UI inside the realistic hardware screens
    ui: {
      "ui-mb-pill-1": "تحقق فوري من المتطلبات",
      "ui-mb-pill-2": "خصوصية وبيئة معزولة",
      "ui-mb-title": "تدقيق · Traceo",
      "ui-mb-status": "جاهز للإطلاق",
      "ui-mb-sum-title": "اكتمال مطابقة المتطلبات",
      "ui-mb-sum-sub": "جميع الفحوصات الأساسية موثّقة بلا أخطاء",
      "ui-mb-r1": "رحلة تسجيل الدخول والوصول",
      "ui-mb-t1": "مطابق",
      "ui-mb-r2": "التحقق من الطلبات والمدفوعات",
      "ui-mb-t2": "مطابق",
      "ui-mb-r3": "تصدير ملف الاعتماد النهائي",
      "ui-mb-t3": "مكتمل",
      "ui-hw-toast": "اتصال مباشر مشفّر — بلا سحابة",
      "ui-hw-dev": "جهاز الاستوديو",
      "ui-hw-live": "متصل",
      "ui-hw-m1": "النشاط",
      "ui-hw-m2": "الحرارة",
      "ui-hw-ctrl": "تحكّم سريع",
      "ui-hw-b1": "عرض الشاشة",
      "ui-hw-b2": "حالة آمنة",
      "ui-hw-lat": "استجابة فورية",
      "ui-an-back-h": "أذكار المساء",
      "ui-an-dhikr": "سُبحانَ اللهِ وَبِحَمدِه",
      "ui-an-brand": "آناء",
      "ui-an-city": "الرياض",
      "ui-an-next-lbl": "الصلاة القادمة",
      "ui-an-next-name": "المغرب",
      "ui-an-next-rem": "متبقي 14 دقيقة",
      "ui-an-p1": "الفجر",
      "ui-an-p2": "الظهر",
      "ui-an-p3": "العصر",
      "ui-an-p4": "المغرب",
      "ui-an-p5": "العشاء",
      "ui-an-wk": "ويدجت الشاشة",
      "ui-an-wv": "المغرب · 05:18",
      "ui-an-ws": "يعمل بلا إنترنت",
      "ui-od-search": "ابحث في ملاحظاتك أو اسأل المساعد...",
      "ui-od-priv": "خاص بك",
      "ui-od-n1": "اليوم",
      "ui-od-n2": "الملاحظات",
      "ui-od-n3": "المواعيد",
      "ui-od-n4": "الذاكرة",
      "ui-od-head": "خطة اليوم",
      "ui-od-t1": "مراجعة إطلاق النسخة الجديدة",
      "ui-od-t2": "تلخيص أفكار التصميم القادمة",
      "ui-od-t3": "تحضير اجتماع الساعة الرابعة",
      "ui-od-note": "ملاحظة محفوظة: تبسيط الواجهة يضاعف وضوح التجربة للمستخدم.",
      "ui-od-ai-h": "المساعد الشخصي",
      "ui-od-q": "ما أهم أولوياتي قبل المساء؟",
      "ui-od-a": "تبقّى اجتماع الرابعة فقط، وكل الملاحظات المرتبطة جاهزة أمامك.",
      "ui-od-foot": "اكتب سؤالك هنا..."
    },
    finale: [
      { title: "تدقيق · Traceo", sub: "فحص وجودة المنتجات الرقمية بذكاء ودقة" },
      { title: "التحكّم من جيبك", sub: "متابعة أجهزتك من الآيفون بخصوصية كاملة" },
      { title: "آناء · سكينة يومية", sub: "أذكار ومواقيت صلاة بهدوء أحادي اللون" },
      { title: "أوديسيوس", sub: "مساحة عمل ومساعد شخصي تحت سيطرتك" }
    ],
    cLabel: "تواصل مباشر",
    cHeading: "لنبني فكرتك القادمة.",
    cLead: "إذا كانت لديك فكرة أو منتج تريد تحويله إلى تجربة حقيقية بسيطة ومتقنة — يسعدني الحديث معك.",
    copyEmail: "نسخ البريد الإلكتروني",
    toggleMsg: "أرسل رسالة سريعة",
    chEmail: "البريد الإلكتروني",
    lblName: "الاسم",
    phName: "اسمك الكريم",
    lblEmail: "البريد الإلكتروني",
    lblMsg: "رسالتك",
    phMsg: "أخبرني باختصار عن فكرتك...",
    lblSend: "إرسال الرسالة",
    allWorks: "استعراض الأرشيف الكامل (47)",
    footCopy: "عبدالله صالح · الرياض",
    footTop: "العودة للبداية ↑",
    sheetLink: "مشاهدة المشروع على GitHub ↗",
    archiveKicker: "الأرشيف الكامل",
    archiveTitle: "جميع الأعمال المنشورة (47)",
    archiveSearch: "ابحث باسم العمل...",
    archiveEmpty: "لا توجد أعمال مطابقة لهذا البحث.",
    archiveAllLink: "فتح الحساب الكامل على GitHub ↗",
    copied: "تم النسخ إلى الحافظة",
    langToast: "تم التبديل إلى العربية",
    errName: "يرجى كتابة اسمك.",
    errEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    errMsg: "يرجى كتابة رسالة مختصرة (10 أحرف على الأقل).",
    sentOk: "تم تجهيز رسالتك وفتح تطبيق البريد — يمكنك أيضاً نسخ البريد مباشرة."
  },
  en: {
    title: "Abdullah Saleh (Abo5) — Crafting Digital Products That Last",
    skip: "Skip to main content",
    brand: "Abdullah Saleh",
    navWorks: "Selected Work",
    navContact: "Contact",
    themeToLight: "Switch to Light Mode",
    themeToDark: "Switch to Dark Mode",
    closeLabel: "Close",
    heroKicker: "Abdullah Saleh · Riyadh",
    heroTop: "Crafting digital products",
    heroAccent: "that stay with people.",
    heroLead: "I turn complex ideas into calm, thoughtful apps and platforms people enjoy using every day—from first concept to launch.",
    heroCta1: "Explore Work",
    heroCta2: "Get in Touch",
    heroScroll: "Scroll down to watch the hardware assemble ↓",
    dock: [
      { name: "Traceo", meta: "Intelligent QA platform" },
      { name: "Pocket Control", meta: "Private iPhone pairing" },
      { name: "Anaa · Stillness", meta: "Daily offline iOS app" },
      { name: "Odysseus", meta: "Private workspace" }
    ],
    storyCta: "Read the story",
    w: [
      { label: "Intelligent Quality", title: "Traceo", story: "An intelligent platform that ensures digital products work accurately before reaching people—turning specs into verified confidence." },
      { label: "Private Remote Control", title: "Control From Your Pocket", story: "A private iPhone companion linking directly to your personal hardware for instant status and control—with zero cloud accounts." },
      { label: "Daily iPhone Companion", title: "Anaa · Daily Stillness", story: "A monochrome prayer and adhkar companion designed in two quiet tones to remove visual noise—completely offline, zero ads." },
      { label: "Private Personal Workspace", title: "Odysseus", story: "One quiet workspace unifying your tasks, notes, and schedule with a personal assistant that remembers context and stays yours." }
    ],
    ui: {
      "ui-mb-pill-1": "Instant spec verification",
      "ui-mb-pill-2": "Private airgapped mode",
      "ui-mb-title": "Traceo · Verification",
      "ui-mb-status": "Release Ready",
      "ui-mb-sum-title": "Requirements Verified",
      "ui-mb-sum-sub": "Every critical flow checked with zero guesswork",
      "ui-mb-r1": "Sign-in & access journey",
      "ui-mb-t1": "Verified",
      "ui-mb-r2": "Orders & checkout validation",
      "ui-mb-t2": "Verified",
      "ui-mb-r3": "Final sign-off report export",
      "ui-mb-t3": "Complete",
      "ui-hw-toast": "Direct encrypted link — no cloud",
      "ui-hw-dev": "Studio Device",
      "ui-hw-live": "Connected",
      "ui-hw-m1": "Activity",
      "ui-hw-m2": "Temp",
      "ui-hw-ctrl": "Quick Actions",
      "ui-hw-b1": "Open Screen",
      "ui-hw-b2": "Safe Mode",
      "ui-hw-lat": "Instant latency",
      "ui-an-back-h": "Evening Adhkar",
      "ui-an-dhikr": "SubhanAllah wa bihamdih",
      "ui-an-brand": "Anaa",
      "ui-an-city": "Riyadh",
      "ui-an-next-lbl": "Next Prayer",
      "ui-an-next-name": "Maghrib",
      "ui-an-next-rem": "14 minutes remaining",
      "ui-an-p1": "Fajr",
      "ui-an-p2": "Dhuhr",
      "ui-an-p3": "Asr",
      "ui-an-p4": "Maghrib",
      "ui-an-p5": "Isha",
      "ui-an-wk": "Lock-Screen Widget",
      "ui-an-wv": "Maghrib · 05:18",
      "ui-an-ws": "100% Offline",
      "ui-od-search": "Search notes or ask your assistant...",
      "ui-od-priv": "Private",
      "ui-od-n1": "Today",
      "ui-od-n2": "Notes",
      "ui-od-n3": "Schedule",
      "ui-od-n4": "Memory",
      "ui-od-head": "Today's Focus",
      "ui-od-t1": "Review final release polish",
      "ui-od-t2": "Summarize upcoming design notes",
      "ui-od-t3": "Prepare 4:00 PM studio review",
      "ui-od-note": "Saved note: Simplicity multiplies clarity on every screen.",
      "ui-od-ai-h": "Personal Assistant",
      "ui-od-q": "What's left before evening?",
      "ui-od-a": "Only the 4:00 PM review remains, with all linked notes ready.",
      "ui-od-foot": "Ask anything privately..."
    },
    finale: [
      { title: "Traceo", sub: "Smart quality checks before every product release" },
      { title: "Control From Your Pocket", sub: "Private remote control of your devices from iPhone" },
      { title: "Anaa · Daily Stillness", sub: "Calm monochrome prayer & adhkar iPhone app" },
      { title: "Odysseus", sub: "Unified workspace & private personal assistant" }
    ],
    cLabel: "Direct Contact",
    cHeading: "Let's build your next idea.",
    cLead: "Have an idea or product you want to turn into a simple, memorable experience? I'd love to hear from you.",
    copyEmail: "Copy Email",
    toggleMsg: "Send a Message",
    chEmail: "Email",
    lblName: "Name",
    phName: "Your name",
    lblEmail: "Email",
    lblMsg: "Message",
    phMsg: "Tell me briefly about your idea...",
    lblSend: "Send Message",
    allWorks: "Browse Complete Archive (47)",
    footCopy: "Abdullah Saleh · Riyadh",
    footTop: "Back to top ↑",
    sheetLink: "View Project on GitHub ↗",
    archiveKicker: "Complete Index",
    archiveTitle: "All Published Works (47)",
    archiveSearch: "Search works...",
    archiveEmpty: "No matching works found.",
    archiveAllLink: "Open full GitHub profile ↗",
    copied: "Copied to clipboard",
    langToast: "Switched to English",
    errName: "Please enter your name.",
    errEmail: "Please enter a valid email address.",
    errMsg: "Please write a brief message (at least 10 characters).",
    sentOk: "Your message is ready in your mail app—you can also copy the email directly."
  }
};

const ICONS = {
  sun: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="3.5"/><path d="M10 2.2v1.6M10 16.2v1.6M3.8 10H2.2M17.8 10h-1.6M4.9 4.9 6 6M14 14l1.1 1.1M15.1 4.9 14 6M6 14l-1.1 1.1"/></svg>`,
  moon: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 12.2A6.8 6.8 0 0 1 7.8 3.5a6.8 6.8 0 1 0 8.7 8.7Z"/></svg>`
};

const state = { lang: "ar", theme: "dark", activeSheet: null, lastFocus: null };
let stage3d = null;
let spatial = null;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const c = () => COPY[state.lang];
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(c().copied);
  } catch {
    showToast(text);
  }
}

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  try { localStorage.setItem("abo5_theme", state.theme); } catch {}
  const btn = $("#theme-toggle");
  if (btn) {
    const isDark = state.theme === "dark";
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", isDark ? c().themeToLight : c().themeToDark);
  }
  stage3d?.setTheme(state.theme === "light");
}

function applyLanguage(lang, announce = false) {
  state.lang = lang === "en" ? "en" : "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  try { localStorage.setItem("abo5_lang", state.lang); } catch {}

  const d = c();
  document.title = d.title;
  $$(".lang-toggle__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  applyTheme(state.theme);

  const set = (id, txt) => {
    const el = $(`#${id}`);
    if (el) el.textContent = txt;
  };

  set("skip-link", d.skip);
  set("brand-name", d.brand);
  set("nav-works", d.navWorks);
  set("nav-contact", d.navContact);
  $("#sheet-close")?.setAttribute("aria-label", d.closeLabel);

  set("hero-kicker", d.heroKicker);
  set("hero-title-top", d.heroTop);
  set("hero-title-accent", d.heroAccent);
  set("hero-lead", d.heroLead);
  set("hero-cta-primary-lbl", d.heroCta1);
  set("hero-cta-secondary", d.heroCta2);
  set("hero-scroll-lbl", d.heroScroll);

  d.dock.forEach((item, i) => {
    set(`dock-name-${i + 1}`, item.name);
    set(`dock-meta-${i + 1}`, item.meta);
  });

  $$(".story-cta-lbl").forEach((el) => { el.textContent = d.storyCta; });

  d.w.forEach((item, i) => {
    set(`w${i + 1}-label`, item.label);
    set(`w${i + 1}-title`, item.title);
    set(`w${i + 1}-story`, item.story);
  });

  Object.entries(d.ui).forEach(([id, txt]) => set(id, txt));

  d.finale.forEach((item, i) => {
    set(`fp-${i + 1}`, item.title);
    set(`fp-sub-${i + 1}`, item.sub);
  });

  set("c-label", d.cLabel);
  set("closing-heading", d.cHeading);
  set("c-lead", d.cLead);
  set("copy-email-btn", d.copyEmail);
  set("toggle-msg-btn", d.toggleMsg);
  set("ch-email", d.chEmail);
  set("lbl-name", d.lblName);
  set("lbl-email", d.lblEmail);
  set("lbl-msg", d.lblMsg);
  set("lbl-send", d.lblSend);
  $("#c-name")?.setAttribute("placeholder", d.phName);
  $("#c-msg")?.setAttribute("placeholder", d.phMsg);
  set("lbl-all-works", d.allWorks);
  set("foot-copy", d.footCopy);
  set("foot-top", d.footTop);

  spatial?.refresh();
  stage3d?.setTheme(state.theme === "light");

  if (state.activeSheet === "archive") renderArchiveSheet("");
  else if (state.activeSheet && STORIES[state.activeSheet]) renderStorySheet(state.activeSheet);

  if (announce) showToast(d.langToast);
}

function openSheet(triggerEl) {
  state.lastFocus = triggerEl || document.activeElement;
  const s = $("#story-sheet");
  s.inert = false;
  s.classList.add("is-open");
  s.setAttribute("aria-hidden", "false");
  $("#drawer-backdrop").classList.add("is-open");
  document.body.classList.add("is-locked");
  $("#sheet-close")?.focus();
}

function closeSheet() {
  const s = $("#story-sheet");
  if (!s?.classList.contains("is-open")) return;
  s.classList.remove("is-open");
  s.setAttribute("aria-hidden", "true");
  s.inert = true;
  $("#drawer-backdrop").classList.remove("is-open");
  document.body.classList.remove("is-locked");
  state.activeSheet = null;
  state.lastFocus?.focus?.();
}

function renderStorySheet(id) {
  const st = STORIES[id];
  if (!st) return;
  state.activeSheet = id;
  const copy = st[state.lang];
  $("#sheet-kicker").textContent = copy.kicker;
  $("#sheet-title").textContent = copy.title;
  $("#sheet-link").href = st.url;
  $("#sheet-link-lbl").textContent = c().sheetLink;
  $("#sheet-body").innerHTML = `
    <div style="border-radius:14px;overflow:hidden;border:1px solid var(--border-default);background:#05020a">
      <img src="${esc(st.img)}" alt="${esc(copy.title)}" width="1344" height="756" style="width:100%;height:auto">
    </div>
    <p style="font-size:1rem;line-height:1.82;color:var(--text-primary);margin:0">${esc(copy.summary)}</p>
    <ul class="story-bullets">
      ${copy.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}
    </ul>
  `;
}

function renderArchiveSheet(query = "") {
  state.activeSheet = "archive";
  const d = c();
  $("#sheet-kicker").textContent = d.archiveKicker;
  $("#sheet-title").textContent = d.archiveTitle;
  $("#sheet-link").href = "https://github.com/Abo5?tab=repositories";
  $("#sheet-link-lbl").textContent = d.archiveAllLink;

  const q = query.trim().toLowerCase();
  const filtered = REPOSITORIES.filter((r) => !q || `${r.name} ${r.ar} ${r.en}`.toLowerCase().includes(q));
  const body = $("#sheet-body");
  let listWrap = $("#archive-sheet-list");
  if (!listWrap) {
    body.innerHTML = `
      <div>
        <label class="sr-only" for="archive-sheet-search">${esc(d.archiveSearch)}</label>
        <input id="archive-sheet-search" class="input" type="search" placeholder="${esc(d.archiveSearch)}" value="${esc(query)}">
      </div>
      <div id="archive-sheet-list" class="archive-list"></div>
    `;
    listWrap = $("#archive-sheet-list");
    $("#archive-sheet-search")?.addEventListener("input", (e) => renderArchiveSheet(e.target.value));
  }
  if (!filtered.length) {
    listWrap.innerHTML = `<div class="archive-empty">${esc(d.archiveEmpty)}</div>`;
    return;
  }
  listWrap.innerHTML = filtered.map((r) => `
    <a class="archive-row" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
      <div style="min-width:0">
        <div class="ltr-inline" style="font-weight:600;color:var(--text-primary);font-size:0.94rem">${esc(r.name)}</div>
        <div style="font-size:0.82rem;color:var(--text-secondary);margin-top:3px">${esc(r[state.lang] || r.en)}</div>
      </div>
      <span class="mono ltr-inline" style="font-size:0.74rem;color:var(--text-muted);flex-shrink:0">${esc(r.pushedAt.slice(0, 4))} ↗</span>
    </a>
  `).join("");
}

function trapFocus(container, e) {
  if (e.key !== "Tab") return;
  const list = $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled])', container);
  if (!list.length) return;
  if (e.shiftKey && document.activeElement === list[0]) {
    e.preventDefault();
    list[list.length - 1].focus();
  } else if (!e.shiftKey && document.activeElement === list[list.length - 1]) {
    e.preventDefault();
    list[0].focus();
  }
}

function initQuickMessage() {
  const form = $("#quick-msg-form");
  const toggle = $("#toggle-msg-btn");
  toggle?.addEventListener("click", () => {
    const open = form.hidden;
    form.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) $("#c-name")?.focus();
  });

  const check = (id, valid, msg) => {
    const el = $(`#${id}`);
    const err = $(`#${id}-err`);
    if (!valid) {
      el.setAttribute("aria-invalid", "true");
      err.textContent = msg;
      err.classList.add("is-visible");
      return false;
    }
    el.removeAttribute("aria-invalid");
    err.textContent = "";
    err.classList.remove("is-visible");
    return true;
  };

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = c();
    const name = $("#c-name").value.trim();
    const email = $("#c-email").value.trim();
    const msg = $("#c-msg").value.trim();
    const ok = [
      check("c-name", name.length >= 2, d.errName),
      check("c-email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), d.errEmail),
      check("c-msg", msg.length >= 10, d.errMsg)
    ].every(Boolean);
    if (!ok) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const btn = $("#msg-submit");
    btn.classList.add("is-loading");
    btn.disabled = true;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(`${name} (${email})\n\n${msg}`)}`;
    setTimeout(() => {
      btn.classList.remove("is-loading");
      btn.disabled = false;
      $("#msg-feedback").innerHTML = `<div class="alert-banner" role="status">${esc(d.sentOk)}</div>`;
      window.location.href = mailto;
    }, 180);
  });
}

function init() {
  let savedTheme = "dark";
  let savedLang = "ar";
  try {
    const st = localStorage.getItem("abo5_theme");
    if (st === "light" || st === "dark") savedTheme = st;
    const sl = localStorage.getItem("abo5_lang");
    if (sl === "ar" || sl === "en") savedLang = sl;
  } catch {}
  state.theme = savedTheme;

  stage3d = createLusion3DStage($("#lusion-3d"));
  spatial = initSpatialScroll({
    onScrollNorm: (n) => stage3d?.setScroll(n)
  });

  applyLanguage(savedLang, false);
  initQuickMessage();

  $$(".lang-toggle__btn").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang !== state.lang) applyLanguage(b.dataset.lang, true);
    })
  );
  $("#theme-toggle")?.addEventListener("click", () =>
    applyTheme(state.theme === "dark" ? "light" : "dark")
  );
  $("#sheet-close")?.addEventListener("click", closeSheet);
  $("#drawer-backdrop")?.addEventListener("click", closeSheet);

  document.addEventListener("click", (e) => {
    const jumpBtn = e.target.closest("[data-jump-act]");
    if (jumpBtn) {
      spatial?.scrollToAct(Number(jumpBtn.dataset.jumpAct));
      return;
    }
    const storyBtn = e.target.closest("[data-open-story]");
    if (storyBtn) {
      renderStorySheet(storyBtn.dataset.openStory);
      openSheet(storyBtn);
      return;
    }
    if (e.target.closest("#open-all-works")) {
      renderArchiveSheet("");
      openSheet(e.target.closest("#open-all-works"));
      return;
    }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSheet();
    else if ($("#story-sheet")?.classList.contains("is-open")) trapFocus($("#story-sheet"), e);
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
