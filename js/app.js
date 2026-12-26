/* ==========================================================================
   PORTFOLIO v3 INTERACTIVE ENGINE — Abo5 (Abdullah Saleh)
   Showreel Hero, 4 Playable Exhibits, Dual Dev Atelier, ⌘K Palette, Archive
   ========================================================================== */

import {
  PROFILE,
  LANG_COLORS,
  FLAGSHIPS,
  PACKAGES,
  REPOSITORIES,
  TIMELINE
} from "./data.js";
import { I18N } from "./i18n.js";
import { wordifyArabic } from "./wordify.js";

const DOMAIN_ORDER = ["all", "ai", "systems", "mobile", "security", "libraries", "web"];
const COMPACT_LIMIT = 10;

const REEL_CHAPTERS = [
  {
    id: "overview",
    num: "01",
    img: "assets/cinema-hero.webp",
    code: "RIYADH · 24.71°N · 134 REPOS",
    ar: { name: "النظرة الشاملة", sub: "الرياض · هندسة شاملة", eyebrow: "مهندس برمجيات متكامل · أنظمة وذكاء اصطناعي" },
    en: { name: "Overview", sub: "Riyadh · Polyglot Systems", eyebrow: "Polyglot Software Engineer · Systems, AI & Security" }
  },
  {
    id: "traceo",
    num: "02",
    img: "assets/cinema-traceo.webp",
    code: "TRACEO · BO-07 GROUNDING GATE",
    ar: { name: "Traceo · ذكاء موثّق", sub: "التحقق الحتمي للاختبارات", eyebrow: "مشروع محوري · «النموذج يقترح، والنظام يتحقق»" },
    en: { name: "Traceo · Grounded AI", sub: "Deterministic API QA", eyebrow: "Flagship · 'The model proposes, the system verifies'" }
  },
  {
    id: "pi",
    num: "03",
    img: "assets/cinema-pi.webp",
    code: "RUST AXUM · GO E2E RELAY · IOS",
    ar: { name: "Raspberry Pi · Rust", sub: "تحكّم مشفّر دون سحابة", eyebrow: "مشروع محوري · خدمة Rust + وسيط Go عديم المعرفة" },
    en: { name: "Raspberry Pi · Rust", sub: "Zero-Knowledge Remote RDP", eyebrow: "Flagship · Rust Daemon + Zero-Knowledge Go Relay" }
  },
  {
    id: "anaa",
    num: "04",
    img: "assets/cinema-mobile.webp",
    code: "ANAA IOS · 129 TESTS · WCAG PASS",
    ar: { name: "آناء · iOS أحادي اللون", sub: "أذكار ومواقيت بلا إنترنت", eyebrow: "مشروع محوري · بلا حساب، بلا تتبع، بلا شبكة" },
    en: { name: "Anaa · Monochrome iOS", sub: "Offline Prayer & Adhkar", eyebrow: "Flagship · Offline-first iOS + Native Swift Widgets" }
  }
];

const TRACEO_STEPS = {
  ingest: {
    ar: "1. استيعاب OpenAPI",
    en: "1. OpenAPI Ingest",
    lines: [
      { cls: "sim-accent", text: "$ traceo discover --spec openapi.yaml --har traffic.har" },
      { cls: "sim-dim", text: "[discovery] indexed 18 verified endpoints from OpenAPI 3.1" },
      { cls: "sim-ok", text: "  ✓ POST /v1/auth/token      (schema: AuthRequest → 200 JWT)" },
      { cls: "sim-ok", text: "  ✓ GET  /v1/orders/{id}     (params: id:uuid, auth: Bearer)" },
      { cls: "sim-dim", text: "[grounding] canonical endpoint registry locked (SHA-256)" }
    ]
  },
  gate: {
    ar: "2. بوابة التحقق BO-07",
    en: "2. BO-07 Gate",
    lines: [
      { cls: "sim-accent", text: "[BO-07] verifying 2 LLM-proposed test cases against inventory..." },
      { cls: "sim-ok", text: "  ✓ PASS  TC-104  POST /v1/auth/token   → verified in spec" },
      { cls: "sim-block", text: "  ✕ BLOCK TC-105  GET  /v1/users/ghost  → FABRICATED ENDPOINT" },
      { cls: "sim-dim", text: "[invariant] zero fabricated identifiers enforced before execution" }
    ]
  },
  matrix: {
    ar: "3. مصفوفة التتبع",
    en: "3. Traceability",
    lines: [
      { cls: "sim-accent", text: "$ traceo export --format audit-bundle --airgapped" },
      { cls: "sim-ok", text: "  REQ-AUTH-04  →  TC-104  →  HTTP 200 (42ms)  [EVIDENCE SIGNED]" },
      { cls: "sim-ok", text: "  REQ-ORD-11   →  TC-109  →  HTTP 403 (19ms)  [RBAC VERIFIED]" },
      { cls: "sim-dim", text: "[output] contractual traceability matrix saved → audit_v2.json" }
    ]
  }
};

const PI_MODES = {
  telemetry: {
    label: "telemetry",
    lines: [
      { cls: "sim-accent", text: "daemon: raspberry-pi-tool (Rust axum/tokio)" },
      { cls: "sim-ok", text: "  CPU: 11.4% (4-core ARM64)   TEMP: 44.2°C   RAM: 14.2 MB" },
      { cls: "sim-dim", text: "  UPTIME: 29d 14h 08m         NET: 1.8 Mbps E2E encrypted" }
    ]
  },
  relay: {
    label: "e2e relay",
    lines: [
      { cls: "sim-accent", text: "relay: Go gorilla/websocket (Zero-Knowledge Broker)" },
      { cls: "sim-ok", text: "  KEY EXCHANGE: X25519 local phone ↔ Pi (cloud holds 0 keys)" },
      { cls: "sim-dim", text: "  LATENCY: 22ms RTT           MULTI-TENANT: isolated tunnel" }
    ]
  },
  systemd: {
    label: "systemd",
    lines: [
      { cls: "sim-accent", text: "$ ./install.sh && systemctl --user status raspberry-agent" },
      { cls: "sim-ok", text: "  ● raspberry-agent.service — active (running · auto-boot)" },
      { cls: "sim-dim", text: "  Pairing key generated once; survives terminal close & reboot" }
    ]
  },
  rdp: {
    label: "rdp stream",
    lines: [
      { cls: "sim-accent", text: "client: Expo SDK 57 + Swift iOS Remote Desktop" },
      { cls: "sim-ok", text: "  VIDEO: 60fps delta frames   INPUT: pointer + keyboard active" },
      { cls: "sim-dim", text: "  ALLOW-LISTED ACTIONS: reboot, service-restart, tail-logs" }
    ]
  }
};

