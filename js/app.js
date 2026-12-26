/* ==========================================================================
   ABO5 TITANIUM KEYNOTE · SPATIAL OS (v5) — INTERACTIVE ENGINE
   WebGL Liquid-Titanium Stage · 3D Perspective Tilt Showcase · Sticky Scroll
   Product Gallery · Abo5 OS 5-App Desktop · Abo5 Finder · Floating Dock · ⌘K
   ========================================================================== */

import { PROFILE, LANG_COLORS, FLAGSHIPS, PACKAGES, REPOSITORIES, TIMELINE } from "./data.js";
import { I18N } from "./i18n.js";
import { wordifyArabic } from "./wordify.js";
import { createObservatory } from "./observatory.js";
import { createLiquidTitaniumStage } from "./webgl-stage.js";

const DOMAIN_ORDER = ["all", "ai", "systems", "mobile", "security", "libraries", "web"];
const COMPACT_LIMIT = 10;

const PRODUCTS = [
  {
    id: "traceo",
    repo: "traceo",
    osApp: "traceo",
    num: "01",
    img: "assets/v5-traceo.webp",
    url: "https://github.com/Abo5/traceo",
    code: "01 / TRACEO · TADQEEQ",
    specs: ["Next.js", "FastAPI", "Python", "Go", "BO-07 Grounding", "Airgapped Docker"],
    ar: {
      name: "Traceo (TADQEEQ)",
      short: "ذكاء اصطناعي حتمي",
      desc: "منصة ذكاء اصطناعي تحوّل وثائق المتطلبات إلى حزم اختبارات API قابلة للتدقيق مع بوابة BO-07 التي تمنع اختلاق أي نقطة نهاية."
    },
    en: {
      name: "Traceo (TADQEEQ)",
      short: "Grounded AI QA",
      desc: "AI test design & traceability platform turning requirements into executable API test suites enforced by the BO-07 grounding gate."
    }
  },
  {
    id: "pi",
    repo: "raspberry-pi-monitor",
    osApp: "pi",
    num: "02",
    img: "assets/v5-hardware.webp",
    url: "https://github.com/Abo5/raspberry-pi-monitor",
    code: "02 / RASPBERRY PI · RUST + GO",
    specs: ["Rust (axum/tokio)", "Go WebSocket", "X25519 E2E", "Expo SDK 57", "Swift RDP"],
    ar: {
      name: "Raspberry Pi Monitor & Tool",
      short: "تحكّم مشفّر بـ Rust",
      desc: "خدمة خلفية بـ Rust ووسيط Go عديم المعرفة وتطبيق iPhone للتحكم الكامل بسطح المكتب والطرفية دون حسابات سحابية."
    },
    en: {
      name: "Raspberry Pi Monitor & Tool",
      short: "Zero-Knowledge Rust",
      desc: "Rust axum daemon, zero-knowledge Go WebSocket relay, and Expo/Swift iPhone client for private E2E telemetry and desktop control."
    }
  },
  {
    id: "anaa",
    repo: "Anaa-app",
    osApp: "anaa",
    num: "03",
    img: "assets/v5-anaa.webp",
    url: "https://github.com/Abo5/Anaa-app",
    code: "03 / ANAA · MONOCHROME IOS",
    specs: ["React Native", "TypeScript", "Swift WidgetKit", "Offline-First", "129 Tests"],
    ar: {
      name: "آناء · Anaa",
      short: "تطبيق iOS أحادي",
      desc: "تطبيق أذكار ومواقيت صلاة عربي أولاً لنظام iOS، يعمل دون اتصال بالكامل مع امتداد Swift WidgetKit و129 اختباراً آلياً."
    },
    en: {
      name: "Anaa · آناء",
      short: "Monochrome iOS",
      desc: "Arabic-first strictly monochrome offline prayer & adhkar iOS companion with native Swift widgets and 129 automated tests."
    }
  },
  {
    id: "odysseus",
    repo: "odysseus-go",
    osApp: "odysseus",
    num: "04",
    img: "assets/v5-odysseus.webp",
    url: "https://github.com/Abo5/odysseus-go",
    code: "04 / ODYSSEUS · GO 1.26 CORE",
    specs: ["Go 1.26", "Fiber v2", "Ollama LLM", "ChromaDB", "MCP Protocol", "Pure SQLite", "TOTP 2FA"],
    ar: {
      name: "Odysseus Go",
      short: "نواة وكيل بـ Go 1.26",
      desc: "منصة وكيل ذكاء اصطناعي ومساحة عمل ذاتية الاستضافة بـ 21 حزمة داخلية تدمج Ollama وChromaDB وMCP وSQLite النقي."
    },
    en: {
      name: "Odysseus Go",
      short: "Go 1.26 AI Core",
      desc: "Self-hosted Go 1.26 autonomous AI workspace across 21 packages integrating Fiber v2, Ollama, ChromaDB, MCP, SQLite & TOTP."
    }
  }
];

