/* ==========================================================================
   ABO5 STUDIO EDITION (v4) — INTERACTIVE CINEMA CONTROLLER
   Scroll Progress, Cinema Reveals, Pointer Specular Sheen, 21:9 Reel,
   Playable Systems Bench, SVG Ring Anaa iPhone, HiDPI Canvas Observatory, ⌘K
   ========================================================================== */

import { PROFILE, LANG_COLORS, FLAGSHIPS, PACKAGES, REPOSITORIES, TIMELINE } from "./data.js";
import { I18N } from "./i18n.js";
import { wordifyArabic } from "./wordify.js";
import { createObservatory } from "./observatory.js";

const DOMAIN_ORDER = ["all", "ai", "systems", "mobile", "security", "libraries", "web"];
const COMPACT_LIMIT = 10;

const REEL_SCENES = [
  {
    id: "traceo",
    repo: "traceo",
    img: "assets/cinema-traceo.webp",
    url: "https://github.com/Abo5/traceo",
    code: "SCENE 01 / 04 · TRACEO (TADQEEQ)",
    ar: { title: "Traceo (TADQEEQ)", tab: "Traceo · ذكاء موثّق", sub: "بوابة التحقق BO-07", desc: "منصة ذكاء اصطناعي تحوّل وثائق المتطلبات إلى حزم اختبارات API قابلة للتدقيق بصفر معرّفات مختلقة ونشر معزول Airgapped." },
    en: { title: "Traceo (TADQEEQ)", tab: "Traceo · Grounded AI", sub: "BO-07 Grounding Gate", desc: "AI test design & traceability platform turning requirements into executable API test suites with zero fabricated identifiers." }
  },
  {
    id: "pi",
    repo: "raspberry-pi-monitor",
    img: "assets/cinema-pi.webp",
    url: "https://github.com/Abo5/raspberry-pi-monitor",
    code: "SCENE 02 / 04 · RASPBERRY PI RUST",
    ar: { title: "Raspberry Pi Monitor & Tool", tab: "Raspberry Pi · Rust", sub: "تحكّم مشفّر دون سحابة", desc: "خدمة خلفية بلغة Rust (axum/tokio) ووسيط Go عديم المعرفة وتطبيق iPhone للتحكم بسطح المكتب والطرفية بتشفير كامل." },
    en: { title: "Raspberry Pi Monitor & Tool", tab: "Raspberry Pi · Rust", sub: "Zero-Knowledge RDP", desc: "Rust daemon, zero-knowledge Go WebSocket relay, and Expo/Swift iPhone client for private encrypted telemetry and desktop control." }
  },
  {
    id: "anaa",
    repo: "Anaa-app",
    img: "assets/cinema-mobile.webp",
    url: "https://github.com/Abo5/Anaa-app",
    code: "SCENE 03 / 04 · ANAA MONOCHROME IOS",
    ar: { title: "آناء · Anaa", tab: "آناء · iOS أحادي", sub: "129 اختباراً · بلا إنترنت", desc: "تطبيق أذكار ومواقيت صلاة عربي أولاً لنظام iOS، يعمل دون اتصال بالكامل مع امتداد Swift WidgetKit وتدقيق WCAG." },
    en: { title: "Anaa · آناء", tab: "Anaa · Monochrome iOS", sub: "129 Tests · Offline", desc: "Arabic-first, strictly monochrome offline prayer and adhkar iOS companion with native Swift widgets and JS↔Swift contract tests." }
  },
  {
    id: "odysseus",
    repo: "odysseus-go",
    img: "assets/cinema-hero.webp",
    url: "https://github.com/Abo5/odysseus-go",
    code: "SCENE 04 / 04 · ODYSSEUS GO WORKSPACE",
    ar: { title: "Odysseus Go", tab: "Odysseus · Go 1.26", sub: "21 حزمة · MCP + Ollama", desc: "منصة وكيل ذكاء اصطناعي ومساحة عمل شخصية ذاتية الاستضافة بـ Go 1.26 وFiber v2 وOllama وChromaDB ومصادقة TOTP." },
    en: { title: "Odysseus Go", tab: "Odysseus · Go 1.26", sub: "21 Pkgs · MCP + Ollama", desc: "Self-hosted Go 1.26 autonomous AI workspace integrating Fiber v2, Ollama, ChromaDB vector memory, MCP, SQLite & TOTP 2FA." }
  }
];

const TRACEO_STEPS = {
  ingest: {
    ar: "1. استيعاب OpenAPI", en: "1. OpenAPI Ingest",
    lines: [
      { cls: "sim-accent", text: "$ traceo discover --spec openapi.yaml --har traffic.har" },
      { cls: "sim-dim", text: "[discovery] indexed 18 verified endpoints from OpenAPI 3.1" },
      { cls: "sim-ok", text: "  ✓ POST /v1/auth/token      (schema: AuthRequest → 200 JWT)" },
      { cls: "sim-ok", text: "  ✓ GET  /v1/orders/{id}     (params: id:uuid, auth: Bearer)" }
    ]
  },
  gate: {
    ar: "2. بوابة التحقق BO-07", en: "2. BO-07 Gate",
    lines: [
      { cls: "sim-accent", text: "[BO-07] verifying 2 LLM-proposed test cases against inventory..." },
      { cls: "sim-ok", text: "  ✓ PASS  TC-104  POST /v1/auth/token   → grounded in spec" },
      { cls: "sim-block", text: "  ✕ BLOCK TC-105  GET  /v1/users/ghost  → FABRICATED ENDPOINT" },
      { cls: "sim-dim", text: "[invariant] zero fabricated identifiers enforced before execution" }
    ]
  },
  matrix: {
    ar: "3. مصفوفة التتبع", en: "3. Traceability",
    lines: [
      { cls: "sim-accent", text: "$ traceo export --format audit-bundle --airgapped" },
      { cls: "sim-ok", text: "  REQ-AUTH-04  →  TC-104  →  HTTP 200 (42ms)  [SIGNED EVIDENCE]" },
      { cls: "sim-ok", text: "  REQ-ORD-11   →  TC-109  →  HTTP 403 (19ms)  [RBAC VERIFIED]" }
    ]
  }
};

const PI_MODES = {
  telemetry: {
    label: "telemetry",
    lines: [
      { cls: "sim-accent", text: "daemon: raspberry-pi-tool (Rust axum/tokio)" },
      { cls: "sim-ok", text: "  CPU: 11.4% (ARM64)   TEMP: 44.2°C   RAM: 14.2 MB" },
      { cls: "sim-dim", text: "  UPTIME: 29d 14h      NET: 1.8 Mbps E2E encrypted" }
    ]
  },
  relay: {
    label: "e2e relay",
    lines: [
      { cls: "sim-accent", text: "relay: Go gorilla/websocket (Zero-Knowledge Broker)" },
      { cls: "sim-ok", text: "  KEYS: local X25519 iPhone ↔ Pi (cloud holds zero keys)" },
      { cls: "sim-dim", text: "  LATENCY: 22ms RTT    ISOLATION: multi-tenant encrypted tunnel" }
    ]
  },
  systemd: {
    label: "systemd",
    lines: [
      { cls: "sim-accent", text: "$ ./install.sh && systemctl --user status raspberry-agent" },
      { cls: "sim-ok", text: "  ● raspberry-agent.service — active (auto-restart on boot)" },
      { cls: "sim-dim", text: "  Single pairing key provisioned; survives terminal disconnect" }
    ]
  },
  rdp: {
    label: "rdp stream",
    lines: [
      { cls: "sim-accent", text: "client: Expo SDK 57 + Swift Remote Desktop" },
      { cls: "sim-ok", text: "  STREAM: 60fps delta frames   INPUT: pointer + keyboard live" },
      { cls: "sim-dim", text: "  ALLOW-LISTED ACTIONS: reboot, service-restart, tail-logs" }
    ]
  }
};