const ODYSSEUS_MODULES = [
  { id: "fiber", pkg: "cmd/server", tag: "Fiber v2", ar: "خادم HTTP عالي الأداء بـ Go 1.26 وFiber v2 يدير التوجيه والملفات والواجهات المدمجة.", en: "High-throughput Go 1.26 Fiber v2 server handling routing, middleware, and embedded web UI." },
  { id: "agent", pkg: "internal/agent", tag: "Autonomous", ar: "محرك الوكيل المستقل لتخطيط المهام وتنفيذ الأدوات المتسلسلة مع ضبط السياق.", en: "Autonomous agent loop planning multi-step tasks and orchestrating tool invocations." },
  { id: "mcp", pkg: "internal/mcp", tag: "Protocol", ar: "تكامل كامل مع Model Context Protocol (MCP) لربط مصادر وأدوات خارجية بمعيار موحد.", en: "Native Model Context Protocol (MCP) integration connecting standardized external tools." },
  { id: "ollama", pkg: "internal/ollama", tag: "Local LLM", ar: "اتصال مباشر بنماذج Ollama المحلية لتشغيل استدلال الذكاء الاصطناعي بخصوصية تامة.", en: "Direct local inference integration with Ollama models for private, self-hosted AI." },
  { id: "chroma", pkg: "internal/chroma", tag: "Vector DB", ar: "تخزين وبحث دلالي متجهي عبر ChromaDB لاسترجاع المعرفة والذاكرة طويلة المدى.", en: "Semantic vector memory backed by ChromaDB for grounded long-term recall." },
  { id: "auth", pkg: "internal/totp", tag: "JWT + 2FA", ar: "طبقة أمان JWT v5 وتشفير x/crypto وتحقق ثنائي TOTP مدمج لحماية مساحة العمل.", en: "Hardened JWT v5 authentication, x/crypto hashing, and built-in TOTP two-factor security." },
  { id: "db", pkg: "internal/db", tag: "Pure SQLite", ar: "قاعدة بيانات SQLite نقية بـ Go (modernc.org/sqlite) بدون الحاجة لـ CGo.", en: "Zero-CGo pure-Go SQLite persistence (`modernc.org/sqlite`) for single-binary deploys." },
  { id: "workspace", pkg: "internal/scheduler", tag: "Mail·Tasks", ar: "وحدات التقويم والبريد والملاحظات والمهام والجدولة التلقائية في منصة واحدة.", en: "Unified calendar, email, notes, tasks, and background scheduler modules." }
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
    { cls: "sim-ok", text: "  [apis]   extracted 14 REST endpoints & 2 hardcoded staging URLs" },
    { cls: "sim-dim", text: "  [frida]  SSL pinning hook attached cleanly on USB device" }
  ],
  ipa: [
    { cls: "sim-accent", text: "$ go run . target-ios.ipa" },
    { cls: "sim-ok", text: "  [ipa]    parsed Info.plist & entitlements (App Groups detected)" },
    { cls: "sim-ok", text: "  [checks] ATS exceptions & URL schemes audited → report.md" },
    { cls: "sim-dim", text: "  [done]   completed static scan in 0.48s" }
  ]
};

const state = {
  lang: "ar",
  theme: "dark",
  reelIdx: 0,
  traceoStep: "gate",
  piMode: "telemetry",
  anaaTab: "dhikr",
  tasbeehCount: 7,
  odysseusMod: "agent",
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

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2500);
}

async function copyText(text, msg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(msg || t().toasts.copied);
  } catch {
    showToast(text);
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
}

function applyLanguage(lang, announce = false) {
  state.lang = lang === "en" ? "en" : "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  try { localStorage.setItem("abo5_lang", state.lang); } catch {}

  const dict = t();
  document.title = dict.pageTitle;
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.pageDesc);

  $$(".lang-switch__btn").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
  applyTheme(state.theme);

  const cmdLabel = $("#cmd-trigger-label");
  if (cmdLabel) cmdLabel.textContent = state.lang === "ar" ? "بحث سريع" : "Quick Search";
  const cmdInput = $("#cmd-input");
  if (cmdInput) {
    cmdInput.placeholder =
      state.lang === "ar"
        ? "ابحث عن مشروع أو إجراء (مثال: traceo، rust، ثيم، بريد)..."
        : "Jump to a repo or action (e.g. traceo, rust, theme, email)...";
  }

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

  renderLanguageSpectrum();
  renderReelBar();
  updateReelStage(state.reelIdx, false);
  renderExhibits();
  renderPackages();
  renderMobreconOut();
  renderArchiveTabs();
  renderLanguageFilterOptions();
  renderArchiveList();
  renderAboutPrinciples();
  renderTimeline();
  updateWordifyPreview();

  if (state.activeRepoName) renderDrawerContent(state.activeRepoName);
  if (announce) showToast(dict.toasts.langSwitched);
}

/* ---- 01. Cinema Showreel Hero ---- */
function renderLanguageSpectrum() {
  const bar = $("#lang-spectrum");
  const legend = $("#lang-legend");
  if (!bar || !legend) return;
  bar.innerHTML = PROFILE.languageSpectrum
    .map((s) => `<span class="lang-spectrum__seg" style="width:${s.pct}%;background-color:${s.color}"></span>`)
    .join("");
  legend.innerHTML = PROFILE.languageSpectrum
    .slice(0, 5)
    .map((s) => `<span class="lang-legend__item"><span class="lang-dot" style="background-color:${s.color}"></span><span class="ltr-inline">${escapeHtml(s.name)}</span></span>`)
    .join("");
}

function renderReelBar() {
  const bar = $("#reel-bar");
  if (!bar) return;
  bar.innerHTML = REEL_CHAPTERS.map((ch, idx) => {
    const copy = ch[state.lang];
    return `
      <button type="button" class="reel-chapter" data-reel="${idx}" aria-pressed="${state.reelIdx === idx}">
        <span class="reel-chapter__num">${ch.num}</span>
        <span class="reel-chapter__name">${escapeHtml(copy.name)}</span>
        <span class="reel-chapter__sub">${escapeHtml(copy.sub)}</span>
      </button>
    `;
  }).join("");
}

