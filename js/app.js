/* ==========================================================================
   ABO5 KINETIC MONOLITH (v7) — APPLICATION CONTROLLER
   Wires 3D Kinetic Stage, Reversible Scroll-Assembly Engine, Bilingual AR/EN,
   Dark/Alabaster Light Themes, Story Sheet, 47-Work Archive & Direct Contact.
   ========================================================================== */

import { PROFILE, REPOSITORIES } from "./data.js";
import { createKineticStage3D } from "./kinetic-stage-3d.js";
import { initKineticCinema } from "./kinetic-cinema.js";

const STORIES = {
  traceo: {
    url: "https://github.com/Abo5/traceo",
    img: "assets/v8-traceo.webp",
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
    img: "assets/v8-hardware.webp",
    ar: {
      kicker: "تحكّم ذكي عن بُعد",
      title: "التحكّم من جيبك",
      summary: "تجربة سلسة تربط هاتفك الآيفون بأجهزتك الشخصية لمتابعة حالتها والتحكم بها بضغطة زر وبخصوصية كاملة.",
      points: [
        "تشفير كامل بين جهازك وهاتفك دون الحاجة لأي حساب سحابي وسيط.",
        "إعداد سريع بخطوة واحدة ومتابعة فورية لحالة الجهاز وأدائه.",
        "واجهة هادئة وسريعة الاستجابة للتحكم السلس من أي مكان."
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
    img: "assets/v8-anaa.webp",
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
    img: "assets/v8-odysseus.webp",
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
    title: "عبدالله صالح (Abo5) — أصنع منتجات رقمية تُبقي أثراً",
    skip: "انتقل إلى المحتوى الرئيسي",
    brand: "عبدالله صالح",
    navWorks: "الأعمال",
    navContact: "تواصل",
    themeToLight: "التبديل إلى الوضع الفاتح",
    themeToDark: "التبديل إلى الوضع الداكن",
    hWhisper: "عبدالله صالح · الرياض",
    hLine1: "أصنع منتجات رقمية",
    hLine2: "تُبقي أثراً.",
    hDesc: "أحوّل الأفكار المتفرقة إلى تطبيقات ومنصات واحدة بسيطة، جميلة، وسهلة الاستخدام.",
    hCta1: "استعرض الأعمال",
    hCta2: "تواصل معي",
    hScroll: "اسحب للأسفل لترى القطع تتركّب معاً",
    sats: ["تدقيق", "التحكّم", "آناء", "أوديسيوس"],
    hwPill: "متصل · خصوصية كاملة",
    storyCta: "اقرأ القصة",
    w: [
      { label: "ذكاء اصطناعي للجودة", title: "تدقيق · Traceo", story: "منصة ذكية تجمع تفاصيل منتجك وتتحقق من جودته بدقة عالية قبل وصوله للناس — بلا أخطاء مفاجئة." },
      { label: "تحكّم ذكي عن بُعد", title: "التحكّم من جيبك", story: "تطبيق آيفون يتيح لك متابعة أجهزتك الشخصية والتحكّم بها عن بُعد بخصوصية تامة ومن أي مكان." },
      { label: "تطبيق يومي للآيفون", title: "آناء · سكينة يومية", story: "تطبيق أذكار ومواقيت صلاة مصمم بلونين فقط ليكون هادئاً وبسيطاً ويعمل معك في كل وقت بلا إنترنت." },
      { label: "مساعد شخصي خاص", title: "أوديسيوس · مساحتك الخاصة", story: "مساحة عمل ذكية تجمع مهامك وملاحظاتك ومواعيدك مع مساعد شخصي يحفظ خصوصيتك بالكامل." }
    ],
    filmstrip: ["01 · تدقيق", "02 · التحكّم من جيبك", "03 · آناء", "04 · أوديسيوس"],
    cLabel: "تواصل مباشر",
    cHeading: "لنبني فكرتك القادمة.",
    cLead: "إذا كانت لديك فكرة أو منتج تريد تحويله إلى تجربة حقيقية بسيطة ومتقنة — يسعدني الحديث معك.",
    copyEmail: "نسخ البريد",
    toggleMsg: "أرسل رسالة",
    lblName: "الاسم",
    phName: "اسمك الكريم",
    lblEmail: "البريد الإلكتروني",
    lblMsg: "رسالتك",
    phMsg: "أخبرني باختصار عن فكرتك...",
    lblSend: "إرسال الرسالة",
    allWorks: "استعراض كل الأعمال (47)",
    footCopy: "عبدالله صالح · الرياض",
    footTop: "العودة للبداية ↑",
    sheetLink: "مشاهدة المشروع على GitHub ↗",
    archiveKicker: "الأرشيف الكامل",
    archiveTitle: "جميع الأعمال المنشورة (47)",
    archiveSearch: "ابحث باسم العمل...",
    archiveAllLink: "فتح الحساب الكامل على GitHub ↗",
    copied: "تم النسخ",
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
    hWhisper: "Abdullah Saleh · Riyadh",
    hLine1: "Crafting digital products",
    hLine2: "that last.",
    hDesc: "Bringing scattered ideas together into calm, unified, and effortless apps and platforms built for real people.",
    hCta1: "Explore Work",
    hCta2: "Get in Touch",
    hScroll: "Scroll down to watch the pieces assemble",
    sats: ["Traceo", "Control", "Anaa", "Odysseus"],
    hwPill: "Connected · End-to-End Private",
    storyCta: "Read the story",
    w: [
      { label: "Intelligent Quality", title: "Traceo", story: "An intelligent platform that brings product details together and verifies reliability before reaching people." },
      { label: "Private Remote Control", title: "Control From Your Pocket", story: "A private iPhone companion that lets you check on and control your personal devices from anywhere." },
      { label: "Daily iPhone Companion", title: "Anaa · Daily Stillness", story: "A monochrome prayer and adhkar app crafted in two quiet tones—working everywhere without internet." },
      { label: "Private Personal Workspace", title: "Odysseus", story: "A smart workspace uniting your tasks, notes, and schedule with a personal assistant that respects your privacy." }
    ],
    filmstrip: ["01 · Traceo", "02 · Pocket Control", "03 · Anaa", "04 · Odysseus"],
    cLabel: "Direct Contact",
    cHeading: "Let's build your next idea.",
    cLead: "Have an idea or product you want to turn into a simple, memorable experience? I'd love to hear from you.",
    copyEmail: "Copy Email",
    toggleMsg: "Send a Message",
    lblName: "Name",
    phName: "Your name",
    lblEmail: "Email",
    lblMsg: "Message",
    phMsg: "Tell me briefly about your idea...",
    lblSend: "Send Message",
    allWorks: "Browse All Works (47)",
    footCopy: "Abdullah Saleh · Riyadh",
    footTop: "Back to top ↑",
    sheetLink: "View Project on GitHub ↗",
    archiveKicker: "Complete Index",
    archiveTitle: "All Published Works (47)",
    archiveSearch: "Search works...",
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
let cinema = null;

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
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    }
    showToast(c().copied);
  } catch { showToast(text); }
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
  $$(".lang-switch__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  applyTheme(state.theme);

  const set = (id, txt) => { const el = $(`#${id}`); if (el) el.textContent = txt; };
  set("skip-link", d.skip);
  set("brand-name", d.brand);
  set("nav-works", d.navWorks);
  set("nav-contact", d.navContact);
  set("h-whisper", d.hWhisper);
  set("hero-line-1", d.hLine1);
  set("hero-line-2", d.hLine2);
  set("h-desc", d.hDesc);
  set("h-cta-1", d.hCta1);
  set("h-cta-2", d.hCta2);
  set("h-scroll", d.hScroll);
  set("hw-pill-lbl", d.hwPill);
  d.sats.forEach((lbl, i) => set(`sat-lbl-${i + 1}`, lbl));
  d.filmstrip.forEach((lbl, i) => set(`ft-${i + 1}`, lbl));
  $$(".story-cta-lbl").forEach((el) => { el.textContent = d.storyCta; });

  d.w.forEach((item, i) => {
    set(`w${i + 1}-label`, item.label);
    set(`w${i + 1}-title`, item.title);
    set(`w${i + 1}-story`, item.story);
  });

  set("c-label", d.cLabel);
  set("closing-heading", d.cHeading);
  set("c-lead", d.cLead);
  set("copy-email-btn", d.copyEmail);
  set("toggle-msg-btn", d.toggleMsg);
  set("lbl-name", d.lblName);
  set("lbl-email", d.lblEmail);
  set("lbl-msg", d.lblMsg);
  set("lbl-send", d.lblSend);
  $("#c-name")?.setAttribute("placeholder", d.phName);
  $("#c-msg")?.setAttribute("placeholder", d.phMsg);
  set("lbl-all-works", d.allWorks);
  set("foot-copy", d.footCopy);
  set("foot-top", d.footTop);

  cinema?.refresh();

  if (state.activeSheet === "archive") renderArchiveSheet("");
  else if (state.activeSheet && STORIES[state.activeSheet]) renderStorySheet(state.activeSheet);

  if (announce) showToast(d.langToast);
}

/* ---- Clean Human Story Sheet & Optional 47-Work Archive Drawer ---- */
function openSheet(triggerEl) {
  state.lastFocus = triggerEl || document.activeElement;
  $("#story-sheet").classList.add("is-open");
  $("#story-sheet").setAttribute("aria-hidden", "false");
  $("#drawer-backdrop").classList.add("is-open");
  document.body.classList.add("is-locked");
  $("#sheet-close")?.focus();
}

function closeSheet() {
  const s = $("#story-sheet");
  if (!s?.classList.contains("is-open")) return;
  s.classList.remove("is-open");
  s.setAttribute("aria-hidden", "true");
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
    <div style="border-radius:18px;overflow:hidden;border:1px solid var(--border-default);background:#030304">
      <img src="${esc(st.img)}" alt="${esc(copy.title)}" width="1344" height="756" style="width:100%;height:auto">
    </div>
    <p style="font-size:1.02rem;line-height:1.85;color:var(--text-primary);margin:0">${esc(copy.summary)}</p>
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
      <div id="archive-sheet-list"></div>
    `;
    listWrap = $("#archive-sheet-list");
    $("#archive-sheet-search")?.addEventListener("input", (e) => renderArchiveSheet(e.target.value));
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
  if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); list[list.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === list[list.length - 1]) { e.preventDefault(); list[0].focus(); }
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
    const el = $(`#${id}`), err = $(`#${id}-err`);
    if (!valid) { el.setAttribute("aria-invalid", "true"); err.textContent = msg; err.classList.add("is-visible"); return false; }
    el.removeAttribute("aria-invalid"); err.textContent = ""; err.classList.remove("is-visible"); return true;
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
    if (!ok) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }

    const btn = $("#msg-submit");
    btn.classList.add("is-loading"); btn.disabled = true;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(`${name} (${email})\n\n${msg}`)}`;
    setTimeout(() => {
      btn.classList.remove("is-loading"); btn.disabled = false;
      $("#msg-feedback").innerHTML = `<div class="alert-banner" role="status">${esc(d.sentOk)}</div>`;
      window.location.href = mailto;
    }, 180);
  });
}

function init() {
  let savedTheme = "dark", savedLang = "ar";
  try {
    const st = localStorage.getItem("abo5_theme");
    if (st === "light" || st === "dark") savedTheme = st;
    const sl = localStorage.getItem("abo5_lang");
    if (sl === "ar" || sl === "en") savedLang = sl;
  } catch {}
  state.theme = savedTheme;

  stage3d = createKineticStage3D($("#kinetic-stage-3d"));
  cinema = initKineticCinema({ onScrollNorm: (n) => stage3d?.setScroll(n) });

  applyLanguage(savedLang, false);
  initQuickMessage();

  $$(".lang-switch__btn").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== state.lang) applyLanguage(b.dataset.lang, true); }));
  $("#theme-toggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $("#sheet-close")?.addEventListener("click", closeSheet);
  $("#drawer-backdrop")?.addEventListener("click", closeSheet);

  document.addEventListener("click", (e) => {
    const jumpBtn = e.target.closest("[data-jump-act]");
    if (jumpBtn) {
      cinema?.scrollToAct(Number(jumpBtn.dataset.jumpAct));
      return;
    }
    const storyBtn = e.target.closest("[data-open-story]");
    if (storyBtn) { renderStorySheet(storyBtn.dataset.openStory); openSheet(storyBtn); return; }
    if (e.target.closest("#open-all-works")) { renderArchiveSheet(""); openSheet(e.target.closest("#open-all-works")); return; }
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) { copyText(copyBtn.dataset.copy); return; }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSheet();
    else if ($("#story-sheet")?.classList.contains("is-open")) trapFocus($("#story-sheet"), e);
  });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