const ODYSSEUS_MODULES = [
  { id: "fiber", pkg: "cmd/server", tag: "Fiber v2", ar: "خادم HTTP فائق السرعة بـ Go 1.26 وFiber v2 يدير التوجيه والملفات والواجهة المدمجة.", en: "High-throughput Go 1.26 Fiber v2 server handling routing, middleware, and embedded UI." },
  { id: "agent", pkg: "internal/agent", tag: "Autonomous", ar: "محرك الوكيل المستقل لتخطيط المهام وتنفيذ الأدوات المتسلسلة مع حفظ السياق.", en: "Autonomous agent loop planning multi-step tasks and orchestrating tool invocations." },
  { id: "mcp", pkg: "internal/mcp", tag: "Protocol", ar: "تكامل كامل مع Model Context Protocol (MCP) لربط مصادر وأدوات خارجية بمعيار موحد.", en: "Native Model Context Protocol (MCP) integration connecting standardized tools." },
  { id: "ollama", pkg: "internal/ollama", tag: "Local LLM", ar: "استدلال محلي عبر Ollama لتشغيل النماذج اللغوية بخصوصية كاملة دون إرسال البيانات.", en: "Direct local inference with Ollama for private self-hosted AI execution." },
  { id: "chroma", pkg: "internal/chroma", tag: "Vector DB", ar: "بحث دلالي متجهي عبر ChromaDB لاسترجاع المعرفة والذاكرة طويلة المدى.", en: "Semantic vector memory backed by ChromaDB for grounded long-term recall." },
  { id: "auth", pkg: "internal/totp", tag: "JWT + 2FA", ar: "مصادقة JWT v5 وتشفير x/crypto وتحقق ثنائي TOTP مدمج لحماية مساحة العمل.", en: "Hardened JWT v5 auth, x/crypto hashing, and built-in TOTP two-factor security." },
  { id: "db", pkg: "internal/db", tag: "Pure SQLite", ar: "قاعدة بيانات SQLite نقية بـ Go (modernc.org/sqlite) بدون اعتماد CGo.", en: "Zero-CGo pure-Go SQLite persistence for single-binary deployments." },
  { id: "workspace", pkg: "internal/scheduler", tag: "Mail·Tasks", ar: "التقويم والبريد والملاحظات والمهام والجدولة التلقائية في منصة واحدة.", en: "Unified calendar, email, notes, tasks, and background scheduler modules." }
];

const MOBRECON_OUTPUTS = {
  doctor: [
    { cls: "sim-accent", text: "$ go run . --doctor" },
    { cls: "sim-dim", text: "mobrecon (Go stdlib · 0 external dependencies)" },
    { cls: "sim-ok", text: "  [OK] apktool     [OK] jadx        [OK] adb" },
    { cls: "sim-ok", text: "  [OK] frida-ps    [OK] objection   [OK] go 1.26" }
  ],
  apk: [
    { cls: "sim-accent", text: "$ go run . target-app.apk --full" },
    { cls: "sim-ok", text: "  [axml]   decoded AndroidManifest.xml (3 exported activities)" },
    { cls: "sim-ok", text: "  [apis]   extracted 14 REST endpoints & 2 staging URLs" },
    { cls: "sim-dim", text: "  [frida]  SSL pinning hook attached cleanly on USB device" }
  ],
  ipa: [
    { cls: "sim-accent", text: "$ go run . target-ios.ipa" },
    { cls: "sim-ok", text: "  [ipa]    parsed Info.plist & App Group entitlements" },
    { cls: "sim-ok", text: "  [checks] ATS exceptions & URL schemes audited → report.md" }
  ]
};

const state = {
  lang: "ar",
  theme: "dark",
  reelIdx: 0,
  bench: "traceo",
  traceoStep: "gate",
  piMode: "telemetry",
  odysseusMod: "agent",
  anaaTab: "dhikr",
  tasbeehCount: 11,
  labTab: "wordify",
  mobreconCmd: "doctor",
  domain: "all",
  languageFilter: "all",
  sort: "newest",
  query: "",
  showAllRepos: false,
  repos: REPOSITORIES.map((r) => ({ ...r })),
  syncState: "idle",
  activeRepoName: null,
  lastFocusedEl: null,
  contactSubmitted: false
};

let observatory = null;

const ICONS = {
  arrowEnd: `<svg class="btn__icon icon-directional" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5"/></svg>`,
  external: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.5 4.5h4v4M15.5 4.5l-6.5 6.5M14.5 11.5v3a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3"/></svg>`,
  copy: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="2"/><path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7"/></svg>`,
  sun: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="3.5"/><path d="M10 2.2v1.6M10 16.2v1.6M3.8 10H2.2M17.8 10h-1.6M4.9 4.9 6 6M14 14l1.1 1.1M15.1 4.9 14 6M6 14l-1.1 1.1"/></svg>`,
  moon: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 12.2A6.8 6.8 0 0 1 7.8 3.5a6.8 6.8 0 1 0 8.7 8.7Z"/></svg>`
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const t = () => I18N[state.lang];

function escapeHtml(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
}

async function copyText(text, msg) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
    else {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select(); document.execCommand("copy"); document.body.removeChild(ta);
    }
    showToast(msg || t().toasts.copied);
  } catch { showToast(text); }
}

function renderSimLines(lines) {
  return lines.map((l) => `<div class="${l.cls}">${escapeHtml(l.text)}</div>`).join("");
}

/* ---- Theme & Language ---- */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  try { localStorage.setItem("abo5_theme", theme); } catch {}
  const btn = $("#theme-toggle");
  if (btn) {
    const isDark = theme === "dark";
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", isDark ? t().themeToLight : t().themeToDark);
  }
  observatory?.update();
}