function updateReelStage(idx, animate = true) {
  state.reelIdx = idx;
  const ch = REEL_CHAPTERS[idx];
  const img = $("#hero-stage-img");
  const eyebrow = $("#hero-eyebrow");
  const code = $("#hero-reel-code");
  if (eyebrow) eyebrow.textContent = ch[state.lang].eyebrow;
  if (code) code.textContent = ch.code;
  if (img && img.getAttribute("src") !== ch.img) {
    if (animate) img.classList.add("is-swapping");
    img.src = ch.img;
    setTimeout(() => img.classList.remove("is-swapping"), 220);
  }
  $$(".reel-chapter").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(Number(btn.dataset.reel) === idx));
  });
}

/* ---- 02. Four Playable Studio Exhibits ---- */
function renderSimLines(lines) {
  return lines.map((l) => `<div class="${l.cls}">${escapeHtml(l.text)}</div>`).join("");
}

function renderAnaaScreenHtml() {
  const isAr = state.lang === "ar";
  if (state.anaaTab === "prayer") {
    return `
      <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:#9ba1ae">
        <span>${isAr ? "الرياض" : "Riyadh"}</span>
        <span class="mono ltr-inline">OFFLINE</span>
      </div>
      <div>
        <div style="font-size:1.35rem;font-weight:700;color:#f5f4f0">${isAr ? "المغرب" : "Maghrib"}</div>
        <div class="mono" style="font-size:2rem;font-weight:600;color:#f5f4f0">05:14</div>
        <div style="font-size:0.76rem;color:#9ba1ae;margin-top:4px">${isAr ? "العشاء 06:44 · الفجر 05:18" : "Isha 06:44 · Fajr 05:18"}</div>
      </div>
      <div style="font-size:0.78rem;color:#a6acb8;border-top:1px solid #23262f;padding-top:10px">«آناءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ»</div>
    `;
  }
  if (state.anaaTab === "widget") {
    return `
      <div style="font-family:var(--font-mono);font-size:0.72rem;color:#e58352">AnaaWidgets · SwiftKit</div>
      <div style="padding:12px;border-radius:14px;background:#14161b;border:1px solid #262933;display:flex;flex-direction:column;gap:6px">
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#f5f4f0">
          <span>${isAr ? "اختبارات آلية" : "Automated Tests"}</span>
          <span class="mono" style="color:#4cc38a">129/129</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#f5f4f0">
          <span>JS ↔ Swift Contract</span>
          <span class="mono" style="color:#4cc38a">PASS</span>
        </div>
        <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:#f5f4f0">
          <span>WCAG &amp; Arabic Gate</span>
          <span class="mono" style="color:#4cc38a">PASS</span>
        </div>
      </div>
      <div style="font-size:0.74rem;color:#9ba1ae">${isAr ? "لقطات App Group مشتركة بلا اتصال شبكي" : "Shared App Group snapshots · Zero network"}</div>
    `;
  }
  // Interactive Tasbeeh Dhikr Screen
  const phrase = state.tasbeehCount < 33 ? "سبحان الله" : state.tasbeehCount < 66 ? "الحمد لله" : "الله أكبر";
  const stepInCycle = (state.tasbeehCount % 33) || (state.tasbeehCount > 0 ? 33 : 0);
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.74rem;color:#9ba1ae">
      <span>${isAr ? "الذِكر التفاعلي" : "Interactive Dhikr"}</span>
      <button type="button" id="tasbeeh-reset" style="font-size:0.72rem;color:#e58352">${isAr ? "تصفير" : "Reset"}</button>
    </div>
    <div style="text-align:center">
      <div style="font-size:1.1rem;font-weight:700;color:#f5f4f0;margin-bottom:10px">${phrase}</div>
      <button type="button" class="tasbeeh-btn" id="tasbeeh-tap">
        <span class="sr-only">${isAr ? "زيادة عداد الذكر " : "Increment dhikr count "}</span>
        <span class="tasbeeh-num">${stepInCycle}</span>
        <span class="mono" style="font-size:0.7rem;color:#9ba1ae">/ 33</span>
      </button>
    </div>
    <div style="text-align:center;font-size:0.72rem;color:#8e94a2">${isAr ? "انقر الدائرة للتسبيح — تجربة من تطبيق آناء" : "Tap ring to count — interactive Anaa specimen"}</div>
  `;
}

function renderExhibits() {
  const stack = $("#exhibits-stack");
  if (!stack) return;
  const dict = t();
  const isAr = state.lang === "ar";
  const [traceo, pi, anaa, odysseus] = FLAGSHIPS;
  const activeMod = ODYSSEUS_MODULES.find((m) => m.id === state.odysseusMod) || ODYSSEUS_MODULES[0];

  stack.innerHTML = `
    <!-- EXHIBIT 01: TRACEO + INTERACTIVE BO-07 GROUNDING GATE -->
    <article class="exhibit">
      <div class="exhibit__stage">
        <div class="cinema-frame">
          <picture>
            <source type="image/webp" srcset="assets/cinema-traceo-sm.webp 720w, assets/cinema-traceo.webp 1280w" sizes="(max-width: 979px) 100vw, 52vw">
            <img src="assets/cinema-traceo.jpg" alt="${escapeHtml(isAr ? "مكتب هندسي سينمائي بعدسات معايرة بصرية ومخططات لتمثيل التحقق الحتمي في Traceo" : "Cinema optical calibration instruments and blueprints representing Traceo deterministic verification")}" width="1280" height="720" loading="lazy" decoding="async">
          </picture>
        </div>
        <div class="sim-panel">
          <div class="sim-tabs" role="group" aria-label="Traceo pipeline steps">
            ${Object.entries(TRACEO_STEPS)
              .map(
                ([key, step]) =>
                  `<button type="button" class="sim-tab" data-traceo-step="${key}" aria-pressed="${state.traceoStep === key}">${escapeHtml(step[state.lang])}</button>`
              )
              .join("")}
          </div>
          <div class="sim-output" id="traceo-sim-out" tabindex="0" role="region" aria-label="Traceo verification output">
            ${renderSimLines(TRACEO_STEPS[state.traceoStep].lines)}
          </div>
        </div>
      </div>

      <div class="exhibit__info">
        <div class="exhibit__meta">
          <span class="exhibit__num">01</span><span>·</span><span>${escapeHtml(traceo[state.lang].category)}</span><span>·</span><span class="mono">2026</span>
        </div>
        <h3 class="exhibit__title">${escapeHtml(traceo.name)}</h3>
        <p class="exhibit__desc">${escapeHtml(traceo[state.lang].tagline)}</p>
        <div class="exhibit__tags">
          ${traceo.stack.map((s) => `<span class="meta-tag ltr-inline">${escapeHtml(s)}</span>`).join("")}
        </div>
        <div class="exhibit__actions">
          <button type="button" class="btn btn--primary" data-inspect-repo="traceo">
            <span>${escapeHtml(dict.flagship.inspectBtn)}</span>${ICONS.arrowEnd}
          </button>
          <a class="btn btn--secondary" href="${escapeHtml(traceo.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(dict.flagship.repoBtn)}</span>${ICONS.external}
          </a>
        </div>
      </div>
    </article>

    <!-- EXHIBIT 02: RASPBERRY PI MONITOR + LIVE DAEMON CONSOLE -->
    <article class="exhibit exhibit--flip">
      <div class="exhibit__stage">
        <div class="cinema-frame">
          <picture>
            <source type="image/webp" srcset="assets/cinema-pi-sm.webp 720w, assets/cinema-pi.webp 1280w" sizes="(max-width: 979px) 100vw, 52vw">
            <img src="assets/cinema-pi.jpg" alt="${escapeHtml(isAr ? "تصوير ماكرو سينمائي لجهاز حوسبة مصغّر بألمنيوم داكن وحواف ناعمة ومؤشر دافئ" : "Leica macro cinema photo of a matte-graphite curved edge-compute unit with warm amber indicator slit")}" width="1280" height="720" loading="lazy" decoding="async">
          </picture>
        </div>
        <div class="sim-panel">
          <div class="sim-tabs" role="group" aria-label="Raspberry Pi daemon console">
            ${Object.entries(PI_MODES)
              .map(
                ([key, m]) =>
                  `<button type="button" class="sim-tab ltr-inline" data-pi-mode="${key}" aria-pressed="${state.piMode === key}">${escapeHtml(m.label)}</button>`
              )
              .join("")}
          </div>
          <div class="sim-output" id="pi-sim-out" tabindex="0" role="region" aria-label="Raspberry Pi daemon telemetry">
            ${renderSimLines(PI_MODES[state.piMode].lines)}
          </div>
        </div>
      </div>

      <div class="exhibit__info">
        <div class="exhibit__meta">
          <span class="exhibit__num">02</span><span>·</span><span>${escapeHtml(pi[state.lang].category)}</span><span>·</span><span class="mono">2026</span>
        </div>
        <h3 class="exhibit__title">${escapeHtml(pi.name)}</h3>
        <p class="exhibit__desc">${escapeHtml(pi[state.lang].tagline)}</p>
        <div class="exhibit__tags">
          ${pi.stack.map((s) => `<span class="meta-tag ltr-inline">${escapeHtml(s)}</span>`).join("")}
        </div>
        <div class="exhibit__actions">
          <button type="button" class="btn btn--primary" data-inspect-repo="raspberry-pi-monitor">
            <span>${escapeHtml(dict.flagship.inspectBtn)}</span>${ICONS.arrowEnd}
          </button>
          <a class="btn btn--secondary" href="${escapeHtml(pi.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(dict.flagship.repoBtn)}</span>${ICONS.external}
          </a>
        </div>
      </div>
    </article>

    <!-- EXHIBIT 03: ANAA iOS + PLAYABLE MONOCHROME iPHONE PROTOTYPE -->
    <article class="exhibit">
      <div class="exhibit__stage">
        <div class="anaa-stage">
          <div class="iphone-shell" aria-label="${isAr ? "نموذج آيفون تفاعلي لتطبيق آناء" : "Playable Anaa monochrome iPhone prototype"}">
            <div class="iphone-notch" aria-hidden="true"></div>
            <div class="iphone-screen" id="anaa-screen">${renderAnaaScreenHtml()}</div>
            <div class="iphone-nav" role="group" aria-label="Anaa screens">
              <button type="button" data-anaa-tab="dhikr" aria-pressed="${state.anaaTab === "dhikr"}">${isAr ? "الأذكار" : "Dhikr"}</button>
              <button type="button" data-anaa-tab="prayer" aria-pressed="${state.anaaTab === "prayer"}">${isAr ? "المواقيت" : "Prayer"}</button>
              <button type="button" data-anaa-tab="widget" aria-pressed="${state.anaaTab === "widget"}">${isAr ? "الويدجت" : "Widget"}</button>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px;justify-content:space-between">
            <div class="cinema-frame" style="aspect-ratio:4/3">
              <picture>
                <source type="image/webp" srcset="assets/cinema-mobile-sm.webp 720w, assets/cinema-mobile.webp 1280w" sizes="(max-width: 979px) 100vw, 28vw">
                <img src="assets/cinema-mobile.jpg" alt="${escapeHtml(isAr ? "هاتف ذكي أسود مطفي على حجر ترافرتين منحني بإضاءة معمارية ناعمة يمثل سكون تطبيق آناء" : "Matte obsidian smartphone on sculpted curved travertine stone representing Anaa minimalist iOS craft")}" width="1280" height="720" loading="lazy" decoding="async">
              </picture>
            </div>
            <div class="mod-detail">
              <span class="mono" style="font-size:0.74rem;color:var(--brand-primary)">ZERO NETWORK · ZERO ANALYTICS</span>
              <span style="font-size:0.84rem;color:var(--text-secondary)">${isAr ? "129 اختباراً آلياً + اختبار عقدي يفك لقطات JS عبر هياكل Swift WidgetKit الأصلية." : "129 passing tests + cross-language JS↔Swift WidgetKit snapshot contract."}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="exhibit__info">
        <div class="exhibit__meta">
          <span class="exhibit__num">03</span><span>·</span><span>${escapeHtml(anaa[state.lang].category)}</span><span>·</span><span class="mono">2026</span>
        </div>
        <h3 class="exhibit__title">${escapeHtml(anaa.name)}</h3>
        <p class="exhibit__desc">${escapeHtml(anaa[state.lang].tagline)}</p>
        <div class="exhibit__tags">
          ${anaa.stack.map((s) => `<span class="meta-tag ltr-inline">${escapeHtml(s)}</span>`).join("")}
        </div>
        <div class="exhibit__actions">
          <button type="button" class="btn btn--primary" data-inspect-repo="Anaa-app">
            <span>${escapeHtml(dict.flagship.inspectBtn)}</span>${ICONS.arrowEnd}
          </button>
          <a class="btn btn--secondary" href="${escapeHtml(anaa.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(dict.flagship.repoBtn)}</span>${ICONS.external}
          </a>
        </div>
      </div>
    </article>

    <!-- EXHIBIT 04: ODYSSEUS GO INTERACTIVE MODULE MAP -->
    <article class="exhibit exhibit--flip">
      <div class="exhibit__stage">
        <div class="sim-panel" style="padding:20px;gap:16px">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:0.78rem;color:var(--text-muted)">
            <span class="mono ltr-inline">github.com/Abo5/odysseus-go</span>
            <span class="meta-tag meta-tag--accent ltr-inline">21 GO PACKAGES</span>
          </div>
          <div class="module-grid" role="group" aria-label="Odysseus Go internal modules">
            ${ODYSSEUS_MODULES.map(
              (m) => `
              <button type="button" class="mod-pill" data-odysseus-mod="${m.id}" aria-pressed="${state.odysseusMod === m.id}">
                <span class="mod-pill__pkg ltr-inline">${escapeHtml(m.tag)}</span>
                <span class="mod-pill__tag ltr-inline mono">${escapeHtml(m.pkg)}</span>
              </button>
            `
            ).join("")}
          </div>
          <div class="mod-detail" id="odysseus-mod-detail" aria-live="polite">
            <span class="mono ltr-inline" style="font-size:0.78rem;color:var(--brand-primary)">${escapeHtml(activeMod.pkg)} · ${escapeHtml(activeMod.tag)}</span>
            <p style="font-size:0.88rem;color:var(--text-secondary)">${escapeHtml(activeMod[state.lang])}</p>
          </div>
        </div>
      </div>

      <div class="exhibit__info">
        <div class="exhibit__meta">
          <span class="exhibit__num">04</span><span>·</span><span>${escapeHtml(odysseus[state.lang].category)}</span><span>·</span><span class="mono">2026</span>
        </div>
        <h3 class="exhibit__title">${escapeHtml(odysseus.name)}</h3>
        <p class="exhibit__desc">${escapeHtml(odysseus[state.lang].tagline)}</p>
        <div class="exhibit__tags">
          ${odysseus.stack.map((s) => `<span class="meta-tag ltr-inline">${escapeHtml(s)}</span>`).join("")}
        </div>
        <div class="exhibit__actions">
          <button type="button" class="btn btn--primary" data-inspect-repo="odysseus-go">
            <span>${escapeHtml(dict.flagship.inspectBtn)}</span>${ICONS.arrowEnd}
          </button>
          <a class="btn btn--secondary" href="${escapeHtml(odysseus.url)}" target="_blank" rel="noopener noreferrer">
            <span>${escapeHtml(dict.flagship.repoBtn)}</span>${ICONS.external}
          </a>
        </div>
      </div>
    </article>
  `;
}

/* ---- 03. Dual Developer Atelier & Packages ---- */
function renderMobreconOut() {
  const el = $("#mobrecon-out");
  if (!el) return;
  el.innerHTML = renderSimLines(MOBRECON_OUTPUTS[state.mobreconCmd]);
  const desc = $("#mobrecon-desc");
  if (desc) {
    desc.textContent =
      state.lang === "ar"
        ? "مكتوبة بالمكتبة القياسية لـ Go فقط لتحليل ملفات Android APK وiOS IPA وفك AXML وتشغيل Frida. اختر أمراً لمعاينة مخرجاته."
        : "Pure Go standard-library mobile security toolkit parsing APK/IPA/AXML and orchestrating Frida. Select a command to inspect output.";
  }
}

function renderPackages() {
  const list = $("#pkg-ledger");
  if (!list) return;
  const dict = t();
  list.innerHTML = PACKAGES.map((pkg) => {
    const color = LANG_COLORS[pkg.lang] || "#828896";
    return `
      <article class="pkg-row">
        <div>
          <div style="display:flex;align-items:center;gap:8px">
            <a class="pkg-row__name ltr-inline" href="${escapeHtml(pkg.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pkg.name)}</a>
            <span class="meta-tag ltr-inline"><span class="lang-dot" style="background-color:${color}"></span>${escapeHtml(pkg.lang)}</span>
          </div>
          <p class="pkg-row__desc">${escapeHtml(pkg[state.lang])}</p>
        </div>
        <div class="pkg-install">
          <code class="pkg-install__code" tabindex="0">${escapeHtml(pkg.install)}</code>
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
    if (copyBtn) {
      copyBtn.disabled = false;
      copyBtn.dataset.copyValue = res.text;
    }
  } else {
    output.textContent = "—";
    errEl.textContent = t().oss[res.errorKey];
    errEl.classList.add("is-visible");
    input.setAttribute("aria-invalid", "true");
    if (copyBtn) {
      copyBtn.disabled = true;
      copyBtn.dataset.copyValue = "";
    }
  }
}