const OS_APPS = [
  { id: "traceo", repo: "traceo", path: "abo5://studio/traceo-bo07", url: "https://github.com/Abo5/traceo", sub: "BO-07 Grounding", ar: "Traceo · بوابة التدقيق", en: "Traceo · BO-07 Gate", icon: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2.5 16.5 6v8L10 17.5 3.5 14V6L10 2.5Z"/><path d="m7.2 10 2 2 3.8-4"/></svg>` },
  { id: "pi", repo: "raspberry-pi-monitor", path: "abo5://daemon/raspberry-rust", url: "https://github.com/Abo5/raspberry-pi-monitor", sub: "Rust + X25519", ar: "Raspberry Pi · Rust", en: "Raspberry Pi · Rust", icon: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="12" height="12" rx="2.5"/><path d="M8 8h4v4H8z"/></svg>` },
  { id: "anaa", repo: "Anaa-app", path: "abo5://ios/anaa-simulator", url: "https://github.com/Abo5/Anaa-app", sub: "SwiftKit · 129 Tests", ar: "آناء · محاكي iOS", en: "Anaa · iOS Simulator", icon: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="5.5" y="2.5" width="9" height="15" rx="2.2"/><path d="M9 14.8h2"/></svg>` },
  { id: "wordify", repo: "arabic-wordify-go", path: "abo5://cli/wordify-mobrecon", url: "https://github.com/Abo5/arabic-wordify-go", sub: "Go Stdlib Tools", ar: "Wordify & Mobrecon", en: "Wordify & Mobrecon", icon: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 7 3.5 3L5 13M10.5 13H15"/></svg>` },
  { id: "odysseus", repo: "odysseus-go", path: "abo5://core/odysseus-go-1.26", url: "https://github.com/Abo5/odysseus-go", sub: "21 Pkgs · MCP", ar: "Odysseus · Go 1.26", en: "Odysseus · Go 1.26", icon: `<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><circle cx="10" cy="10" r="2"/><path d="M10 3.5V8M10 12v4.5M3.5 10H8M12 10h4.5"/></svg>` }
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
  heroProdIdx: -1, // -1 shows Titanium Monolith premiere hero; 0..3 shows specific product 3D stage
  stickyProdIdx: 0,
  osApp: "traceo",
  traceoStep: "gate",
  piMode: "telemetry",
  odysseusMod: "agent",
  anaaTab: "dhikr",
  tasbeehCount: 11,
  labTab: "wordify",
  mobreconCmd: "doctor",
  finderView: "list",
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

let webglStage = null;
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

function updateRiyadhClock() {
  const el = $("#ruh-clock");
  if (!el) return;
  try {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit", hour12: false });
    el.textContent = `RUH ${fmt.format(new Date())}`;
  } catch {
    el.textContent = "RUH · KSA";
  }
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
  webglStage?.setTheme(theme === "light");
  observatory?.update();
}

function syncV5Copy() {
  const isAr = state.lang === "ar";
  const set = (id, ar, en) => { const el = $(`#${id}`); if (el) el.textContent = isAr ? ar : en; };
  const handleEl = $("#brand-handle-el");
  if (handleEl) handleEl.innerHTML = isAr ? `<span class="ltr-inline">\u200E@Abo5</span> · الرياض` : `@Abo5 · Riyadh, SA`;

  set("os-status-text", "متاح للمشاريع والاستشارات", "Available for engineering roles");
  set("cmd-trigger-label", "بحث سريع", "Spotlight");
  set("v5-badge", "مهندس أنظمة ومنتجات · Go · Rust · AI · iOS", "Systems & Product Engineer · Go · Rust · AI · iOS");
  set("v5-h1-bold", "أنظمة تُهندَس", "Systems engineered");
  set("v5-h1-dim", "بمعيار استثنائي.", "at titanium precision.");
  set("v5-sub", "من أنظمة Rust وGo عالية الاعتمادية ومنصات الذكاء الاصطناعي الحتمية إلى تطبيقات iOS أحادية اللون وأدوات أمن الجوال.", "From Rust & Go systems and deterministically grounded AI platforms to monochrome offline iOS apps and mobile security tooling.");
  set("v5-cta-primary", "استكشف المنتجات", "Explore Products");
  set("v5-cta-os", "تشغيل Abo5 OS", "Launch Abo5 OS");
  set("v5-m1", "مستودعاً على GitHub (55 عاماً)", "GitHub repositories (55 public)");
  set("v5-m2", "لغات إنتاجية متعددة", "Production languages");
  set("v5-m3", "حزم Go وRubyGems منشورة", "Published Go & RubyGems");
  set("stage-launch-lbl", "جرّب في Abo5 OS", "Run in Abo5 OS");

  set("prod-kicker", "01 / معرض المنتجات ثلاثي الأبعاد", "01 / 3D PRODUCT KEYNOTE");
  set("products-heading", "أربعة أنظمة مبنية من المعمارية حتى المنتج النهائي", "Four systems crafted from architecture to product");
  set("prod-lead", "مرّر بين الفصول أو اختر أي نظام ليتبدّل المشهد ثلاثي الأبعاد تلقائياً — ويمكنك تشغيل كل منتج فعلياً داخل نافذة Abo5 OS.", "Scroll through chapters or click any system to transition the 3D hardware stage—or launch each live inside Abo5 OS.");
  set("sticky-launch-txt", "جرّب في Abo5 OS", "Run in Abo5 OS");

  set("os-kicker", "02 / بيئة Abo5 OS التفاعلية", "02 / INTERACTIVE ABO5 OS");
  set("os-heading", "خمسة تطبيقات وأنظمة حيّة داخل نافذة واحدة", "Five live engineering apps inside one titanium desk");
  set("os-lead", "بدّل بين التطبيقات في الشريط الجانبي لتجربة بوابة BO-07، خدمة Rust، تطبيق آناء بحلقة التسبيح، تفقيط Wordify، ومعمارية Odysseus Go.", "Switch apps along the OS rail to test Traceo's BO-07 gate, Rust Pi telemetry, Anaa's live Tasbeeh ring, Wordify Tafqeet, and Odysseus Go.");

  set("finder-kicker", "03 / مستكشف المستودعات والحزم", "03 / ABO5 FINDER");
  set("finder-heading", "47 مستودعاً عاماً و7 حزم منشورة في مستكشف موحّد", "47 public repositories & 7 packages in one Finder");
  set("finder-lead", "تنقّل بين فهرس المستودعات القابل للبحث، الخريطة المدارية التفاعلية 60fps، والحزم المنشورة على Go وRubyGems.", "Switch cleanly between the searchable repository ledger, 60fps orbital astrolabe, and published Go & RubyGems packages.");
  set("fv-list", "القائمة (47)", "List (47)");
  set("fv-orbit", "المرصد المداري", "Orbital View");
  set("fv-pkgs", "الحزم المنشورة (7)", "Packages (7)");

  set("traj-kicker", "04 / المسار الموثّق (2018 – 2026)", "04 / VERIFIED TRAJECTORY");
  set("conn-kicker", "05 / تواصل مباشر", "05 / DIRECT CONNECT");
  set("contact-heading", "لنصنع منتجاً استثنائياً.", "Let's engineer something iconic.");
  set("toggle-brief-label", "أرسل ملخص مشروعك", "Send Project Brief");

  set("dock-1", "العرض", "Keynote");
  set("dock-2", "المنتجات", "Products");
  set("dock-3", "Abo5 OS", "Abo5 OS");
  set("dock-4", "المستودعات", "Finder");
  set("dock-5", "تواصل", "Connect");

  const cmdInput = $("#cmd-input");
  if (cmdInput) cmdInput.placeholder = isAr ? "ابحث عن مشروع أو تطبيق أو إجراء (مثال: traceo، rust، ثيم)..." : "Jump to a repo, OS app, or command (e.g. traceo, rust, theme)...";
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

  syncV5Copy();
  renderHeroSelector();
  updateHeroProductStage(state.heroProdIdx, false);
  renderKeynoteChapters();
  updateStickyProduct(state.stickyProdIdx, false);
  renderOsRail();
  renderOsActiveApp();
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

/* ---- ACT 01: 3D Tilt Keynote Premiere Stage ---- */
function renderHeroSelector() {
  const wrap = $("#stage-3d-selector");
  if (!wrap) return;
  wrap.innerHTML = PRODUCTS.map((p, i) => `
    <button type="button" class="stage-pill" data-hero-prod="${i}" aria-pressed="${state.heroProdIdx === i}">
      <span class="stage-pill__num ltr-inline">${p.num}</span>
      <span class="stage-pill__name">${escapeHtml(p[state.lang].short)}</span>
    </button>
  `).join("");
}

function updateHeroProductStage(idx, animate = true) {
  state.heroProdIdx = idx;
  const img = $("#hero-stage-img");
  const isAr = state.lang === "ar";
  $$("[data-hero-prod]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.heroProd) === idx)));

  if (idx < 0) {
    $("#stage-3d-code").textContent = "KEYNOTE · TITANIUM SERIES";
    $("#stage-3d-title").textContent = isAr ? "Traceo · Raspberry Pi · آناء · Odysseus" : "Traceo · Raspberry Pi · Anaa · Odysseus";
    $("#stage-3d-desc").textContent = isAr
      ? "اختر أي منتج بالأسفل لاستعراض مجسّمه ثلاثي الأبعاد أو تشغيله مباشرة داخل بيئة Abo5 OS."
      : "Select any flagship below to inspect its 3D hardware stage or launch it live inside Abo5 OS.";
    $("#stage-3d-launch").dataset.launchOs = "traceo";
    $("#stage-3d-inspect").dataset.inspectRepo = "traceo";
    return;
  }

  const p = PRODUCTS[idx];
  const copy = p[state.lang];
  if (img) {
    const pic = img.closest("picture");
    const srcEl = pic?.querySelector("source");
    if (srcEl) srcEl.remove(); // switch cleanly from initial hero srcset to product render
    if (animate) img.classList.add("is-switching");
    img.src = p.img;
    img.alt = copy.name;
    setTimeout(() => img.classList.remove("is-switching"), 200);
  }
  $("#stage-3d-code").textContent = p.code;
  $("#stage-3d-title").textContent = copy.name;
  $("#stage-3d-desc").textContent = copy.desc;
  $("#stage-3d-launch").dataset.launchOs = p.osApp;
  $("#stage-3d-inspect").dataset.inspectRepo = p.repo;
}

/* ---- ACT 02: Scroll-Choreographed 3D Keynote Product Gallery ---- */
function renderKeynoteChapters() {
  const wrap = $("#keynote-chapters");
  if (!wrap) return;
  const isAr = state.lang === "ar";
  wrap.innerHTML = PRODUCTS.map((p, i) => {
    const copy = p[state.lang];
    return `
      <article class="k-chapter ${state.stickyProdIdx === i ? "is-active" : ""}" data-chapter-idx="${i}">
        <div class="k-chapter__head">
          <span class="k-chapter__idx ltr-inline">${p.code}</span>
          <a class="meta-tag ltr-inline" href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
        <h3 class="k-chapter__title">${escapeHtml(copy.name)}</h3>
        <img class="k-chapter__mobile-img" src="${escapeHtml(p.img)}" alt="${escapeHtml(copy.name)}" width="1080" height="607" decoding="async">
        <p class="k-chapter__desc">${escapeHtml(copy.desc)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
          <button type="button" class="btn btn--sm btn--primary" data-launch-os="${p.osApp}">${isAr ? "جرّب في Abo5 OS" : "Run in Abo5 OS"}</button>
          <button type="button" class="btn btn--sm btn--secondary" data-inspect-repo="${p.repo}">${escapeHtml(t().archive.detailsAction)}</button>
        </div>
      </article>
    `;
  }).join("");
}

function updateStickyProduct(idx, animate = true) {
  state.stickyProdIdx = idx;
  const p = PRODUCTS[idx];
  const copy = p[state.lang];
  $$(".k-chapter").forEach((el) => el.classList.toggle("is-active", Number(el.dataset.chapterIdx) === idx));

  const img = $("#sticky-prod-img");
  if (img && img.getAttribute("src") !== p.img) {
    if (animate) img.classList.add("is-switching");
    img.src = p.img;
    img.alt = copy.name;
    setTimeout(() => img.classList.remove("is-switching"), 220);
  }
  $("#sticky-prod-code").textContent = p.code;
  $("#sticky-prod-title").textContent = copy.name;
  $("#sticky-launch-os").dataset.launchOs = p.osApp;
  $("#sticky-inspect-btn").dataset.inspectRepo = p.repo;
  $("#sticky-prod-specs").innerHTML = p.specs.map((s) => `<span class="spec-pill ltr-inline">${escapeHtml(s)}</span>`).join("");
}

/* ---- ACT 03: ABO5 OS MULTI-APP WORKSPACE ---- */
function renderOsRail() {
  const rail = $("#os-rail");
  if (!rail) return;
  rail.innerHTML = OS_APPS.map((app) => `
    <button type="button" class="os-app-btn" data-os-app="${app.id}" aria-pressed="${state.osApp === app.id}">
      <span class="os-app-icon">${app.icon}</span>
      <span class="os-app-meta">
        <span class="os-app-name">${escapeHtml(app[state.lang])}</span>
        <span class="os-app-sub ltr-inline">${escapeHtml(app.sub)}</span>
      </span>
    </button>
  `).join("");
}

function renderOsActiveApp() {
  const app = OS_APPS.find((a) => a.id === state.osApp) || OS_APPS[0];
  const isAr = state.lang === "ar";
  $$("[data-os-app]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.osApp === state.osApp)));

  $("#os-window-path").textContent = app.path;
  $("#os-inspect-repo").dataset.inspectRepo = app.repo;
  $("#os-gh-link").href = app.url;

  const dyn = $("#os-dynamic-stage");
  const wPane = $("#os-wordify-panel");
  const tags = $("#os-footer-tags");

  if (state.osApp === "wordify") {
    dyn.hidden = true;
    dyn.style.display = "none";
    wPane.hidden = false;
    wPane.style.display = "flex";
    tags.innerHTML = ["Go Stdlib", "Zero Dependencies", "SAR / USD / AED / KWD", "APK/IPA Recon", "Frida CLI"]
      .map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
    return;
  }

  wPane.hidden = true;
  wPane.style.display = "none";
  dyn.hidden = false;
  dyn.style.display = "block";

  if (state.osApp === "traceo") {
    dyn.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:16px">
        <p style="font-size:0.92rem">${isAr ? "اختر مرحلة من مسار Traceo لمراقبة كيف تمنع بوابة BO-07 الحتمية أي نقطة نهاية مختلقة قبل التنفيذ:" : "Step through Traceo's pipeline to watch the deterministic BO-07 gate block fabricated endpoints before execution:"}</p>
        <div class="sim-tabs">
          ${Object.entries(TRACEO_STEPS).map(([k, s]) => `<button type="button" class="sim-tab" data-traceo-step="${k}" aria-pressed="${state.traceoStep === k}">${escapeHtml(s[state.lang])}</button>`).join("")}
        </div>
        <div class="sim-output" id="traceo-sim-out" tabindex="0" role="region" aria-label="Traceo BO-07 output">${renderSimLines(TRACEO_STEPS[state.traceoStep].lines)}</div>
      </div>
    `;
    tags.innerHTML = PRODUCTS[0].specs.map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
    return;
  }

  if (state.osApp === "pi") {
    dyn.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:16px">
        <p style="font-size:0.92rem">${isAr ? "استعرض القراءات الحية لخدمة Rust الخلفية ووسيط Go المشفّر طرف-إلى-طرف (X25519) وبث سطح المكتب على iPhone:" : "Inspect live readouts across the Rust axum daemon, zero-knowledge Go X25519 relay, and 60fps iOS RDP stream:"}</p>
        <div class="sim-tabs">
          ${Object.entries(PI_MODES).map(([k, m]) => `<button type="button" class="sim-tab ltr-inline" data-pi-mode="${k}" aria-pressed="${state.piMode === k}">${escapeHtml(m.label)}</button>`).join("")}
        </div>
        <div class="sim-output" id="pi-sim-out" tabindex="0" role="region" aria-label="Raspberry Pi telemetry">${renderSimLines(PI_MODES[state.piMode].lines)}</div>
      </div>
    `;
    tags.innerHTML = PRODUCTS[1].specs.map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
    return;
  }

  if (state.osApp === "anaa") {
    dyn.innerHTML = `
      <div class="anaa-split">
        <div class="iphone-sculpture" role="region" aria-label="محاكي تطبيق آناء التفاعلي">
          <div class="iphone-island" aria-hidden="true"></div>
          <div class="iphone-screen" id="anaa-screen"></div>
          <div class="iphone-nav" role="group" aria-label="شاشات آناء">
            <button type="button" data-anaa-tab="dhikr" aria-pressed="${state.anaaTab === "dhikr"}">${isAr ? "الأذكار" : "Dhikr"}</button>
            <button type="button" data-anaa-tab="prayer" aria-pressed="${state.anaaTab === "prayer"}">${isAr ? "المواقيت" : "Prayer"}</button>
            <button type="button" data-anaa-tab="widget" aria-pressed="${state.anaaTab === "widget"}">${isAr ? "الويدجت" : "Widget"}</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:14px">
          <span class="meta-tag meta-tag--accent ltr-inline" style="width:fit-content">129 AUTOMATED TESTS · OFFLINE-FIRST</span>
          <h3 style="font-size:1.35rem">${isAr ? "آناء — تصميم أحادي اللون صارم لـ iOS" : "Anaa — Strictly Monochrome Offline iOS"}</h3>
          <p style="font-size:0.92rem;line-height:1.8">${isAr ? "انقر على حلقة التسبيح الحية داخل الآيفون لترى التقدم الحقيقي، أو انتقل لتبويب المواقيت والويدجت لاستعراض اختبارات عقد JS ↔ Swift وامتداد WidgetKit." : "Tap the live SVG Tasbeeh ring inside the monochrome iPhone specimen, or explore offline Riyadh prayer schedules and native Swift WidgetKit contract tests."}</p>
        </div>
      </div>
    `;
    renderAnaaScreen();
    tags.innerHTML = PRODUCTS[2].specs.map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
    return;
  }

  // Odysseus Go 1.26 Architecture Explorer
  const active = ODYSSEUS_MODULES.find((m) => m.id === state.odysseusMod) || ODYSSEUS_MODULES[0];
  dyn.innerHTML = `
    <div style="display:flex;flex-direction:column;gap:16px">
      <p style="font-size:0.92rem">${isAr ? "استكشف الوحدات المعمارية الثمانية الأساسية داخل نواة Odysseus Go 1.26 (من أصل 21 حزمة):" : "Explore the 8 core packages inside the self-hosted Odysseus Go 1.26 workspace (21 packages total):"}</p>
      <div class="module-grid">
        ${ODYSSEUS_MODULES.map((m) => `<button type="button" class="mod-pill" data-odysseus-mod="${m.id}" aria-pressed="${state.odysseusMod === m.id}"><span class="mod-pill__pkg ltr-inline">${m.tag}</span><span class="mod-pill__tag mono ltr-inline">${m.pkg}</span></button>`).join("")}
      </div>
      <div class="sim-output" id="odysseus-mod-detail" tabindex="0" role="region" aria-label="Odysseus module detail" style="direction:${isAr ? "rtl" : "ltr"};text-align:start;font-family:var(--font-sans)">
        <div class="mono ltr-inline" style="font-size:0.78rem;color:var(--brand-primary);margin-bottom:4px">${escapeHtml(active.pkg)} · ${escapeHtml(active.tag)}</div>
        <div style="color:var(--text-secondary);font-size:0.88rem">${escapeHtml(active[state.lang])}</div>
      </div>
    </div>
  `;
  tags.innerHTML = PRODUCTS[3].specs.map((x) => `<span class="meta-tag ltr-inline">${x}</span>`).join("");
}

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
        <div style="font-size:1.28rem;font-weight:700;color:#f5f7fa">${isAr ? "المغرب" : "Maghrib"}</div>
        <div class="mono" style="font-size:2.15rem;font-weight:600;color:#f5f7fa;line-height:1.1">05:14</div>
        <div style="font-size:0.74rem;color:#9ea4b2;margin-top:6px">${isAr ? "العشاء 06:44 · الفجر 05:18" : "Isha 06:44 · Fajr 05:18"}</div>
      </div>
      <div style="font-size:0.76rem;color:#a8aeb9;border-top:1px solid #222630;padding-top:10px">«آناءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ»</div>
    `;
    return;
  }

  if (state.anaaTab === "widget") {
    screen.innerHTML = `
      <div class="mono ltr-inline" style="font-size:0.72rem;color:#60a5fa">AnaaWidgets · SwiftKit</div>
      <div style="padding:14px;border-radius:16px;background:#10131a;border:1px solid #232732;display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:#f5f7fa"><span>${isAr ? "الاختبارات الآلية" : "Test Suite"}</span><span class="mono" style="color:#4ade80">129/129</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:#f5f7fa"><span>JS ↔ Swift Contract</span><span class="mono" style="color:#4ade80">PASS</span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.76rem;color:#f5f7fa"><span>WCAG &amp; Arabic Gate</span><span class="mono" style="color:#4ade80">PASS</span></div>
      </div>
      <div style="font-size:0.72rem;color:#9ea4b2">${isAr ? "لقطات App Group مشتركة بلا اتصال شبكي" : "Shared App Group snapshots · Zero network"}</div>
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
      <button type="button" id="tasbeeh-reset" style="font-size:0.74rem;color:#60a5fa;font-weight:600">${isAr ? "تصفير" : "Reset"}</button>
    </div>
    <div style="text-align:center">
      <div style="font-size:1.05rem;font-weight:700;color:#f5f7fa;margin-bottom:10px">${phrase}</div>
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
    <div style="text-align:center;font-size:0.72rem;color:#9ea4b2">${isAr ? "انقر للتسبيح — حلقة تقدم حية من آناء" : "Tap ring to count — live Anaa specimen"}</div>
  `;
}

function renderMobreconOut() {
  const el = $("#mobrecon-out");
  if (el) el.innerHTML = renderSimLines(MOBRECON_OUTPUTS[state.mobreconCmd]);
  const desc = $("#mobrecon-desc");
  if (desc) {
    desc.textContent = state.lang === "ar"
      ? "أداة تحليل أمني لتطبيقات APK/IPA بلغة Go الصافية (صفر اعتماديات خارجية) مع أتمتة Frida."
      : "Zero-dependency pure-Go mobile security toolkit parsing APK/IPA/AXML with Frida automation.";
  }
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

/* ---- ACT 04: ABO5 FINDER (LIST + 60FPS ORBIT + 7 PACKAGES) ---- */
function setFinderView(view) {
  state.finderView = view;
  $$("[data-finder-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.finderView === view)));
  $("#finder-view-list").hidden = view !== "list";
  $("#finder-view-orbit").hidden = view !== "orbit";
  $("#finder-view-packages").hidden = view !== "packages";
  $("#finder-domain-bar").hidden = view === "packages";
  if (view === "orbit") {
    requestAnimationFrame(() => {
      observatory?.resize?.();
    });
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
          <p style="font-size:0.84rem;margin-top:4px">${escapeHtml(pkg[state.lang])}</p>
        </div>
        <div class="pkg-install">
          <code tabindex="0" title="${escapeHtml(pkg.install)}">${escapeHtml(pkg.install)}</code>
          <button type="button" class="btn btn--sm btn--ghost" data-copy="${escapeHtml(pkg.install)}" aria-label="${escapeHtml(dict.oss.copyCmd)}: ${escapeHtml(pkg.install)}">${ICONS.copy}</button>
        </div>
      </article>
    `;
  }).join("");
}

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
      <span class="mono num-tabular" style="font-size:0.76rem;color:var(--brand-primary);font-weight:600">${escapeHtml(item.period)}</span>
      <h3 style="font-size:1.02rem">${escapeHtml(item[state.lang].title)}</h3>
      <p style="font-size:var(--text-body-sm)">${escapeHtml(item[state.lang].desc)}</p>
    </article>
  `).join("");
}

/* ---- Drawer & ⌘K Spotlight ---- */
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

function renderCommandItems(query = "") {
  const list = $("#cmd-list");
  if (!list) return;
  const isAr = state.lang === "ar";
  const q = query.trim().toLowerCase();
  const actions = [
    { type: "os", app: "traceo", title: isAr ? "تشغيل Traceo BO-07 داخل Abo5 OS" : "Launch Traceo BO-07 in Abo5 OS", meta: "Abo5 OS" },
    { type: "os", app: "anaa", title: isAr ? "تشغيل محاكي آناء iOS" : "Launch Anaa iOS Simulator", meta: "Abo5 OS" },
    { type: "os", app: "wordify", title: isAr ? "تشغيل محرك التفقيط Wordify" : "Launch Wordify Tafqeet Lab", meta: "Abo5 OS" },
    { type: "action", id: "toggle-theme", title: isAr ? "تبديل الوضع الداكن / الفاتح" : "Toggle Dark / Light Theme", meta: "Theme" },
    { type: "action", id: "toggle-lang", title: isAr ? "التبديل إلى الإنجليزية (EN)" : "Switch to Arabic (AR)", meta: "Language" },
    { type: "action", id: "copy-email", title: isAr ? "نسخ البريد المباشر" : "Copy Direct Email", meta: PROFILE.email }
  ];
  const repos = state.repos.map((r) => ({ type: "repo", repo: r.name, title: r.name, meta: `${r.lang} · ${r.pushedAt.slice(0, 7)}`, s: `${r.name} ${r.lang} ${r.ar} ${r.en}`.toLowerCase() }));
  const matches = [...actions.filter((a) => !q || `${a.title} ${a.meta}`.toLowerCase().includes(q)), ...repos.filter((r) => !q || r.s.includes(q)).slice(0, q ? 12 : 5)];
  list.innerHTML = matches.length
    ? matches.map((m) =>
        m.type === "repo"
          ? `<button type="button" class="cmd-item" data-cmd-repo="${escapeHtml(m.repo)}"><span class="mono ltr-inline" style="font-weight:600">${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`
          : m.type === "os"
            ? `<button type="button" class="cmd-item" data-cmd-os="${escapeHtml(m.app)}"><span>${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`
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

/* ---- 3D Perspective Tilt, Scroll Choreography & Dock Spy ---- */
function initKeynoteMotion() {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progress = $("#scroll-progress");
  const topbar = $("#os-topbar");

  const dockSections = ["premiere", "products", "os", "finder", "connect"].map((id) => $(`#${id}`)).filter(Boolean);
  const updateDockActive = () => {
    const mid = window.scrollY + window.innerHeight * 0.42;
    let activeId = dockSections[0]?.id || "premiere";
    for (const sec of dockSections) {
      if (sec.offsetTop <= mid) activeId = sec.id;
    }
    $$("[data-dock-target]").forEach((d) => d.classList.toggle("is-active", d.dataset.dockTarget === activeId));
  };

  const onScroll = () => {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const norm = Math.min(1, y / max);
    topbar?.classList.toggle("is-scrolled", y > 40);
    if (progress) progress.style.transform = `scaleX(${norm})`;
    webglStage?.setScroll(norm);
    updateDockActive();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Tactile 3D Perspective Tilt on Premiere Titanium Stage
  const stage = $("#stage-3d");
  if (stage && !reduced) {
    stage.addEventListener("pointermove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rotY = (px - 0.5) * 9;
      const rotX = (0.5 - py) * 7;
      stage.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      stage.style.setProperty("--sx", `${(px * 100).toFixed(1)}%`);
      stage.style.setProperty("--sy", `${(py * 100).toFixed(1)}%`);
    });
    stage.addEventListener("pointerleave", () => {
      stage.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
  }

  // Scroll-Driven Sticky Keynote Product Switcher & Reveals
  if ("IntersectionObserver" in window) {
    const chapterIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting && window.innerWidth >= 1024) {
            const idx = Number(en.target.dataset.chapterIdx);
            if (!Number.isNaN(idx) && idx !== state.stickyProdIdx) updateStickyProduct(idx, true);
          }
        });
      },
      { rootMargin: "-38% 0px -44% 0px", threshold: 0.1 }
    );
    $$(".k-chapter").forEach((ch) => chapterIo.observe(ch));

    if (!reduced) {
      document.documentElement.classList.add("js-motion");
      const revIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-visible");
              revIo.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -50px 0px", threshold: 0.05 }
      );
      $$(".keynote-reveal").forEach((el) => revIo.observe(el));
    }
  }
}