function syncV4Copy() {
  const isAr = state.lang === "ar";
  const set = (id, ar, en) => { const el = $(`#${id}`); if (el) el.textContent = isAr ? ar : en; };
  const handleEl = $("#brand-handle-el");
  if (handleEl) handleEl.innerHTML = isAr ? `<span class="ltr-inline">@Abo5</span> · الرياض` : `@Abo5 · Riyadh, SA`;
  set("nav-studio-link", "المختبر الحي", "Live Studio");
  set("mob-studio-link", "المختبر الحي", "Live Studio");
  set("foot-studio-link", "المختبر", "Studio");
  set("cmd-trigger-label", "بحث سريع", "Quick Search");
  set("v4-kicker", "عبدالله صالح · الرياض — متاح للمشاريع والاستشارات", "Abdullah Saleh · Riyadh — Available for engineering roles");
  set("v4-h1-bold", "هندسة برمجية", "Software systems");
  set("v4-h1-light", "بدقة المعمار.", "built to endure.");
  set("v4-subline", "أبني أنظمة Rust وGo عالية الاعتمادية، منصات ذكاء اصطناعي قابلة للتدقيق، تطبيقات iOS عربية، ومكتبات مفتوحة المصدر.", "Engineering Rust & Go systems, deterministically grounded AI platforms, offline-first Arabic iOS apps, and published open-source packages.");
  set("v4-scroll-cue", "اسحب للاستكشاف", "Scroll to explore");
  set("m-stat-1", "مستودعاً على GitHub (55 عاماً مفتوح المصدر)", "GitHub repositories (55 public open-source)");
  set("m-stat-2", "لغات إنتاجية: Go · Rust · TypeScript · Ruby · Python · Swift", "Production languages: Go · Rust · TypeScript · Ruby · Python · Swift");
  set("m-stat-3", "مكتبات وحزم منشورة لمجتمعي Go وRubyGems", "Published packages across Go & RubyGems");
  set("reel-eyebrow", "01 / العرض السينمائي للأعمال", "01 / DIRECTOR'S CUT SHOWREEL");
  set("reel-heading", "الأعمال المحورية في أربعة مشاهد", "Four flagship systems in widescreen");
  set("reel-lead", "تنقّل بين أبرز الأنظمة التي هندستها من الصفر، أو افتح التفاصيل المعمارية الكاملة لأي مشهد بنقرة واحدة.", "Step through four end-to-end engineering productions, or open the full technical breakdown for any scene.");
  set("studio-eyebrow", "02 / المختبر الهندسي الحي", "02 / LIVE ENGINEERING STUDIO");
  set("studio-heading", "جرّب الأنظمة بنفسك قبل قراءة الشيفرة", "Interact with real systems before reading a line of code");
  set("studio-lead", "بوابة التحقق الحتمي، خدمة Rust لـ Raspberry Pi، خريطة وحدات Odysseus Go، تطبيق آناء بحلقة تسبيح حية، وتفقيط الأرقام العربية.", "Test Traceo's BO-07 grounding gate, Raspberry Pi Rust daemon telemetry, Odysseus Go packages, playable Anaa iOS, and live Arabic Tafqeet.");
  set("anaa-sub", "تطبيق iOS أحادي اللون بلا إنترنت", "Strictly monochrome offline iOS companion");
  set("anaa-t-dhikr", "الأذكار", "Dhikr");
  set("anaa-t-prayer", "المواقيت", "Prayer");
  set("anaa-t-widget", "الويدجت", "Widget");
  set("pkgs-title", "حزم ومكتبات منشورة على Go وRubyGems", "Published Go & RubyGems Packages");
  set("obs-eyebrow", "03 / مرصد المنظومة الهندسية", "03 / ENGINEERING OBSERVATORY");
  set("obs-heading", "47 مستودعاً في خريطة مدارية حيّة", "47 public repositories mapped in live orbit");
  set("obs-lead", "مرّر المؤشر فوق أي نقطة في المدار لاستكشاف المستودع، أو انقر عليها لفتح تفاصيله مباشرة — ويتزامن المرصد لحظياً مع الفهرس أدناه.", "Hover any orbital point to inspect a repository or click to open its full sheet—synced live with the domain filters below.");
  set("about-eyebrow", "04 / المسار الهندسي", "04 / VERIFIED TRAJECTORY");
  set("close-eyebrow", "05 / التواصل والعمل المشترك", "05 / COLLABORATE");
  set("contact-heading", "لنصنع نظاماً يُذكر.", "Let's build something enduring.");
  set("toggle-brief-label", "أرسل ملخص مشروعك", "Send a Project Brief");
  const cmdInput = $("#cmd-input");
  if (cmdInput) cmdInput.placeholder = isAr ? "ابحث عن مشروع أو إجراء (مثال: traceo، rust، ثيم)..." : "Jump to a repo or action (e.g. traceo, rust, theme)...";
}

function applyLanguage(lang, announce = false) {
  state.lang = lang === "en" ? "en" : "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  try { localStorage.setItem("abo5_lang", state.lang); } catch {}

  const dict = t();
  document.title = dict.pageTitle;
  $('meta[name="description"]')?.setAttribute("content", dict.pageDesc);
  $$(".lang-switch__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  applyTheme(state.theme);

  $$("[data-i18n]").forEach((el) => {
    let val = dict;
    for (const k of el.dataset.i18n.split(".")) val = val?.[k];
    if (typeof val === "string") el.textContent = val;
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    let val = dict;
    for (const k of el.dataset.i18nPlaceholder.split(".")) val = val?.[k];
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });
  $$("[data-i18n-aria]").forEach((el) => {
    let val = dict;
    for (const k of el.dataset.i18nAria.split(".")) val = val?.[k];
    if (typeof val === "string") el.setAttribute("aria-label", val);
  });

  syncV4Copy();
  renderReelChapters();
  updateReelScene(state.reelIdx, false);
  renderBench();
  renderAnaaScreen();
  renderPackages();
  renderMobreconOut();
  renderArchiveTabs();
  renderLanguageFilterOptions();
  renderArchiveList();
  renderTimeline();
  updateWordifyPreview();
  updateObservatoryReadout(state.repos.find((r) => r.name === "traceo") || state.repos[0]);

  if (state.activeRepoName) renderDrawerContent(state.activeRepoName);
  if (announce) showToast(dict.toasts.langSwitched);
}

/* ---- 02. 21:9 Director's Cut Showreel ---- */
function renderReelChapters() {
  const wrap = $("#reel-chapters");
  if (!wrap) return;
  wrap.innerHTML = REEL_SCENES.map((sc, i) => {
    const c = sc[state.lang];
    return `
      <button type="button" class="reel-tab" data-reel-idx="${i}" aria-pressed="${state.reelIdx === i}">
        <span class="reel-tab__track"><span class="reel-tab__fill"></span></span>
        <span class="reel-tab__title">${escapeHtml(c.tab)}</span>
        <span class="reel-tab__sub">${escapeHtml(c.sub)}</span>
      </button>
    `;
  }).join("");
}

function updateReelScene(idx, animate = true) {
  state.reelIdx = (idx + REEL_SCENES.length) % REEL_SCENES.length;
  const sc = REEL_SCENES[state.reelIdx];
  const copy = sc[state.lang];
  const img = $("#reel-img");
  if (img && img.getAttribute("src") !== sc.img) {
    if (animate) img.classList.add("is-fading");
    img.src = sc.img;
    img.alt = copy.title;
    setTimeout(() => img.classList.remove("is-fading"), 240);
  }
  $("#reel-timecode").textContent = sc.code;
  $("#reel-title").textContent = copy.title;
  $("#reel-desc").textContent = copy.desc;
  $("#reel-inspect-btn").dataset.inspectRepo = sc.repo;
  $("#reel-gh-link").href = sc.url;
  $$(".reel-tab").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.reelIdx) === state.reelIdx)));
}