/* ---- 04. Repository Archive ---- */
function getFilteredRepos() {
  const q = state.query.trim().toLowerCase();
  const filtered = state.repos.filter((repo) => {
    if (state.domain !== "all" && repo.domain !== state.domain) return false;
    if (state.languageFilter !== "all" && repo.lang !== state.languageFilter) return false;
    if (!q) return true;
    return [repo.name, repo.lang, ...(repo.langs || []), repo.ar, repo.en, repo.domain]
      .join(" ")
      .toLowerCase()
      .includes(q);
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
  for (const dom of DOMAIN_ORDER) {
    counts[dom] = dom === "all" ? state.repos.length : state.repos.filter((r) => r.domain === dom).length;
  }
  tablist.innerHTML = DOMAIN_ORDER.map((dom) => {
    const selected = state.domain === dom;
    return `
      <button type="button" role="tab" class="filter-tab" id="tab-${dom}" data-domain="${dom}" aria-selected="${selected}" tabindex="${selected ? "0" : "-1"}">
        <span>${escapeHtml(dict.archive.tabs[dom])}</span>
        <span class="filter-tab__count num-tabular">${counts[dom]}</span>
      </button>
    `;
  }).join("");
}

function renderLanguageFilterOptions() {
  const select = $("#archive-lang");
  if (!select) return;
  const unique = Array.from(new Set(state.repos.map((r) => r.lang).filter(Boolean))).sort();
  select.innerHTML =
    `<option value="all">${escapeHtml(t().archive.langAll)}</option>` +
    unique.map((l) => `<option value="${escapeHtml(l)}" ${l === state.languageFilter ? "selected" : ""}>${escapeHtml(l)}</option>`).join("");
}

function renderArchiveList() {
  const list = $("#repo-ledger");
  const statusEl = $("#archive-count");
  const toggleBtn = $("#archive-toggle-all");
  const alertSlot = $("#archive-sync-alert");
  if (!list || !statusEl) return;
  const dict = t();

  if (alertSlot) {
    alertSlot.innerHTML =
      state.syncState === "error"
        ? `<div class="alert-banner alert-banner--error" role="alert"><div style="flex:1">${escapeHtml(dict.archive.syncError)}</div><button type="button" class="btn btn--sm btn--secondary" id="retry-sync-btn">${escapeHtml(dict.archive.retryBtn)}</button></div>`
        : "";
  }

  if (state.syncState === "loading") {
    list.innerHTML = Array.from({ length: 6 })
      .map(() => `<div class="repo-row" aria-hidden="true"><div class="skeleton" style="height:18px;width:60%"></div><div class="skeleton" style="height:18px;width:90%"></div></div>`)
      .join("");
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  const filtered = getFilteredRepos();
  const visible = state.showAllRepos ? filtered : filtered.slice(0, COMPACT_LIMIT);
  statusEl.textContent = `${dict.archive.showing} ${visible.length} ${dict.archive.of} ${filtered.length} ${dict.archive.reposUnit}`;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="state-panel" role="status">
        <h3>${escapeHtml(dict.archive.emptyTitle)}</h3>
        <p style="font-size:var(--text-body-sm)">${escapeHtml(dict.archive.emptyDesc)}</p>
        <button type="button" class="btn btn--secondary" id="reset-archive-btn">${escapeHtml(dict.archive.resetFilters)}</button>
      </div>
    `;
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  list.innerHTML = visible
    .map((repo) => {
      const color = LANG_COLORS[repo.lang] || "#828896";
      const domLbl = dict.archive.tabs[repo.domain] || repo.domain;
      return `
        <div class="repo-row" role="button" tabindex="0" data-inspect-repo="${escapeHtml(repo.name)}">
          <span class="repo-row__year num-tabular">${escapeHtml(repo.pushedAt.slice(0, 7))}</span>
          <div>
            <span class="repo-row__name ltr-inline">${escapeHtml(repo.name)}</span>
            <span class="repo-row__cat">${escapeHtml(domLbl)}${repo.stars > 0 ? ` · ★ ${repo.stars}` : ""}</span>
          </div>
          <p class="repo-row__summary">${escapeHtml(repo[state.lang] || repo.en)}</p>
          <span class="repo-row__lang ltr-inline"><span class="lang-dot" style="background-color:${color}"></span><span>${escapeHtml(repo.lang)}</span></span>
          <span class="repo-row__action"><span>${escapeHtml(dict.archive.detailsAction)}</span>${ICONS.arrowEnd}</span>
        </div>
      `;
    })
    .join("");

  if (toggleBtn) {
    if (filtered.length > COMPACT_LIMIT) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = state.showAllRepos ? dict.archive.showLess : `${dict.archive.showMore} (${filtered.length})`;
    } else {
      toggleBtn.hidden = true;
    }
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
    const resp = await fetch(`https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=updated`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: ctrl.signal
    });
    clearTimeout(timer);
    if (!resp.ok) throw new Error("HTTP error");
    const live = await resp.json();
    const map = new Map(live.map((r) => [r.name.toLowerCase(), r]));
    state.repos = state.repos.map((r) => {
      const m = map.get(r.name.toLowerCase());
      return m ? { ...r, stars: m.stargazers_count ?? r.stars, pushedAt: m.pushed_at ? m.pushed_at.slice(0, 10) : r.pushedAt } : r;
    });
    state.syncState = "success";
    showToast(t().toasts.syncSuccess);
  } catch {
    state.syncState = "error";
  } finally {
    if (btn) { btn.disabled = false; btn.classList.remove("is-loading"); }
    renderArchiveList();
  }
}

/* ---- 05. About & Timeline ---- */
function renderAboutPrinciples() {
  const el = $("#about-principles");
  if (!el) return;
  el.innerHTML = t().about.principles
    .map(
      (p) => `
      <div class="principle-row">
        <span class="mono" style="font-size:0.78rem;color:var(--brand-primary);font-weight:600">${p.k}</span>
        <div>
          <h3 style="font-size:0.96rem;margin-bottom:3px">${escapeHtml(p.title)}</h3>
          <p style="font-size:var(--text-body-sm);color:var(--text-muted)">${escapeHtml(p.desc)}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function renderTimeline() {
  const el = $("#timeline");
  if (!el) return;
  el.innerHTML = TIMELINE.map(
    (item) => `
    <article class="timeline-item">
      <span class="timeline-item__period num-tabular">${escapeHtml(item.period)}</span>
      <h3 style="font-size:1rem">${escapeHtml(item[state.lang].title)}</h3>
      <p style="font-size:var(--text-body-sm)">${escapeHtml(item[state.lang].desc)}</p>
    </article>
  `
  ).join("");
}

/* ---- Drawers & Command Palette (⌘K) ---- */
function getFocusables(root) {
  return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root);
}

function trapFocus(container, e) {
  if (e.key !== "Tab") return;
  const list = getFocusables(container);
  if (!list.length) return;
  const first = list[0];
  const last = list[list.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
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
    <div>
      <div class="drawer-section-title">${escapeHtml(dict.drawer.overview)}</div>
      <p style="line-height:1.8">${escapeHtml(overview)}</p>
    </div>
    <div class="drawer-kv-grid">
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.language)}</div><div class="drawer-kv__v ltr-inline">${escapeHtml(primaryLang)}</div></div>
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.updated)}</div><div class="drawer-kv__v num-tabular">${escapeHtml(updated)}</div></div>
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.domain)}</div><div class="drawer-kv__v">${escapeHtml(domLbl)}</div></div>
      <div class="drawer-kv"><div class="drawer-kv__k">${escapeHtml(dict.drawer.stars)}</div><div class="drawer-kv__v num-tabular">★ ${stars}</div></div>
    </div>
    ${highlights?.length ? `<div><div class="drawer-section-title">${escapeHtml(dict.drawer.highlights)}</div><ul class="drawer-bullets">${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ul></div>` : ""}
    <div>
      <div class="drawer-section-title">${escapeHtml(dict.drawer.architecture)}</div>
      <div class="exhibit__tags">${langs.map((l) => `<span class="meta-tag ltr-inline">${escapeHtml(l)}</span>`).join("")}</div>
    </div>
    <div>
      <div class="drawer-section-title">${escapeHtml(dict.drawer.cloneLabel)}</div>
      <div class="clone-box">
        <code tabindex="0">${escapeHtml(cloneCmd)}</code>
        <button type="button" class="btn btn--sm btn--secondary" data-copy="${escapeHtml(cloneCmd)}">${ICONS.copy}<span>${escapeHtml(dict.drawer.copyClone)}</span></button>
      </div>
    </div>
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