/* ---- Global Event Wiring ---- */
function launchOsApp(appId) {
  state.osApp = appId;
  renderOsActiveApp();
  $("#os")?.scrollIntoView({ behavior: "smooth" });
}

function initEvents() {
  $$(".lang-switch__btn").forEach((b) => b.addEventListener("click", () => { if (b.dataset.lang !== state.lang) applyLanguage(b.dataset.lang, true); }));
  $("#theme-toggle")?.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
  $("#drawer-close")?.addEventListener("click", closeDrawer);
  $("#drawer-backdrop")?.addEventListener("click", closeDrawer);
  $("#cmd-open")?.addEventListener("click", (e) => openCmdPalette(e.currentTarget));
  $("#dock-cmd-btn")?.addEventListener("click", (e) => openCmdPalette(e.currentTarget));
  $("#cmd-close")?.addEventListener("click", () => closeCmdPalette(true));
  $("#cmd-backdrop")?.addEventListener("click", () => closeCmdPalette(true));
  $("#cmd-input")?.addEventListener("input", (e) => renderCommandItems(e.target.value));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("#cmd-modal").classList.contains("is-open")) closeCmdPalette(true);
      else openCmdPalette();
      return;
    }
    if (e.key === "Escape") { closeCmdPalette(true); closeDrawer(); return; }
    if ($("#cmd-modal")?.classList.contains("is-open")) trapFocus($("#cmd-modal"), e);
    else if ($("#detail-drawer")?.classList.contains("is-open")) trapFocus($("#detail-drawer"), e);
  });

  document.addEventListener("click", (e) => {
    const heroProd = e.target.closest("[data-hero-prod]");
    if (heroProd) { updateHeroProductStage(Number(heroProd.dataset.heroProd), true); return; }

    const launchBtn = e.target.closest("[data-launch-os]");
    if (launchBtn) { launchOsApp(launchBtn.dataset.launchOs); return; }

    const osAppBtn = e.target.closest("[data-os-app]");
    if (osAppBtn) { state.osApp = osAppBtn.dataset.osApp; renderOsActiveApp(); return; }

    const chapterCard = e.target.closest(".k-chapter");
    if (chapterCard && !e.target.closest("button, a")) {
      updateStickyProduct(Number(chapterCard.dataset.chapterIdx), true);
      return;
    }

    const tStep = e.target.closest("[data-traceo-step]");
    if (tStep) { state.traceoStep = tStep.dataset.traceoStep; renderOsActiveApp(); return; }

    const piBtn = e.target.closest("[data-pi-mode]");
    if (piBtn) { state.piMode = piBtn.dataset.piMode; renderOsActiveApp(); return; }

    const odBtn = e.target.closest("[data-odysseus-mod]");
    if (odBtn) { state.odysseusMod = odBtn.dataset.odysseusMod; renderOsActiveApp(); return; }

    const anaaBtn = e.target.closest("[data-anaa-tab]");
    if (anaaBtn) { state.anaaTab = anaaBtn.dataset.anaaTab; renderAnaaScreen(); return; }

    if (e.target.closest("#tasbeeh-tap")) { state.tasbeehCount = (state.tasbeehCount + 1) % 99; renderAnaaScreen(); return; }
    if (e.target.closest("#tasbeeh-reset")) { state.tasbeehCount = 0; renderAnaaScreen(); return; }

    const labBtn = e.target.closest("[data-lab]");
    if (labBtn) {
      state.labTab = labBtn.dataset.lab;
      $$("[data-lab]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lab === state.labTab)));
      const wP = $("#lab-panel-wordify"), mP = $("#lab-panel-mobrecon");
      if (state.labTab === "wordify") { wP.hidden = false; wP.style.display = "flex"; mP.hidden = true; mP.style.display = "none"; $("#os-gh-link").href = "https://github.com/Abo5/arabic-wordify-go"; }
      else { wP.hidden = true; wP.style.display = "none"; mP.hidden = false; mP.style.display = "flex"; $("#os-gh-link").href = "https://github.com/Abo5/mobrecon-go"; }
      return;
    }

    const mobBtn = e.target.closest("[data-mob-cmd]");
    if (mobBtn) {
      state.mobreconCmd = mobBtn.dataset.mobCmd;
      $$("[data-mob-cmd]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mobCmd === state.mobreconCmd)));
      renderMobreconOut();
      return;
    }

    const fvBtn = e.target.closest("[data-finder-view]");
    if (fvBtn) { setFinderView(fvBtn.dataset.finderView); return; }

    const cmdRepo = e.target.closest("[data-cmd-repo]");
    if (cmdRepo) { closeCmdPalette(false); openDrawer(cmdRepo.dataset.cmdRepo); return; }
    const cmdOs = e.target.closest("[data-cmd-os]");
    if (cmdOs) { closeCmdPalette(false); launchOsApp(cmdOs.dataset.cmdOs); return; }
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
  initKeynoteMotion();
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

  webglStage = createLiquidTitaniumStage($("#webgl-stage"));
  observatory = createObservatory({
    canvas: $("#observatory-canvas"),
    repos: state.repos,
    langColors: LANG_COLORS,
    getState: () => state,
    onHoverRepo: (repo) => updateObservatoryReadout(repo),
    onSelectRepo: (name) => openDrawer(name)
  });

  updateRiyadhClock();
  setInterval(updateRiyadhClock, 30000);

  applyLanguage(savedLang, false);
  initEvents();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