/* ---- 03. Unified Interactive Systems Bench ---- */
function renderBench() {
  const stage = $("#bench-stage");
  const tagsEl = $("#bench-tags");
  const inspectBtn = $("#bench-inspect-btn");
  if (!stage) return;
  const isAr = state.lang === "ar";
  $$(".bench-tab").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.bench === state.bench)));

  if (state.bench === "traceo") {
    inspectBtn.dataset.inspectRepo = "traceo";
    stage.innerHTML = `
      <p style="font-size:0.9rem;margin-bottom:14px">${isAr ? "اضغط على المراحل لرؤية كيف تلتقط بوابة BO-07 الحتمية نقطة نهاية مختلقة قبل التنفيذ:" : "Step through Traceo's pipeline to watch the BO-07 grounding gate catch a fabricated endpoint before execution:"}</p>
      <div class="sim-subtabs" style="margin-bottom:12px">
        ${Object.entries(TRACEO_STEPS).map(([k, s]) => `<button type="button" class="sim-tab" data-traceo-step="${k}" aria-pressed="${state.traceoStep === k}">${escapeHtml(s[state.lang])}</button>`).join("")}
      </div>
      <div class="sim-output" id="traceo-sim-out" tabindex="0" role="region" aria-label="Traceo BO-07 output">${renderSimLines(TRACEO_STEPS[state.traceoStep].lines)}</div>
    `;
    tagsEl.innerHTML = ["Next.js", "FastAPI", "Python", "Go", "BO-07 Grounding", "Airgapped Docker"].map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
  } else if (state.bench === "pi") {
    inspectBtn.dataset.inspectRepo = "raspberry-pi-monitor";
    stage.innerHTML = `
      <p style="font-size:0.9rem;margin-bottom:14px">${isAr ? "استعرض مخرجات خدمة Rust الخلفية ووسيط Go المشفّر طرف-إلى-طرف دون حساب سحابي:" : "Inspect live readouts across the Rust axum daemon, Go zero-knowledge relay, and iOS RDP stream:"}</p>
      <div class="sim-subtabs" style="margin-bottom:12px">
        ${Object.entries(PI_MODES).map(([k, m]) => `<button type="button" class="sim-tab ltr-inline" data-pi-mode="${k}" aria-pressed="${state.piMode === k}">${escapeHtml(m.label)}</button>`).join("")}
      </div>
      <div class="sim-output" id="pi-sim-out" tabindex="0" role="region" aria-label="Raspberry Pi telemetry">${renderSimLines(PI_MODES[state.piMode].lines)}</div>
    `;
    tagsEl.innerHTML = ["Rust (axum/tokio)", "Go WebSocket", "X25519 E2E", "Expo SDK 57", "Swift"].map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
  } else {
    inspectBtn.dataset.inspectRepo = "odysseus-go";
    const active = ODYSSEUS_MODULES.find((m) => m.id === state.odysseusMod) || ODYSSEUS_MODULES[0];
    stage.innerHTML = `
      <div class="module-grid" style="margin-bottom:12px">
        ${ODYSSEUS_MODULES.map((m) => `<button type="button" class="mod-pill" data-odysseus-mod="${m.id}" aria-pressed="${state.odysseusMod === m.id}"><span class="mod-pill__pkg ltr-inline">${m.tag}</span><span class="mod-pill__tag mono ltr-inline">${m.pkg}</span></button>`).join("")}
      </div>
      <div class="sim-output" id="odysseus-mod-detail" tabindex="0" role="region" aria-label="Odysseus module detail" style="direction:${isAr ? "rtl" : "ltr"};text-align:start;font-family:var(--font-sans)">
        <div class="mono ltr-inline" style="font-size:0.78rem;color:var(--brand-primary);margin-bottom:4px">${escapeHtml(active.pkg)} · ${escapeHtml(active.tag)}</div>
        <div style="color:var(--text-secondary);font-size:0.88rem">${escapeHtml(active[state.lang])}</div>
      </div>
    `;
    tagsEl.innerHTML = ["Go 1.26", "Fiber v2", "Ollama", "ChromaDB", "MCP", "Pure SQLite", "TOTP 2FA"].map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
  }
}