function closeMobileMenu(restoreFocus = true) {
  const drawer = $("#mobile-nav-drawer");
  if (!drawer?.classList.contains("is-open")) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  $("#mobile-nav-backdrop").classList.remove("is-open");
  document.body.classList.remove("is-locked");
  $("#mobile-menu-open")?.setAttribute("aria-expanded", "false");
  if (restoreFocus) state.lastFocusedEl?.focus?.();
}

/* Command Palette */
function renderCommandItems(query = "") {
  const list = $("#cmd-list");
  if (!list) return;
  const isAr = state.lang === "ar";
  const q = query.trim().toLowerCase();

  const actions = [
    { type: "action", id: "toggle-theme", title: isAr ? "تبديل الوضع الداكن / الفاتح" : "Toggle Dark / Light Theme", meta: "Theme" },
    { type: "action", id: "toggle-lang", title: isAr ? "التبديل إلى اللغة الإنجليزية (EN)" : "Switch to Arabic (AR)", meta: "Language" },
    { type: "action", id: "copy-email", title: isAr ? "نسخ البريد الإلكتروني المباشر" : "Copy Direct Email Address", meta: PROFILE.email },
    { type: "nav", href: "#work", title: isAr ? "الانتقال إلى الأعمال المحورية التفاعلية" : "Jump to Interactive Exhibits", meta: "#work" },
    { type: "nav", href: "#open-source", title: isAr ? "الانتقال إلى مختبر arabic-wordify-go" : "Jump to arabic-wordify-go Lab", meta: "#open-source" }
  ];

  const repoItems = state.repos.map((r) => ({
    type: "repo",
    repo: r.name,
    title: r.name,
    meta: `${r.lang} · ${r.pushedAt.slice(0, 7)}`,
    search: `${r.name} ${r.lang} ${r.ar} ${r.en}`.toLowerCase()
  }));

  const matches = [
    ...actions.filter((a) => !q || `${a.title} ${a.meta}`.toLowerCase().includes(q)),
    ...repoItems.filter((r) => !q || r.search.includes(q)).slice(0, q ? 12 : 6)
  ];

  list.innerHTML = matches.length
    ? matches
        .map((m) => {
          if (m.type === "repo") {
            return `<button type="button" class="cmd-item" data-cmd-repo="${escapeHtml(m.repo)}"><span class="mono ltr-inline" style="font-weight:600">${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`;
          }
          if (m.type === "nav") {
            return `<button type="button" class="cmd-item" data-cmd-nav="${escapeHtml(m.href)}"><span>${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`;
          }
          return `<button type="button" class="cmd-item" data-cmd-action="${escapeHtml(m.id)}"><span>${escapeHtml(m.title)}</span><span class="cmd-item__meta ltr-inline">${escapeHtml(m.meta)}</span></button>`;
        })
        .join("")
    : `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:0.88rem">${isAr ? "لا توجد نتائج مطابقة" : "No matching commands or repositories"}</div>`;
}