/* ---- Playable Monochrome Anaa iPhone with Animated SVG Ring ---- */
function renderAnaaScreen() {
  const screen = $("#anaa-screen");
  if (!screen) return;
  const isAr = state.lang === "ar";
  $$("[data-anaa-tab]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.anaaTab === state.anaaTab)));

  if (state.anaaTab === "prayer") {
    screen.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:0.74rem;color:#9ea4b2">
        <span>${isAr ? "الرياض" : "Riyadh"}</span>
        <span class="mono ltr-inline">OFFLINE</span>
      </div>
      <div>
        <div style="font-size:1.3rem;font-weight:700;color:#f6f4ef">${isAr ? "المغرب" : "Maghrib"}</div>
        <div class="mono" style="font-size:2.2rem;font-weight:600;color:#f6f4ef;line-height:1.1">05:14</div>
        <div style="font-size:0.75rem;color:#9ea4b2;margin-top:6px">${isAr ? "العشاء 06:44 · الفجر 05:18" : "Isha 06:44 · Fajr 05:18"}</div>
      </div>
      <div style="font-size:0.78rem;color:#a8aeb9;border-top:1px solid #222630;padding-top:10px">«آناءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ»</div>
    `;
    return;
  }

  if (state.anaaTab === "widget") {
    screen.innerHTML = `
      <div class="mono ltr-inline" style="font-size:0.72rem;color:#e28c5a">AnaaWidgets · SwiftKit</div>
      <div style="padding:14px;border-radius:16px;background:#12141a;border:1px solid #232732;display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#f6f4ef"><span>${isAr ? "الاختبارات الآلية" : "Test Suite"}</span><span class="mono" style="color:#4cc38a">129/129</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#f6f4ef"><span>JS ↔ Swift Contract</span><span class="mono" style="color:#4cc38a">PASS</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#f6f4ef"><span>WCAG &amp; Arabic Gate</span><span class="mono" style="color:#4cc38a">PASS</span></div>
      </div>
      <div style="font-size:0.74rem;color:#9ea4b2">${isAr ? "لقطات App Group مشتركة بلا اتصال شبكي" : "Shared App Group snapshots · Zero network"}</div>
    `;
    return;
  }

  const phrase = state.tasbeehCount < 33 ? "سبحان الله" : state.tasbeehCount < 66 ? "الحمد لله" : "الله أكبر";
  const step = (state.tasbeehCount % 33) || (state.tasbeehCount > 0 ? 33 : 0);
  const circumference = 2 * Math.PI * 62;
  const offset = circumference * (1 - step / 33);

  screen.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.74rem;color:#9ea4b2">
      <span>${isAr ? "الذِكر التفاعلي" : "Interactive Dhikr"}</span>
      <button type="button" id="tasbeeh-reset" style="font-size:0.74rem;color:#e28c5a;font-weight:600">${isAr ? "تصفير" : "Reset"}</button>
    </div>
    <div style="text-align:center">
      <div style="font-size:1.1rem;font-weight:700;color:#f6f4ef;margin-bottom:10px">${phrase}</div>
      <div class="tasbeeh-wrap">
        <svg class="tasbeeh-svg" viewBox="0 0 136 136" aria-hidden="true">
          <circle class="tasbeeh-ring-bg" cx="68" cy="68" r="62"></circle>
          <circle class="tasbeeh-ring-fg" cx="68" cy="68" r="62" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <button type="button" class="tasbeeh-btn" id="tasbeeh-tap">
          <span class="sr-only">${isAr ? "زيادة عداد الذكر " : "Increment dhikr "}</span>
          <span class="tasbeeh-num">${step}</span>
          <span class="mono ltr-inline" style="font-size:0.7rem;color:#9ea4b2">/ 33</span>
        </button>
      </div>
    </div>
    <div style="text-align:center;font-size:0.72rem;color:#9ea4b2">${isAr ? "انقر للتسبيح — حلقة تقدم حية من تطبيق آناء" : "Tap ring to count — live Anaa specimen"}</div>
  `;
}

/* ---- Wordify, Mobrecon & Packages ---- */
function renderMobreconOut() {
  const el = $("#mobrecon-out");
  if (el) el.innerHTML = renderSimLines(MOBRECON_OUTPUTS[state.mobreconCmd]);
  const desc = $("#mobrecon-desc");
  if (desc) {
    desc.textContent =
      state.lang === "ar"
        ? "أداة تحليل أمني لتطبيقات APK/IPA بلغة Go الصافية (صفر اعتماديات خارجية) مع أتمتة Frida."
        : "Zero-dependency pure-Go mobile security toolkit parsing APK/IPA/AXML with Frida automation.";
  }
}

function renderPackages() {
  const list = $("#pkg-ledger");
  if (!list) return;
  const dict = t();
  list.innerHTML = PACKAGES.map((pkg) => {
    const color = LANG_COLORS[pkg.lang] || "#828897";
    return `
      <article class="pkg-item">
        <div>
          <div style="display:flex;align-items:center;gap:8px">
            <a class="mono ltr-inline" style="font-weight:600;color:var(--text-primary)" href="${escapeHtml(pkg.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pkg.name)}</a>
            <span class="meta-tag ltr-inline"><span class="lang-dot" style="background-color:${color}"></span>${escapeHtml(pkg.lang)}</span>
          </div>
          <p style="font-size:0.84rem;margin-top:3px">${escapeHtml(pkg[state.lang])}</p>
        </div>
        <div class="pkg-install">
          <code tabindex="0" title="${escapeHtml(pkg.install)}">${escapeHtml(pkg.install)}</code>
          <button type="button" class="btn btn--sm btn--ghost" data-copy="${escapeHtml(pkg.install)}" aria-label="${escapeHtml(dict.oss.copyCmd)}: ${escapeHtml(pkg.install)}">${ICONS.copy}</button>
        </div>
      </article>
    `;
  }).join("");
}

function updateWordifyPreview() {
  const input = $("#wordify-input");
  const select = $("#wordify-currency");
  const output = $("#wordify-result");
  const errEl = $("#wordify-error");
  const copyBtn = $("#wordify-copy");
  if (!input || !select || !output || !errEl) return;

  const res = wordifyArabic(input.value, select.value);
  if (res.ok) {
    output.textContent = res.text;
    errEl.textContent = "";
    errEl.classList.remove("is-visible");
    input.removeAttribute("aria-invalid");
    if (copyBtn) { copyBtn.disabled = false; copyBtn.dataset.copyValue = res.text; }
  } else {
    output.textContent = "—";
    errEl.textContent = t().oss[res.errorKey];
    errEl.classList.add("is-visible");
    input.setAttribute("aria-invalid", "true");
    if (copyBtn) { copyBtn.disabled = true; copyBtn.dataset.copyValue = ""; }
  }
}

/* ---- 04. Observatory + Hairline Repository Archive ---- */
function updateObservatoryReadout(repo) {
  if (!repo) return;
  const n = $("#obs-repo-name");
  const d = $("#obs-repo-desc");
  const b = $("#obs-open-btn");
  if (n) n.textContent = `${repo.name} · ${repo.lang} · ${repo.pushedAt.slice(0, 7)}`;
  if (d) d.textContent = repo[state.lang] || repo.en;
  if (b) b.dataset.inspectRepo = repo.name;
}

function getFilteredRepos() {
  const q = state.query.trim().toLowerCase();
  const filtered = state.repos.filter((repo) => {
    if (state.domain !== "all" && repo.domain !== state.domain) return false;
    if (state.languageFilter !== "all" && repo.lang !== state.languageFilter) return false;
    if (!q) return true;
    return [repo.name, repo.lang, ...(repo.langs || []), repo.ar, repo.en, repo.domain].join(" ").toLowerCase().includes(q);
  });
  filtered.sort((a, b) => {
    if (state.sort === "stars") return (b.stars - a.stars) || b.pushedAt.localeCompare(a.pushedAt);
    if (state.sort === "name") return a.name.localeCompare(b.name);
    return b.pushedAt.localeCompare(a.pushedAt);
  });
  return filtered;
}

function renderArchiveTabs() {
  const tablist = $("#archive-tabs");
  if (!tablist) return;
  const dict = t();
  const counts = {};
  for (const dom of DOMAIN_ORDER) counts[dom] = dom === "all" ? state.repos.length : state.repos.filter((r) => r.domain === dom).length;
  tablist.innerHTML = DOMAIN_ORDER.map((dom) => {
    const sel = state.domain === dom;
    return `<button type="button" role="tab" class="filter-tab" id="tab-${dom}" data-domain="${dom}" aria-selected="${sel}" tabindex="${sel ? "0" : "-1"}"><span>${escapeHtml(dict.archive.tabs[dom])}</span><span class="filter-tab__count num-tabular">${counts[dom]}</span></button>`;
  }).join("");
  const tag = $("#obs-active-tag");
  if (tag) tag.textContent = `${dict.archive.tabs[state.domain]} (${counts[state.domain]})`;
  observatory?.update();
}

function renderLanguageFilterOptions() {
  const select = $("#archive-lang");
  if (!select) return;
  const unique = Array.from(new Set(state.repos.map((r) => r.lang).filter(Boolean))).sort();
  select.innerHTML = `<option value="all">${escapeHtml(t().archive.langAll)}</option>` + unique.map((l) => `<option value="${escapeHtml(l)}" ${l === state.languageFilter ? "selected" : ""}>${escapeHtml(l)}</option>`).join("");
}

function renderArchiveList() {
  const list = $("#repo-ledger");
  const statusEl = $("#archive-count");
  const toggleBtn = $("#archive-toggle-all");
  const alertSlot = $("#archive-sync-alert");
  if (!list || !statusEl) return;
  const dict = t();

  if (alertSlot) {
    alertSlot.innerHTML = state.syncState === "error"
      ? `<div class="alert-banner alert-banner--error" role="alert"><div style="flex:1">${escapeHtml(dict.archive.syncError)}</div><button type="button" class="btn btn--sm btn--secondary" id="retry-sync-btn">${escapeHtml(dict.archive.retryBtn)}</button></div>`
      : "";
  }
  if (state.syncState === "loading") {
    list.innerHTML = Array.from({ length: 6 }).map(() => `<div class="repo-row" aria-hidden="true"><div class="skeleton" style="height:18px;width:60%"></div><div class="skeleton" style="height:18px;width:90%"></div></div>`).join("");
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  const filtered = getFilteredRepos();
  const visible = state.showAllRepos ? filtered : filtered.slice(0, COMPACT_LIMIT);
  statusEl.textContent = `${dict.archive.showing} ${visible.length} ${dict.archive.of} ${filtered.length} ${dict.archive.reposUnit}`;

  if (filtered.length === 0) {
    list.innerHTML = `<div class="state-panel" role="status"><h3>${escapeHtml(dict.archive.emptyTitle)}</h3><p style="font-size:var(--text-body-sm)">${escapeHtml(dict.archive.emptyDesc)}</p><button type="button" class="btn btn--secondary" id="reset-archive-btn">${escapeHtml(dict.archive.resetFilters)}</button></div>`;
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  list.innerHTML = visible.map((repo) => {
    const color = LANG_COLORS[repo.lang] || "#828897";
    const domLbl = dict.archive.tabs[repo.domain] || repo.domain;
    return `
      <div class="repo-row" role="button" tabindex="0" data-inspect-repo="${escapeHtml(repo.name)}">
        <span class="repo-row__year num-tabular">${escapeHtml(repo.pushedAt.slice(0, 7))}</span>
        <div><span class="repo-row__name ltr-inline">${escapeHtml(repo.name)}</span><span class="repo-row__cat">${escapeHtml(domLbl)}${repo.stars > 0 ? ` · ★ ${repo.stars}` : ""}</span></div>
        <p class="repo-row__summary">${escapeHtml(repo[state.lang] || repo.en)}</p>
        <span class="repo-row__lang ltr-inline"><span class="lang-dot" style="background-color:${color}"></span><span>${escapeHtml(repo.lang)}</span></span>
        <span class="repo-row__action"><span>${escapeHtml(dict.archive.detailsAction)}</span>${ICONS.arrowEnd}</span>
      </div>
    `;
  }).join("");

  if (toggleBtn) {
    if (filtered.length > COMPACT_LIMIT) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = state.showAllRepos ? dict.archive.showLess : `${dict.archive.showMore} (${filtered.length})`;
    } else toggleBtn.hidden = true;
  }
}

async function syncLiveGithub() {
  const btn = $("#archive-sync-btn");
  if (state.syncState === "loading") return;
  state.syncState = "loading";
  if (btn) { btn.disabled = true; btn.classList.add("is-loading"); }
  renderArchiveList();
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 7000);
    const resp = await fetch(`https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=updated`, { headers: { Accept: "application/vnd.github+json" }, signal: ctrl.signal });
    clearTimeout(timer);
    if (!resp.ok) throw new Error("HTTP");
    const live = await resp.json();
    const map = new Map(live.map((r) => [r.name.toLowerCase(), r]));
    state.repos = state.repos.map((r) => {
      const m = map.get(r.name.toLowerCase());
      return m ? { ...r, stars: m.stargazers_count ?? r.stars, pushedAt: m.pushed_at ? m.pushed_at.slice(0, 10) : r.pushedAt } : r;
    });
    state.syncState = "success";
    showToast(t().toasts.syncSuccess);
  } catch { state.syncState = "error"; }
  finally {
    if (btn) { btn.disabled = false; btn.classList.remove("is-loading"); }
    renderArchiveList();
  }
}

function renderTimeline() {
  const el = $("#timeline");
  if (!el) return;
  el.innerHTML = TIMELINE.map((item) => `
    <article class="timeline-node">
      <span class="mono num-tabular" style="font-size:0.78rem;color:var(--brand-primary);font-weight:600">${escapeHtml(item.period)}</span>
      <h3 style="font-size:1.05rem">${escapeHtml(item[state.lang].title)}</h3>
      <p style="font-size:var(--text-body-sm)">${escapeHtml(item[state.lang].desc)}</p>
    </article>
  `).join("");
}

/* ---- Drawers & Command Palette ---- */
function trapFocus(container, e) {
  if (e.key !== "Tab") return;
  const list = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container);
  if (!list.length) return;
  if (e.shiftKey && document.activeElement === list[0]) { e.preventDefault(); list[list.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === list[list.length - 1]) { e.preventDefault(); list[0].focus(); }
}

function renderDrawerContent(repoName) {
  const repo = state.repos.find((r) => r.name === repoName);
  const flagship = FLAGSHIPS.find((f) => f.repo === repoName);
  if (!repo && !flagship) return;
  const dict = t();
  const isAr = state.lang === "ar";
  const displayName = flagship ? flagship.name : repo.name;
  const url = flagship ? flagship.url : repo.url;
  const domKey = repo ? repo.domain : flagship.domain;
  const domLbl = dict.archive.tabs[domKey] || domKey;
  const overview = flagship ? flagship[state.lang].tagline : repo[state.lang];
  const highlights = flagship ? flagship[state.lang].highlights : isAr ? repo.highlightsAr : repo.highlightsEn;
  const langs = repo ? repo.langs : flagship.stack;
  const primaryLang = repo ? repo.lang : flagship.stack[0];
  const updated = repo ? repo.pushedAt : flagship.year;
  const stars = repo ? repo.stars : 0;
  const cloneCmd = `git clone ${url}.git`;

  $("#drawer-title").textContent = displayName;
  $("#drawer-subtitle").textContent = `${domLbl} · github.com/Abo5/${repo ? repo.name : flagship.repo}`;
  $("#drawer-github-link").href = url;
  $("#drawer-github-link").innerHTML = `<span>${escapeHtml(dict.drawer.openGithub)}</span> ${ICONS.external}`;
  $("#drawer-body").innerHTML = `
    <div><div class="drawer-section-title">${escapeHtml(dict.drawer.overview)}</div><p style="line-height:1.8">${escapeHtml(overview)}</p></div>
    <div class="drawer-kv-grid">
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.language)}</div><div class="drawer-kv__v ltr-inline">${escapeHtml(primaryLang)}</div></div>
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.updated)}</div><div class="drawer-kv__v num-tabular">${escapeHtml(updated)}</div></div>
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.domain)}</div><div class="drawer-kv__v">${escapeHtml(domLbl)}</div></div>
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.stars)}</div><div class="drawer-kv__v num-tabular">★ ${stars}</div></div>
    </div>
    ${highlights?.length ? `<div><div class="drawer-section-title">${escapeHtml(dict.drawer.highlights)}</div><ul class="drawer-bullets">${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul></div>` : ""}
    <div><div class="drawer-section-title">${escapeHtml(dict.drawer.architecture)}</div><div style="display:flex;flex-wrap:wrap;gap:6px">${langs.map((l) => `<span class="meta-tag ltr-inline">${escapeHtml(l)}</span>`).join("")}</div></div>
    <div><div class="drawer-section-title">${escapeHtml(dict.drawer.cloneLabel)}</div><div class="clone-box"><code tabindex="0">${escapeHtml(cloneCmd)}</code><button type="button" class="btn btn--sm btn--secondary" data-copy="${escapeHtml(cloneCmd)}">${ICONS.copy}<span>${escapeHtml(dict.drawer.copyClone)}</span></button></div></div>
  `;
}

function openDrawer(repoName, triggerEl) {
  state.activeRepoName = repoName;
  state.lastFocusedEl = triggerEl || document.activeElement;
  renderDrawerContent(repoName);
  $("#detail-drawer").classList.add("is-open");
  $("#detail-drawer").setAttribute("aria-hidden", "false");
  $("#drawer-backdrop").classList.add("is-open");
  document.body.classList.add("is-locked");
  $("#drawer-close")?.focus();
}

function closeDrawer() {
  const drawer = $("#detail-drawer");
  if (!drawer?.classList.contains("is-open")) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  $("#drawer-backdrop").classList.remove("is-open");
  document.body.classList.remove("is-locked");
  state.activeRepoName = null;
  state.lastFocusedEl?.focus?.();
}

function openMobileMenu(triggerEl) {
  state.lastFocusedEl = triggerEl || document.activeElement;
  $("#mobile-nav-drawer").classList.add("is-open");
  $("#mobile-nav-drawer").setAttribute("aria-hidden", "false");
  $("#mobile-nav-backdrop").classList.add("is-open");
  document.body.classList.add("is-locked");
  $("#mobile-menu-open")?.setAttribute("aria-expanded", "true");
  $("#mobile-menu-close")?.focus();
}

function closeMobileMenu(restore = true) {
  const d = $("#mobile-nav-drawer");
  if (!d?.classList.contains("is-open")) return;
  d.classList.remove("is-open");
  d.setAttribute("aria-hidden", "true");
  $("#mobile-nav-backdrop").classList.remove("is-open");
  document.body.classList.remove("is-locked");
  $("#mobile-menu-open")?.setAttribute("aria-expanded", "false");
  if (restore) state.lastFocusedEl?.focus?.();
}

function renderCommandItems(query = "") {
  const list = $("#cmd-list");
  if (!list) return;
  const isAr = state.lang === "ar";
  const q = query.trim().toLowerCase();
  const actions = [
    { type: "action", id: "toggle-theme", title: isAr ? "تبديل الوضع الداكن / الفاتح" : "Toggle Dark / Light Theme", meta: "Theme" },
    { type: "action", id: "toggle-lang", title: isAr ? "التبديل إلى الإنجليزية (EN)" : "Switch to Arabic (AR)", meta: "Language" },
    { type: "action", id: "copy-email", title: isAr ? "نسخ البريد الإلكتروني المباشر" : "Copy Direct Email", meta: PROFILE.email },
    { type: "nav", href: "#observatory", title: isAr ? "الانتقال إلى مرصد المستودعات الحي" : "Jump to Live Observatory", meta: "#observatory" }
  ];
  const repos = state.repos.map((r) => ({ type: "repo", repo: r.name, title: r.name, meta: `${r.lang} · ${r.pushedAt.slice(0, 7)}`, s: `${r.name} ${r.lang} ${r.ar} ${r.en}`.toLowerCase() }));
  const matches = [...actions.filter((a) => !q || `${a.title} ${a.meta}`.toLowerCase().includes(q)), ...repos.filter((r) => !q || r.s.includes(q)).slice(0, q ? 12 : 6)];
  list.innerHTML = matches.length
    ? matches.map((m) =>
        m.type === "repo"
          ? `<button type="button" class="cmd-item" data-cmd-repo="${escapeHtml(m.repo)}"><span class="mono ltr-inline" style="font-weight:600">${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`
          : m.type === "nav"
            ? `<button type="button" class="cmd-item" data-cmd-nav="${escapeHtml(m.href)}"><span>${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`
            : `<button type="button" class="cmd-item" data-cmd-action="${escapeHtml(m.id)}"><span>${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`
      ).join("")
    : `<div style="padding:20px;text-align:center;color:var(--text-muted)">${isAr ? "لا توجد نتائج" : "No matches"}</div>`;
}

function openCmdPalette(triggerEl) {
  state.lastFocusedEl = triggerEl || document.activeElement;
  $("#cmd-modal").classList.add("is-open");
  $("#cmd-modal").setAttribute("aria-hidden", "false");
  $("#cmd-backdrop").classList.add("is-open");
  document.body.classList.add("is-locked");
  $("#cmd-input").value = "";
  renderCommandItems("");
  $("#cmd-input").focus();
}

function closeCmdPalette(restore = true) {
  const m = $("#cmd-modal");
  if (!m?.classList.contains("is-open")) return;
  m.classList.remove("is-open");
  m.setAttribute("aria-hidden", "true");
  $("#cmd-backdrop").classList.remove("is-open");
  document.body.classList.remove("is-locked");
  if (restore) state.lastFocusedEl?.focus?.();
}

/* ---- Contact Form ---- */
function buildBriefText() {
  const name = $("#contact-name").value.trim();
  const email = $("#contact-email").value.trim();
  const typeText = $("#contact-type").options[$("#contact-type").selectedIndex]?.textContent || "";
  const msg = $("#contact-message").value.trim();
  return state.lang === "ar"
    ? `مرحباً عبدالله،\n\nالاسم: ${name}\nالبريد الإلكتروني: ${email}\nنوع التعاون: ${typeText}\n\nتفاصيل المشروع:\n${msg}`
    : `Hello Abdullah,\n\nName: ${name}\nEmail: ${email}\nEngagement Type: ${typeText}\n\nProject Details:\n${msg}`;
}

function validateContactField(id) {
  const dict = t().contact;
  const el = $(`#${id}`);
  const err = $(`#${id}-error`);
  if (!el || !err) return true;
  const val = el.value.trim();
  let msg = "";
  if (id === "contact-name" && val.length < 2) msg = dict.errName;
  else if (id === "contact-email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) msg = dict.errEmail;
  else if (id === "contact-message" && val.length < 15) msg = dict.errMsg;
  if (msg) { el.setAttribute("aria-invalid", "true"); err.textContent = msg; err.classList.add("is-visible"); return false; }
  el.removeAttribute("aria-invalid"); err.textContent = ""; err.classList.remove("is-visible"); return true;
}

function initContactForm() {
  const form = $("#brief-drawer-box");
  const toggleBtn = $("#toggle-brief-btn");
  if (toggleBtn && form) {
    toggleBtn.addEventListener("click", () => {
      const open = form.hidden;
      form.hidden = !open;
      toggleBtn.setAttribute("aria-expanded", String(open));
      if (open) $("#contact-name")?.focus();
    });
  }
  if (!form) return;
  const fields = ["contact-name", "contact-email", "contact-message"];
  fields.forEach((id) => {
    const input = $(`#${id}`);
    input?.addEventListener("blur", () => { if (input.value.trim().length > 0 || state.contactSubmitted) validateContactField(id); });
    input?.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateContactField(id);
      if (id === "contact-message") $("#contact-msg-count").textContent = `${input.value.length} / 1000`;
    });
  });
  $("#contact-copy-brief")?.addEventListener("click", () => {
    state.contactSubmitted = true;
    if (!fields.map(validateContactField).every(Boolean)) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    copyText(buildBriefText());
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const submitBtn = $("#contact-submit");
    if (submitBtn.classList.contains("is-loading")) return;
    state.contactSubmitted = true;
    if (!fields.map(validateContactField).every(Boolean)) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    submitBtn.classList.add("is-loading"); submitBtn.disabled = true;
    const subject = state.lang === "ar" ? `طلب تعاون هندسي — ${$("#contact-name").value.trim()}` : `Engineering Inquiry — ${$("#contact-name").value.trim()}`;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBriefText())}`;
    setTimeout(() => {
      submitBtn.classList.remove("is-loading"); submitBtn.disabled = false;
      $("#contact-feedback").innerHTML = `<div class="alert-banner alert-banner--success" role="status"><div><strong>${escapeHtml(t().contact.successTitle)}</strong><p style="margin-top:4px">${escapeHtml(t().contact.successBody)}</p></div></div>`;
      window.location.href = mailto;
    }, 200);
  });
}

/* ---- Cinema Motion, Pointer Sheen & Scroll Progress ---- */
function initCinemaPolish() {
  const progress = $("#scroll-progress");
  const header = $("#site-header");
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("is-scrolled", y > 80);
    if (progress) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.transform = `scaleX(${Math.min(1, y / max)})`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Tactile Pointer Specular Light on Studio Panels
  $$("[data-sheen]").forEach((panel) => {
    panel.addEventListener("mousemove", (e) => {
      const r = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
      panel.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // Silky Scroll-Choreographed Cinema Reveals
  if ("IntersectionObserver" in window && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    document.documentElement.classList.add("js-motion");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -60px 0px", threshold: 0.05 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }
}

/* ---- Global Events ---- */
function initEvents() {
  $$(".lang-switch__btn").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== state.lang) applyLanguage(b.dataset.lang, true); }));
  $("#theme-toggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $("#mobile-menu-open")?.addEventListener("click", (e) => openMobileMenu(e.currentTarget));
  $("#mobile-menu-close")?.addEventListener("click", () => closeMobileMenu(true));
  $("#mobile-nav-backdrop")?.addEventListener("click", () => closeMobileMenu(true));
  $$(".mobile-nav-drawer__link").forEach((l) => l.addEventListener("click", () => closeMobileMenu(false)));
  $("#drawer-close")?.addEventListener("click", closeDrawer);
  $("#drawer-backdrop")?.addEventListener("click", closeDrawer);
  $("#cmd-open")?.addEventListener("click", (e) => openCmdPalette(e.currentTarget));
  $("#cmd-close")?.addEventListener("click", () => closeCmdPalette(true));
  $("#cmd-backdrop")?.addEventListener("click", () => closeCmdPalette(true));
  $("#cmd-input")?.addEventListener("input", (e) => renderCommandItems(e.target.value));
  $("#reel-prev")?.addEventListener("click", () => updateReelScene(state.reelIdx - 1, true));
  $("#reel-next")?.addEventListener("click", () => updateReelScene(state.reelIdx + 1, true));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("#cmd-modal").classList.contains("is-open")) closeCmdPalette(true);
      else openCmdPalette();
      return;
    }
    if (e.key === "Escape") { closeCmdPalette(true); closeDrawer(); closeMobileMenu(true); return; }
    if ($("#cmd-modal")?.classList.contains("is-open")) trapFocus($("#cmd-modal"), e);
    else if ($("#detail-drawer")?.classList.contains("is-open")) trapFocus($("#detail-drawer"), e);
    else if ($("#mobile-nav-drawer")?.classList.contains("is-open")) trapFocus($("#mobile-nav-drawer"), e);
  });

  document.addEventListener("click", (e) => {
    const reelBtn = e.target.closest("[data-reel-idx]");
    if (reelBtn) { updateReelScene(Number(reelBtn.dataset.reelIdx), true); return; }

    const benchBtn = e.target.closest("[data-bench]");
    if (benchBtn) { state.bench = benchBtn.dataset.bench; renderBench(); return; }

    const tStep = e.target.closest("[data-traceo-step]");
    if (tStep) { state.traceoStep = tStep.dataset.traceoStep; renderBench(); return; }

    const piBtn = e.target.closest("[data-pi-mode]");
    if (piBtn) { state.piMode = piBtn.dataset.piMode; renderBench(); return; }

    const odBtn = e.target.closest("[data-odysseus-mod]");
    if (odBtn) { state.odysseusMod = odBtn.dataset.odysseusMod; renderBench(); return; }

    const anaaBtn = e.target.closest("[data-anaa-tab]");
    if (anaaBtn) { state.anaaTab = anaaBtn.dataset.anaaTab; renderAnaaScreen(); return; }

    if (e.target.closest("#tasbeeh-tap")) { state.tasbeehCount = (state.tasbeehCount + 1) % 99; renderAnaaScreen(); return; }
    if (e.target.closest("#tasbeeh-reset")) { state.tasbeehCount = 0; renderAnaaScreen(); return; }

    const labBtn = e.target.closest("[data-lab]");
    if (labBtn) {
      state.labTab = labBtn.dataset.lab;
      $$("[data-lab]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lab === state.labTab)));
      const wP = $("#lab-panel-wordify"), mP = $("#lab-panel-mobrecon"), link = $("#lab-repo-link");
      if (state.labTab === "wordify") { wP.hidden = false; wP.style.display = "flex"; mP.hidden = true; mP.style.display = "none"; link.href = "https://github.com/Abo5/arabic-wordify-go"; }
      else { wP.hidden = true; wP.style.display = "none"; mP.hidden = false; mP.style.display = "flex"; link.href = "https://github.com/Abo5/mobrecon-go"; }
      return;
    }

    const mobBtn = e.target.closest("[data-mob-cmd]");
    if (mobBtn) {
      state.mobreconCmd = mobBtn.dataset.mobCmd;
      $$("[data-mob-cmd]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mobCmd === state.mobreconCmd)));
      renderMobreconOut();
      return;
    }

    const cmdRepo = e.target.closest("[data-cmd-repo]");
    if (cmdRepo) { closeCmdPalette(false); openDrawer(cmdRepo.dataset.cmdRepo); return; }
    const cmdNav = e.target.closest("[data-cmd-nav]");
    if (cmdNav) { closeCmdPalette(false); $(cmdNav.dataset.cmdNav)?.scrollIntoView({ behavior: "smooth" }); return; }
    const cmdAct = e.target.closest("[data-cmd-action]");
    if (cmdAct) {
      closeCmdPalette(true);
      if (cmdAct.dataset.cmdAction === "toggle-theme") applyTheme(state.theme === "dark" ? "light" : "dark");
      if (cmdAct.dataset.cmdAction === "toggle-lang") applyLanguage(state.lang === "ar" ? "en" : "ar", true);
      if (cmdAct.dataset.cmdAction === "copy-email") copyText(PROFILE.email);
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) { e.stopPropagation(); copyText(copyBtn.dataset.copy); return; }

    const inspectEl = e.target.closest("[data-inspect-repo]");
    if (inspectEl) { openDrawer(inspectEl.dataset.inspectRepo, inspectEl); return; }

    if (e.target.closest("#reset-archive-btn")) {
      state.domain = "all"; state.languageFilter = "all"; state.query = ""; state.sort = "newest";
      $("#archive-search").value = ""; $("#archive-search-clear").hidden = true; $("#archive-sort").value = "newest";
      renderArchiveTabs(); renderLanguageFilterOptions(); renderArchiveList();
      return;
    }
    if (e.target.closest("#retry-sync-btn")) syncLiveGithub();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const row = e.target.closest(".repo-row[data-inspect-repo]");
    if (row) { e.preventDefault(); openDrawer(row.dataset.inspectRepo, row); }
  });

  $("#archive-tabs")?.addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.domain = tab.dataset.domain; state.showAllRepos = false;
    renderArchiveTabs(); renderArchiveList();
  });

  const sIn = $("#archive-search"), cBtn = $("#archive-search-clear");
  let sTimer = null;
  sIn?.addEventListener("input", () => {
    if (cBtn) cBtn.hidden = sIn.value.length === 0;
    clearTimeout(sTimer);
    sTimer = setTimeout(() => { state.query = sIn.value; state.showAllRepos = false; renderArchiveList(); }, 150);
  });
  cBtn?.addEventListener("click", () => { sIn.value = ""; cBtn.hidden = true; state.query = ""; renderArchiveList(); sIn.focus(); });

  $("#archive-lang")?.addEventListener("change", (e) => { state.languageFilter = e.target.value; state.showAllRepos = false; renderArchiveList(); });
  $("#archive-sort")?.addEventListener("change", (e) => { state.sort = e.target.value; renderArchiveList(); });
  $("#archive-toggle-all")?.addEventListener("click", () => { state.showAllRepos = !state.showAllRepos; renderArchiveList(); });
  $("#archive-sync-btn")?.addEventListener("click", syncLiveGithub);

  $("#wordify-input")?.addEventListener("input", updateWordifyPreview);
  $("#wordify-currency")?.addEventListener("change", updateWordifyPreview);
  $$(".preset-chip").forEach((c) => c.addEventListener("click", () => {
    $("#wordify-input").value = c.dataset.val;
    if (c.dataset.curr) $("#wordify-currency").value = c.dataset.curr;
    updateWordifyPreview();
  }));
  $("#wordify-copy")?.addEventListener("click", (e) => { if (e.currentTarget.dataset.copyValue) copyText(e.currentTarget.dataset.copyValue); });

  initContactForm();
  initCinemaPolish();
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

  observatory = createObservatory({
    canvas: $("#observatory-canvas"),
    repos: state.repos,
    langColors: LANG_COLORS,
    getState: () => state,
    onHoverRepo: (repo) => updateObservatoryReadout(repo),
    onSelectRepo: (name) => openDrawer(name)
  });

  applyLanguage(savedLang, false);
  initEvents();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