function openCmdPalette(triggerEl) {
  state.lastFocusedEl = triggerEl || document.activeElement;
  const modal = $("#cmd-modal");
  const input = $("#cmd-input");
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  $("#cmd-backdrop").classList.add("is-open");
  document.body.classList.add("is-locked");
  if (input) input.value = "";
  renderCommandItems("");
  input?.focus();
}

function closeCmdPalette(restoreFocus = true) {
  const modal = $("#cmd-modal");
  if (!modal?.classList.contains("is-open")) return;
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  $("#cmd-backdrop").classList.remove("is-open");
  document.body.classList.remove("is-locked");
  if (restoreFocus) state.lastFocusedEl?.focus?.();
}

/* ---- Contact Form ---- */
function buildBriefText() {
  const name = $("#contact-name").value.trim();
  const email = $("#contact-email").value.trim();
  const typeSelect = $("#contact-type");
  const typeText = typeSelect.options[typeSelect.selectedIndex]?.textContent || "";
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

  if (msg) {
    el.setAttribute("aria-invalid", "true");
    err.textContent = msg;
    err.classList.add("is-visible");
    return false;
  }
  el.removeAttribute("aria-invalid");
  err.textContent = "";
  err.classList.remove("is-visible");
  return true;
}

function initContactForm() {
  const form = $("#contact-form");
  const submitBtn = $("#contact-submit");
  const copyBtn = $("#contact-copy-brief");
  const feedback = $("#contact-feedback");
  const countEl = $("#contact-msg-count");
  if (!form) return;
  const fields = ["contact-name", "contact-email", "contact-message"];

  fields.forEach((id) => {
    const input = $(`#${id}`);
    input?.addEventListener("blur", () => {
      if (input.value.trim().length > 0 || state.contactSubmitted) validateContactField(id);
    });
    input?.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateContactField(id);
      if (id === "contact-message" && countEl) countEl.textContent = `${input.value.length} / 1000`;
    });
  });

  copyBtn?.addEventListener("click", () => {
    state.contactSubmitted = true;
    if (!fields.map(validateContactField).every(Boolean)) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    copyText(buildBriefText());
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (submitBtn.classList.contains("is-loading")) return;
    state.contactSubmitted = true;
    if (!fields.map(validateContactField).every(Boolean)) {
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    submitBtn.classList.add("is-loading");
    submitBtn.disabled = true;
    const subject = state.lang === "ar" ? `طلب تعاون هندسي — ${$("#contact-name").value.trim()}` : `Engineering Inquiry — ${$("#contact-name").value.trim()}`;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBriefText())}`;
    setTimeout(() => {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;
      feedback.innerHTML = `<div class="alert-banner alert-banner--success" role="status"><div><strong>${escapeHtml(t().contact.successTitle)}</strong><p style="margin-top:4px">${escapeHtml(t().contact.successBody)}</p></div></div>`;
      window.location.href = mailto;
    }, 220);
  });
}

/* ---- Events ---- */
function initEvents() {
  $$(".lang-switch__btn").forEach((b) =>
    b.addEventListener("click", () => {
      if (b.dataset.lang !== state.lang) applyLanguage(b.dataset.lang, true);
    })
  );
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

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if ($("#cmd-modal").classList.contains("is-open")) closeCmdPalette(true);
      else openCmdPalette();
      return;
    }
    if (e.key === "Escape") {
      closeCmdPalette(true);
      closeDrawer();
      closeMobileMenu(true);
      return;
    }
    if ($("#cmd-modal")?.classList.contains("is-open")) trapFocus($("#cmd-modal"), e);
    else if ($("#detail-drawer")?.classList.contains("is-open")) trapFocus($("#detail-drawer"), e);
    else if ($("#mobile-nav-drawer")?.classList.contains("is-open")) trapFocus($("#mobile-nav-drawer"), e);
  });

  // Delegated interactive handlers
  document.addEventListener("click", (e) => {
    const reelBtn = e.target.closest("[data-reel]");
    if (reelBtn) { updateReelStage(Number(reelBtn.dataset.reel), true); return; }

    const traceoBtn = e.target.closest("[data-traceo-step]");
    if (traceoBtn) {
      state.traceoStep = traceoBtn.dataset.traceoStep;
      $$("[data-traceo-step]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.traceoStep === state.traceoStep)));
      const out = $("#traceo-sim-out");
      if (out) out.innerHTML = renderSimLines(TRACEO_STEPS[state.traceoStep].lines);
      return;
    }

    const piBtn = e.target.closest("[data-pi-mode]");
    if (piBtn) {
      state.piMode = piBtn.dataset.piMode;
      $$("[data-pi-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.piMode === state.piMode)));
      const out = $("#pi-sim-out");
      if (out) out.innerHTML = renderSimLines(PI_MODES[state.piMode].lines);
      return;
    }

    const anaaBtn = e.target.closest("[data-anaa-tab]");
    if (anaaBtn) {
      state.anaaTab = anaaBtn.dataset.anaaTab;
      $$("[data-anaa-tab]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.anaaTab === state.anaaTab)));
      const screen = $("#anaa-screen");
      if (screen) screen.innerHTML = renderAnaaScreenHtml();
      return;
    }

    if (e.target.closest("#tasbeeh-tap")) {
      state.tasbeehCount = (state.tasbeehCount + 1) % 99;
      const screen = $("#anaa-screen");
      if (screen) screen.innerHTML = renderAnaaScreenHtml();
      return;
    }

    if (e.target.closest("#tasbeeh-reset")) {
      state.tasbeehCount = 0;
      const screen = $("#anaa-screen");
      if (screen) screen.innerHTML = renderAnaaScreenHtml();
      return;
    }

    const modBtn = e.target.closest("[data-odysseus-mod]");
    if (modBtn) {
      state.odysseusMod = modBtn.dataset.odysseusMod;
      $$("[data-odysseus-mod]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.odysseusMod === state.odysseusMod)));
      const m = ODYSSEUS_MODULES.find((x) => x.id === state.odysseusMod);
      const det = $("#odysseus-mod-detail");
      if (m && det) {
        det.innerHTML = `<span class="mono ltr-inline" style="font-size:0.78rem;color:var(--brand-primary)">${escapeHtml(m.pkg)} · ${escapeHtml(m.tag)}</span><p style="font-size:0.88rem;color:var(--text-secondary)">${escapeHtml(m[state.lang])}</p>`;
      }
      return;
    }

    const labBtn = e.target.closest("[data-lab]");
    if (labBtn) {
      state.labTab = labBtn.dataset.lab;
      $$("[data-lab]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lab === state.labTab)));
      const wP = $("#lab-panel-wordify");
      const mP = $("#lab-panel-mobrecon");
      const link = $("#lab-repo-link");
      if (state.labTab === "wordify") {
        wP.hidden = false; wP.style.display = "flex";
        mP.hidden = true; mP.style.display = "none";
        if (link) link.href = "https://github.com/Abo5/arabic-wordify-go";
      } else {
        wP.hidden = true; wP.style.display = "none";
        mP.hidden = false; mP.style.display = "flex";
        if (link) link.href = "https://github.com/Abo5/mobrecon-go";
      }
      return;
    }

    const mobBtn = e.target.closest("[data-mob-cmd]");
    if (mobBtn) {
      state.mobreconCmd = mobBtn.dataset.mobCmd;
      $$("[data-mob-cmd]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mobCmd === state.mobreconCmd)));
      renderMobreconOut();
      return;
    }

    // Command Palette Actions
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
      const s = $("#archive-search"); if (s) s.value = "";
      const c = $("#archive-search-clear"); if (c) c.hidden = true;
      const so = $("#archive-sort"); if (so) so.value = "newest";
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

  const tabsContainer = $("#archive-tabs");
  tabsContainer?.addEventListener("click", (e) => {
    const tab = e.target.closest(".filter-tab");
    if (!tab) return;
    state.domain = tab.dataset.domain;
    state.showAllRepos = false;
    renderArchiveTabs(); renderArchiveList();
  });

  const searchInput = $("#archive-search");
  const clearBtn = $("#archive-search-clear");
  let sTimer = null;
  searchInput?.addEventListener("input", () => {
    if (clearBtn) clearBtn.hidden = searchInput.value.length === 0;
    clearTimeout(sTimer);
    sTimer = setTimeout(() => { state.query = searchInput.value; state.showAllRepos = false; renderArchiveList(); }, 150);
  });
  clearBtn?.addEventListener("click", () => {
    searchInput.value = ""; clearBtn.hidden = true; state.query = ""; renderArchiveList(); searchInput.focus();
  });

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

  // Scroll Elevation & Active Section Indicator
  const header = $("#site-header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 16);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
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
  applyLanguage(savedLang, false);
  initEvents();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
