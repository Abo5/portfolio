/* ==========================================================================
   PORTFOLIO APPLICATION CONTROLLER — Abo5 (Abdullah Saleh)
   Modular ES6, accessible focus management, RTL/LTR sync, GitHub API sync
   ========================================================================== */

import {
  PROFILE,
  LANG_COLORS,
  FLAGSHIPS,
  DUO_FLAGSHIPS,
  PACKAGES,
  REPOSITORIES,
  CAPABILITIES,
  TIMELINE
} from "./data.js";
import { I18N } from "./i18n.js";
import { wordifyArabic } from "./wordify.js";

const DOMAIN_ORDER = ["all", "ai", "systems", "mobile", "security", "libraries", "web"];
const COMPACT_LIMIT = 10;

const state = {
  lang: "ar",
  theme: "dark",
  domain: "all",
  languageFilter: "all",
  sort: "newest",
  query: "",
  showAllRepos: false,
  repos: REPOSITORIES.map((r) => ({ ...r })),
  syncState: "idle", // idle | loading | error | success
  activeRepoName: null,
  lastFocusedEl: null,
  contactSubmitted: false
};

/* ---- Crisp Unified SVG Icon Helpers (1.5px Stroke Standard) ---- */
const ICONS = {
  arrowEnd: `<svg class="btn__icon icon-directional" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 10h11m-4.5-4.5L15.5 10 11 14.5"/></svg>`,
  external: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.5 4.5h4v4M15.5 4.5l-6.5 6.5M14.5 11.5v3a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1h3"/></svg>`,
  copy: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M13 7V5.5A1.5 1.5 0 0 0 11.5 4h-6A1.5 1.5 0 0 0 4 5.5v6A1.5 1.5 0 0 0 5.5 13H7"/></svg>`,
  check: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8"/></svg>`,
  star: `<svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m10 2.5 2.3 4.7 5.2.75-3.75 3.65.9 5.15L10 14.3l-4.65 2.45.9-5.15L2.5 7.95l5.2-.75L10 2.5Z"/></svg>`,
  sun: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="10" r="3.5"/><path d="M10 2.2v1.6M10 16.2v1.6M3.8 10H2.2M17.8 10h-1.6M4.9 4.9 6 6M14 14l1.1 1.1M15.1 4.9 14 6M6 14l-1.1 1.1"/></svg>`,
  moon: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16.5 12.2A6.8 6.8 0 0 1 7.8 3.5a6.8 6.8 0 1 0 8.7 8.7Z"/></svg>`,
  close: `<svg class="btn__icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 5 10 10M15 5 5 15"/></svg>`
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function t() {
  return I18N[state.lang];
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---- Toast Notification ---- */
let toastTimer = null;
function showToast(message) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2600);
}

/* ---- Clipboard Helper ---- */
async function copyText(text, toastMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(toastMessage || t().toasts.copied);
    return true;
  } catch {
    showToast(text);
    return false;
  }
}

/* ---- Theme Management ---- */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("abo5_theme", theme);
  } catch { /* ignore */ }

  const btn = $("#theme-toggle");
  if (btn) {
    const isDark = theme === "dark";
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", isDark ? t().themeToLight : t().themeToDark);
    btn.setAttribute("title", isDark ? t().themeToLight : t().themeToDark);
  }
}

/* ---- Language & RTL/LTR Management ---- */
function applyLanguage(lang, announce = false) {
  state.lang = lang === "en" ? "en" : "ar";
  const isAr = state.lang === "ar";
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr ? "rtl" : "ltr";

  try {
    localStorage.setItem("abo5_lang", state.lang);
  } catch { /* ignore */ }

  const dict = t();
  document.title = dict.pageTitle;
  const metaDesc = $('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", dict.pageDesc);

  // Sync segmented buttons
  $$(".lang-switch__btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
  });

  // Update theme toggle accessible label
  applyTheme(state.theme);

  // Static data-i18n attributes
  $$("[data-i18n]").forEach((el) => {
    const path = el.dataset.i18n.split(".");
    let val = dict;
    for (const key of path) {
      val = val?.[key];
    }
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  $$("[data-i18n-placeholder]").forEach((el) => {
    const path = el.dataset.i18nPlaceholder.split(".");
    let val = dict;
    for (const key of path) val = val?.[key];
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });

  $$("[data-i18n-aria]").forEach((el) => {
    const path = el.dataset.i18nAria.split(".");
    let val = dict;
    for (const key of path) val = val?.[key];
    if (typeof val === "string") el.setAttribute("aria-label", val);
  });

  renderLanguageSpectrum();
  renderFlagships();
  renderPackages();
  renderArchiveTabs();
  renderLanguageFilterOptions();
  renderArchiveList();
  renderCapabilities();
  renderAboutPrinciples();
  renderTimeline();
  updateWordifyPreview();

  if (state.activeRepoName) {
    renderDrawerContent(state.activeRepoName);
  }

  if (announce) {
    showToast(dict.toasts.langSwitched);
  }
}

/* ---- Render Hero Language Spectrum ---- */
function renderLanguageSpectrum() {
  const bar = $("#lang-spectrum");
  const legend = $("#lang-legend");
  if (!bar || !legend) return;

  bar.innerHTML = PROFILE.languageSpectrum
    .map(
      (s) =>
        `<span class="lang-spectrum__seg" style="width:${s.pct}%;background-color:${s.color}" title="${escapeHtml(s.name)} (${s.pct}%)"></span>`
    )
    .join("");

  legend.innerHTML = PROFILE.languageSpectrum
    .slice(0, 6)
    .map(
      (s) =>
        `<span class="lang-legend__item"><span class="lang-dot" style="background-color:${s.color}"></span><span class="ltr-inline">${escapeHtml(s.name)}</span></span>`
    )
    .join("");
}

/* ---- Render Flagship Case Studies ---- */
function renderFlagships() {
  const container = $("#flagship-list");
  if (!container) return;
  const dict = t();
  const isAr = state.lang === "ar";

  const mainSpreads = FLAGSHIPS.map((item, idx) => {
    const copy = item[state.lang];
    const reverseClass = idx % 2 === 1 ? "flagship-spread--reverse" : "";

    let visualHtml = "";
    if (item.visualType === "photo") {
      const alt = isAr ? item.imageAltAr : item.imageAltEn;
      visualHtml = `
        <div class="flagship-spread__photo">
          <picture>
            <source type="image/webp" srcset="${item.imageBase}-640.webp 640w, ${item.imageBase}.webp 1280w" sizes="(max-width: 959px) 100vw, 55vw">
            <img src="${item.imageBase}.jpg" alt="${escapeHtml(alt)}" width="1280" height="720" loading="lazy" decoding="async">
          </picture>
        </div>
      `;
    } else if (item.visualType === "anaa") {
      visualHtml = `
        <div class="arch-stage">
          <div class="arch-stage__top">
            <span class="ltr-inline">Anaa · iOS + AnaaWidgets (Swift)</span>
            <span class="ltr-inline">129 TESTS · WCAG PASS</span>
          </div>
          <div class="anaa-specimen">
            <div class="anaa-device" aria-label="${isAr ? "نموذج واجهة تطبيق آناء أحادي اللون" : "Anaa strictly monochrome iOS widget preview"}">
              <div class="anaa-device__top">
                <span>الرياض</span>
                <span class="ltr-inline">OFFLINE</span>
              </div>
              <div class="anaa-device__main">
                <span class="anaa-device__prayer">المغرب</span>
                <span class="anaa-device__time num-tabular">05:14</span>
              </div>
              <p class="anaa-device__verse">«آناءَ اللَّيْلِ وَأَطْرَافَ النَّهَارِ»</p>
            </div>
            <div class="anaa-principles">
              <div class="anaa-principle">
                <div class="anaa-principle__k">01 / ZERO NETWORK</div>
                <div class="anaa-principle__v">${isAr ? "بلا حسابات ولا تحليلات ولا اتصال شبكي في المسار الحرج" : "No accounts, no analytics, zero network on the critical path"}</div>
              </div>
              <div class="anaa-principle">
                <div class="anaa-principle__k">02 / CONTRACT VERIFIED</div>
                <div class="anaa-principle__v">${isAr ? "اختبار عقدي يطابق لقطات JS مع هياكل Swift WidgetKit الأصلية" : "Cross-language test decodes JS snapshots directly via native Swift structs"}</div>
              </div>
              <div class="anaa-principle">
                <div class="anaa-principle__k">03 / ARABIC CONTENT GATE</div>
                <div class="anaa-principle__v">${isAr ? "بوابة تحقق آلية للنص العربي وتدقيق وصول WCAG ضمن npm run verify" : "Automated Arabic content verification & WCAG audit in npm run verify"}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (item.visualType === "architecture") {
      visualHtml = `
        <div class="arch-stage">
          <div class="arch-stage__top">
            <span class="ltr-inline">github.com/Abo5/odysseus-go</span>
            <span class="ltr-inline">21 INTERNAL PACKAGES</span>
          </div>
          <div class="arch-diagram">
            ${item.archNodes
              .map(
                (n, i) => `
              ${i > 0 ? '<div class="arch-connector" aria-hidden="true"></div>' : ""}
              <div class="arch-node ${n.highlight ? "arch-node--highlight" : ""}">
                <div>
                  <div class="arch-node__title ltr-inline">${escapeHtml(n.title)}</div>
                  <div class="arch-node__sub">${escapeHtml(isAr ? n.subAr : n.subEn)}</div>
                </div>
                <span class="meta-tag ltr-inline">0${i + 1}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `;
    }

    return `
      <article class="flagship-spread ${reverseClass}">
        <div class="flagship-spread__visual">${visualHtml}</div>
        <div class="flagship-spread__content">
          <div class="flagship-meta">
            <span class="flagship-meta__num">${item.number}</span>
            <span>/</span>
            <span>${escapeHtml(copy.category)}</span>
            <span>·</span>
            <span class="num-tabular">${item.year}</span>
          </div>
          <h3 class="flagship-title">${escapeHtml(item.name)}</h3>
          <p class="flagship-tagline">${escapeHtml(copy.tagline)}</p>
          <dl class="flagship-specs">
            <div>
              <dt class="spec-item__label">${escapeHtml(dict.flagship.specRole)}</dt>
              <dd class="spec-item__value">${escapeHtml(copy.archSummary)}</dd>
            </div>
            <div>
              <dt class="spec-item__label">${escapeHtml(dict.flagship.specHighlight)}</dt>
              <dd class="spec-item__value">${escapeHtml(copy.proofSummary)}</dd>
            </div>
          </dl>
          <div class="flagship-tags">
            ${item.stack.map((tech) => `<span class="meta-tag ltr-inline">${escapeHtml(tech)}</span>`).join("")}
          </div>
          <div class="flagship-actions">
            <button type="button" class="btn btn--primary" data-inspect-repo="${escapeHtml(item.repo)}">
              <span>${escapeHtml(dict.flagship.inspectBtn)}</span>
              ${ICONS.arrowEnd}
            </button>
            <a class="btn btn--secondary" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(dict.flagship.repoBtn)}</span>
              ${ICONS.external}
            </a>
          </div>
        </div>
      </article>
    `;
  });

  const duoHtml = `
    <div class="flagship-duo">
      ${DUO_FLAGSHIPS.map((item) => {
        const copy = item[state.lang];
        return `
          <article class="duo-feature">
            <div class="flagship-spread__content">
              <div class="flagship-meta">
                <span class="flagship-meta__num">${item.number}</span>
                <span>/</span>
                <span>${escapeHtml(copy.category)}</span>
                <span>·</span>
                <span class="num-tabular">${item.year}</span>
              </div>
              <h3 class="flagship-title">${escapeHtml(copy.title)}</h3>
              <p class="flagship-tagline">${escapeHtml(copy.summary)}</p>
              <div class="cli-snippet" tabindex="0" role="region" aria-label="${escapeHtml(item.name)} CLI">
                ${item.cli
                  .map(
                    (line) =>
                      `<div class="${line.type === "cmd" ? "cli-snippet__cmd" : "cli-snippet__dim"}">${escapeHtml(line.text)}</div>`
                  )
                  .join("")}
              </div>
              <div class="flagship-tags">
                ${item.stack.map((tech) => `<span class="meta-tag ltr-inline">${escapeHtml(tech)}</span>`).join("")}
              </div>
            </div>
            <div class="flagship-actions">
              <button type="button" class="btn btn--secondary" data-inspect-repo="${escapeHtml(item.repo)}">
                <span>${escapeHtml(dict.flagship.inspectBtn)}</span>
                ${ICONS.arrowEnd}
              </button>
              <a class="btn btn--ghost" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
                <span>${escapeHtml(dict.flagship.repoBtn)}</span>
                ${ICONS.external}
              </a>
            </div>
          </article>
        `;
      }).join("")}
    </div>
  `;

  container.innerHTML = mainSpreads.join("") + duoHtml;
}

/* ---- Render Open-Source Packages Ledger ---- */
function renderPackages() {
  const list = $("#pkg-ledger");
  if (!list) return;
  const dict = t();

  list.innerHTML = PACKAGES.map((pkg) => {
    const color = LANG_COLORS[pkg.lang] || "#8F8A80";
    return `
      <article class="pkg-row">
        <div>
          <div class="pkg-row__name-line">
            <a class="pkg-row__name ltr-inline" href="${escapeHtml(pkg.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pkg.name)}</a>
            <span class="meta-tag ltr-inline"><span class="lang-dot" style="background-color:${color}"></span>${escapeHtml(pkg.lang)}</span>
          </div>
          <p class="pkg-row__desc">${escapeHtml(pkg[state.lang])}</p>
        </div>
        <div class="pkg-install">
          <code class="pkg-install__code" tabindex="0">${escapeHtml(pkg.install)}</code>
          <button type="button" class="btn btn--sm btn--ghost" data-copy="${escapeHtml(pkg.install)}" aria-label="${escapeHtml(dict.oss.copyCmd)}: ${escapeHtml(pkg.install)}">
            ${ICONS.copy}
          </button>
        </div>
      </article>
    `;
  }).join("");
}

/* ---- Live Arabic-Wordify Playground ---- */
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

/* ---- Repository Archive Filtering & Rendering ---- */
function getFilteredRepos() {
  const q = state.query.trim().toLowerCase();
  const filtered = state.repos.filter((repo) => {
    if (state.domain !== "all" && repo.domain !== state.domain) return false;
    if (state.languageFilter !== "all" && repo.lang !== state.languageFilter) return false;
    if (!q) return true;
    const haystack = [
      repo.name,
      repo.lang,
      ...(repo.langs || []),
      repo.ar,
      repo.en,
      repo.domain
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  filtered.sort((a, b) => {
    if (state.sort === "stars") {
      return (b.stars - a.stars) || b.pushedAt.localeCompare(a.pushedAt);
    }
    if (state.sort === "name") {
      return a.name.localeCompare(b.name);
    }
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
    counts[dom] =
      dom === "all"
        ? state.repos.length
        : state.repos.filter((r) => r.domain === dom).length;
  }

  tablist.innerHTML = DOMAIN_ORDER.map((dom) => {
    const selected = state.domain === dom;
    return `
      <button
        type="button"
        role="tab"
        class="filter-tab"
        id="tab-${dom}"
        data-domain="${dom}"
        aria-selected="${selected}"
        tabindex="${selected ? "0" : "-1"}"
      >
        <span>${escapeHtml(dict.archive.tabs[dom])}</span>
        <span class="filter-tab__count num-tabular">${counts[dom]}</span>
      </button>
    `;
  }).join("");
}

function renderLanguageFilterOptions() {
  const select = $("#archive-lang");
  if (!select) return;
  const current = state.languageFilter;
  const uniqueLangs = Array.from(new Set(state.repos.map((r) => r.lang).filter(Boolean))).sort();

  select.innerHTML =
    `<option value="all">${escapeHtml(t().archive.langAll)}</option>` +
    uniqueLangs
      .map(
        (lang) =>
          `<option value="${escapeHtml(lang)}" ${lang === current ? "selected" : ""}>${escapeHtml(lang)}</option>`
      )
      .join("");
}

function renderArchiveList() {
  const list = $("#repo-ledger");
  const statusEl = $("#archive-count");
  const toggleBtn = $("#archive-toggle-all");
  const alertSlot = $("#archive-sync-alert");
  if (!list || !statusEl) return;
  const dict = t();

  if (alertSlot) {
    if (state.syncState === "error") {
      alertSlot.innerHTML = `
        <div class="alert-banner alert-banner--error" role="alert">
          <div style="flex:1">${escapeHtml(dict.archive.syncError)}</div>
          <button type="button" class="btn btn--sm btn--secondary" id="retry-sync-btn">${escapeHtml(dict.archive.retryBtn)}</button>
        </div>
      `;
    } else {
      alertSlot.innerHTML = "";
    }
  }

  if (state.syncState === "loading") {
    list.innerHTML = Array.from({ length: 6 })
      .map(
        () => `
      <div class="repo-row" aria-hidden="true">
        <div class="skeleton" style="height:16px;width:54px"></div>
        <div class="skeleton" style="height:20px;width:70%"></div>
        <div class="skeleton" style="height:18px;width:92%"></div>
        <div class="skeleton" style="height:16px;width:72px"></div>
        <div class="skeleton" style="height:16px;width:64px"></div>
      </div>
    `
      )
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
        <h3 class="state-panel__title">${escapeHtml(dict.archive.emptyTitle)}</h3>
        <p class="state-panel__desc">${escapeHtml(dict.archive.emptyDesc)}</p>
        <button type="button" class="btn btn--secondary" id="reset-archive-btn">${escapeHtml(dict.archive.resetFilters)}</button>
      </div>
    `;
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  list.innerHTML = visible
    .map((repo) => {
      const color = LANG_COLORS[repo.lang] || "#8F8A80";
      const domainLabel = dict.archive.tabs[repo.domain] || repo.domain;
      const summary = repo[state.lang] || repo.en || repo.ar;
      return `
        <div
          class="repo-row"
          role="button"
          tabindex="0"
          data-inspect-repo="${escapeHtml(repo.name)}"
        >
          <span class="repo-row__year num-tabular">${escapeHtml(repo.pushedAt.slice(0, 7))}</span>
          <div class="repo-row__title-wrap">
            <span class="repo-row__name ltr-inline">${escapeHtml(repo.name)}</span>
            <span class="repo-row__cat">${escapeHtml(domainLabel)}${repo.stars > 0 ? ` · ★ ${repo.stars}` : ""}</span>
          </div>
          <p class="repo-row__summary">${escapeHtml(summary)}</p>
          <span class="repo-row__lang ltr-inline">
            <span class="lang-dot" style="background-color:${color}"></span>
            <span>${escapeHtml(repo.lang)}</span>
          </span>
          <span class="repo-row__action">
            <span>${escapeHtml(dict.archive.detailsAction)}</span>
            ${ICONS.arrowEnd}
          </span>
        </div>
      `;
    })
    .join("");

  if (toggleBtn) {
    if (filtered.length > COMPACT_LIMIT) {
      toggleBtn.hidden = false;
      toggleBtn.textContent = state.showAllRepos
        ? dict.archive.showLess
        : `${dict.archive.showMore} (${filtered.length})`;
    } else {
      toggleBtn.hidden = true;
    }
  }
}

/* ---- Optional Live GitHub Sync with Graceful Fallback ---- */
async function syncLiveGithub() {
  const btn = $("#archive-sync-btn");
  if (state.syncState === "loading") return;
  state.syncState = "loading";
  if (btn) {
    btn.disabled = true;
    btn.classList.add("is-loading");
  }
  renderArchiveList();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);
    const resp = await fetch(
      `https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=updated`,
      {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal
      }
    );
    clearTimeout(timeoutId);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const liveList = await resp.json();
    const byName = new Map(liveList.map((r) => [r.name.toLowerCase(), r]));

    state.repos = state.repos.map((repo) => {
      const live = byName.get(repo.name.toLowerCase());
      if (!live) return repo;
      return {
        ...repo,
        stars: typeof live.stargazers_count === "number" ? live.stargazers_count : repo.stars,
        pushedAt: live.pushed_at ? live.pushed_at.slice(0, 10) : repo.pushedAt,
        lang: live.language || repo.lang
      };
    });

    state.syncState = "success";
    showToast(t().toasts.syncSuccess);
  } catch {
    state.syncState = "error";
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.classList.remove("is-loading");
    }
    renderArchiveList();
  }
}

/* ---- Capabilities, Principles & Timeline ---- */
function renderCapabilities() {
  const list = $("#capabilities-list");
  if (!list) return;
  list.innerHTML = CAPABILITIES.map((cap) => {
    const copy = cap[state.lang];
    return `
      <article class="capability-row">
        <span class="capability-row__num">${cap.num}</span>
        <h3 class="capability-row__title">${escapeHtml(copy.title)}</h3>
        <p class="capability-row__desc">${escapeHtml(copy.desc)}</p>
        <div class="capability-row__stack">
          ${cap.stack.map((s) => `<span class="meta-tag ltr-inline">${escapeHtml(s)}</span>`).join("")}
        </div>
      </article>
    `;
  }).join("");
}

function renderAboutPrinciples() {
  const el = $("#about-principles");
  if (!el) return;
  el.innerHTML = t()
    .about.principles.map(
      (p) => `
      <div class="principle-row">
        <span class="flagship-meta__num mono" style="font-size:0.75rem">${p.k}</span>
        <div>
          <h3 class="principle-item__title">${escapeHtml(p.title)}</h3>
          <p class="principle-item__desc">${escapeHtml(p.desc)}</p>
        </div>
      </div>
    `
    )
    .join("");
}

function renderTimeline() {
  const el = $("#timeline");
  if (!el) return;
  el.innerHTML = TIMELINE.map((item) => {
    const copy = item[state.lang];
    return `
      <article class="timeline-item">
        <span class="timeline-item__period num-tabular">${escapeHtml(item.period)}</span>
        <h3 class="timeline-item__title">${escapeHtml(copy.title)}</h3>
        <p class="timeline-item__desc">${escapeHtml(copy.desc)}</p>
      </article>
    `;
  }).join("");
}

/* ---- Accessible Focus Trap Utility ---- */
function getFocusableElements(container) {
  return $$(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    container
  );
}

function trapFocusHandler(container, e) {
  if (e.key !== "Tab") return;
  const focusables = getFocusableElements(container);
  if (focusables.length === 0) return;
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

/* ---- Project Detail Drawer ---- */
function renderDrawerContent(repoName) {
  const repo = state.repos.find((r) => r.name === repoName);
  const flagship = FLAGSHIPS.find((f) => f.repo === repoName);
  if (!repo && !flagship) return;

  const dict = t();
  const isAr = state.lang === "ar";
  const titleEl = $("#drawer-title");
  const subEl = $("#drawer-subtitle");
  const bodyEl = $("#drawer-body");
  const linkEl = $("#drawer-github-link");

  const displayName = flagship ? flagship.name : repo.name;
  const url = flagship ? flagship.url : repo.url;
  const domainKey = repo ? repo.domain : flagship.domain;
  const domainLabel = dict.archive.tabs[domainKey] || domainKey;
  const overview = flagship ? flagship[state.lang].tagline : repo[state.lang];
  const highlights = flagship
    ? flagship[state.lang].highlights
    : isAr
      ? repo.highlightsAr
      : repo.highlightsEn;
  const langs = repo ? repo.langs : flagship.stack;
  const primaryLang = repo ? repo.lang : flagship.stack[0];
  const updated = repo ? repo.pushedAt : flagship.year;
  const stars = repo ? repo.stars : 0;
  const cloneCmd = `git clone ${url}.git`;

  titleEl.textContent = displayName;
  subEl.textContent = `${domainLabel} · github.com/Abo5/${repo ? repo.name : flagship.repo}`;
  linkEl.href = url;
  linkEl.innerHTML = `<span>${escapeHtml(dict.drawer.openGithub)}</span> ${ICONS.external}`;

  bodyEl.innerHTML = `
    <div>
      <div class="drawer-section-title">${escapeHtml(dict.drawer.overview)}</div>
      <p style="color:var(--text-secondary);line-height:1.75">${escapeHtml(overview)}</p>
    </div>

    <div class="drawer-kv-grid">
      <div class="drawer-kv">
        <div class="drawer-kv__k">${escapeHtml(dict.drawer.language)}</div>
        <div class="drawer-kv__v ltr-inline">${escapeHtml(primaryLang)}</div>
      </div>
      <div class="drawer-kv">
        <div class="drawer-kv__k">${escapeHtml(dict.drawer.updated)}</div>
        <div class="drawer-kv__v num-tabular">${escapeHtml(updated)}</div>
      </div>
      <div class="drawer-kv">
        <div class="drawer-kv__k">${escapeHtml(dict.drawer.domain)}</div>
        <div class="drawer-kv__v">${escapeHtml(domainLabel)}</div>
      </div>
      <div class="drawer-kv">
        <div class="drawer-kv__k">${escapeHtml(dict.drawer.stars)}</div>
        <div class="drawer-kv__v num-tabular">★ ${stars}</div>
      </div>
    </div>

    ${
      highlights && highlights.length
        ? `
      <div>
        <div class="drawer-section-title">${escapeHtml(dict.drawer.highlights)}</div>
        <ul class="drawer-bullets">
          ${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
      </div>
    `
        : ""
    }

    <div>
      <div class="drawer-section-title">${escapeHtml(dict.drawer.architecture)}</div>
      <div class="flagship-tags">
        ${langs.map((l) => `<span class="meta-tag ltr-inline">${escapeHtml(l)}</span>`).join("")}
      </div>
    </div>

    <div>
      <div class="drawer-section-title">${escapeHtml(dict.drawer.cloneLabel)}</div>
      <div class="clone-box">
        <code>${escapeHtml(cloneCmd)}</code>
        <button type="button" class="btn btn--sm btn--secondary" data-copy="${escapeHtml(cloneCmd)}">
          ${ICONS.copy}
          <span>${escapeHtml(dict.drawer.copyClone)}</span>
        </button>
      </div>
    </div>
  `;
}

function openDrawer(repoName, triggerEl) {
  const drawer = $("#detail-drawer");
  const backdrop = $("#drawer-backdrop");
  if (!drawer || !backdrop) return;

  state.activeRepoName = repoName;
  state.lastFocusedEl = triggerEl || document.activeElement;
  renderDrawerContent(repoName);

  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.classList.add("is-open");
  document.body.classList.add("is-locked");

  const closeBtn = $("#drawer-close");
  if (closeBtn) closeBtn.focus();
}

function closeDrawer() {
  const drawer = $("#detail-drawer");
  const backdrop = $("#drawer-backdrop");
  if (!drawer || !backdrop || !drawer.classList.contains("is-open")) return;

  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.classList.remove("is-open");
  document.body.classList.remove("is-locked");
  state.activeRepoName = null;

  if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

/* ---- Mobile Navigation Drawer ---- */
function openMobileMenu(triggerEl) {
  const drawer = $("#mobile-nav-drawer");
  const backdrop = $("#mobile-nav-backdrop");
  if (!drawer || !backdrop) return;

  state.lastFocusedEl = triggerEl || document.activeElement;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.classList.add("is-open");
  document.body.classList.add("is-locked");
  $("#mobile-menu-open")?.setAttribute("aria-expanded", "true");

  $("#mobile-menu-close")?.focus();
}

function closeMobileMenu(restoreFocus = true) {
  const drawer = $("#mobile-nav-drawer");
  const backdrop = $("#mobile-nav-backdrop");
  if (!drawer || !backdrop || !drawer.classList.contains("is-open")) return;

  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.classList.remove("is-open");
  document.body.classList.remove("is-locked");
  $("#mobile-menu-open")?.setAttribute("aria-expanded", "false");

  if (restoreFocus && state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
    state.lastFocusedEl.focus();
  }
}

/* ---- Accessible Contact Form Validation & Submission ---- */
function buildBriefText() {
  const name = $("#contact-name").value.trim();
  const email = $("#contact-email").value.trim();
  const typeSelect = $("#contact-type");
  const typeText = typeSelect.options[typeSelect.selectedIndex]?.textContent || "";
  const msg = $("#contact-message").value.trim();

  if (state.lang === "ar") {
    return `مرحباً عبدالله،\n\nالاسم: ${name}\nالبريد الإلكتروني: ${email}\nنوع التعاون: ${typeText}\n\nتفاصيل المشروع:\n${msg}`;
  }
  return `Hello Abdullah,\n\nName: ${name}\nEmail: ${email}\nEngagement Type: ${typeText}\n\nProject Details:\n${msg}`;
}

function validateContactField(fieldId) {
  const dict = t().contact;
  const el = $(`#${fieldId}`);
  const err = $(`#${fieldId}-error`);
  if (!el || !err) return true;

  const val = el.value.trim();
  let errorMsg = "";

  if (fieldId === "contact-name" && val.length < 2) {
    errorMsg = dict.errName;
  } else if (
    fieldId === "contact-email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)
  ) {
    errorMsg = dict.errEmail;
  } else if (fieldId === "contact-message" && val.length < 15) {
    errorMsg = dict.errMsg;
  }

  if (errorMsg) {
    el.setAttribute("aria-invalid", "true");
    err.textContent = errorMsg;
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
  const copyBriefBtn = $("#contact-copy-brief");
  const feedback = $("#contact-feedback");
  const msgEl = $("#contact-message");
  const countEl = $("#contact-msg-count");
  if (!form) return;

  const fields = ["contact-name", "contact-email", "contact-message"];
  fields.forEach((id) => {
    const input = $(`#${id}`);
    if (!input) return;
    input.addEventListener("blur", () => {
      if (input.value.trim().length > 0 || state.contactSubmitted) {
        validateContactField(id);
      }
    });
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        validateContactField(id);
      }
      if (id === "contact-message" && countEl) {
        countEl.textContent = `${input.value.length} / 1000`;
      }
    });
  });

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener("click", () => {
      state.contactSubmitted = true;
      const valid = fields.map(validateContactField).every(Boolean);
      if (!valid) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        firstInvalid?.focus();
        return;
      }
      copyText(buildBriefText());
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (submitBtn.classList.contains("is-loading")) return;

    state.contactSubmitted = true;
    const valid = fields.map(validateContactField).every(Boolean);
    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    submitBtn.classList.add("is-loading");
    submitBtn.disabled = true;

    const subject =
      state.lang === "ar"
        ? `طلب تعاون هندسي — ${$("#contact-name").value.trim()}`
        : `Engineering Inquiry — ${$("#contact-name").value.trim()}`;
    const body = buildBriefText();
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      submitBtn.classList.remove("is-loading");
      submitBtn.disabled = false;

      const dict = t().contact;
      feedback.innerHTML = `
        <div class="alert-banner alert-banner--success" role="status">
          <div>
            <strong>${escapeHtml(dict.successTitle)}</strong>
            <p style="margin-top:4px;color:var(--text-secondary)">${escapeHtml(dict.successBody)}</p>
          </div>
        </div>
      `;
      window.location.href = mailto;
    }, 260);
  });
}

/* ---- ScrollSpy & Header Elevation ---- */
function initScrollSpy() {
  const header = $("#site-header");
  const sections = $$("main section[id]");
  const navLinks = $$(".nav-desktop .nav-link, .mobile-nav-drawer__link");

  const onScroll = () => {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const active = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", active);
              if (active) link.setAttribute("aria-current", "true");
              else link.removeAttribute("aria-current");
            });
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}

/* ---- Event Wiring ---- */
function initEvents() {
  // Language toggle
  $$(".lang-switch__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.lang !== state.lang) {
        applyLanguage(btn.dataset.lang, true);
      }
    });
  });

  // Theme toggle
  $("#theme-toggle")?.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  // Mobile Menu
  $("#mobile-menu-open")?.addEventListener("click", (e) => openMobileMenu(e.currentTarget));
  $("#mobile-menu-close")?.addEventListener("click", () => closeMobileMenu(true));
  $("#mobile-nav-backdrop")?.addEventListener("click", () => closeMobileMenu(true));
  $$(".mobile-nav-drawer__link").forEach((link) => {
    link.addEventListener("click", () => closeMobileMenu(false));
  });

  // Detail Drawer
  $("#drawer-close")?.addEventListener("click", closeDrawer);
  $("#drawer-backdrop")?.addEventListener("click", closeDrawer);

  // Global keyboard shortcuts (Escape & Focus Trap)
  document.addEventListener("keydown", (e) => {
    const detailDrawer = $("#detail-drawer");
    const mobileDrawer = $("#mobile-nav-drawer");

    if (e.key === "Escape") {
      if (detailDrawer?.classList.contains("is-open")) closeDrawer();
      if (mobileDrawer?.classList.contains("is-open")) closeMobileMenu(true);
      return;
    }

    if (detailDrawer?.classList.contains("is-open")) {
      trapFocusHandler(detailDrawer, e);
    } else if (mobileDrawer?.classList.contains("is-open")) {
      trapFocusHandler(mobileDrawer, e);
    }
  });

  // Delegated clicks (Inspect Repo, Copy Buttons, Reset Filters, Retry Sync)
  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      e.stopPropagation();
      copyText(copyBtn.dataset.copy);
      return;
    }

    const inspectEl = e.target.closest("[data-inspect-repo]");
    if (inspectEl) {
      openDrawer(inspectEl.dataset.inspectRepo, inspectEl);
      return;
    }

    if (e.target.closest("#reset-archive-btn")) {
      state.domain = "all";
      state.languageFilter = "all";
      state.query = "";
      state.sort = "newest";
      const search = $("#archive-search");
      if (search) search.value = "";
      const clearBtn = $("#archive-search-clear");
      if (clearBtn) clearBtn.hidden = true;
      const sortEl = $("#archive-sort");
      if (sortEl) sortEl.value = "newest";
      renderArchiveTabs();
      renderLanguageFilterOptions();
      renderArchiveList();
      return;
    }

    if (e.target.closest("#retry-sync-btn")) {
      syncLiveGithub();
    }
  });

  // Keyboard activation for repo rows (Enter / Space)
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const row = e.target.closest(".repo-row[data-inspect-repo]");
    if (row) {
      e.preventDefault();
      openDrawer(row.dataset.inspectRepo, row);
    }
  });

  // Archive Domain Tabs + Arrow Key Navigation
  const tabsContainer = $("#archive-tabs");
  if (tabsContainer) {
    tabsContainer.addEventListener("click", (e) => {
      const tab = e.target.closest(".filter-tab");
      if (!tab) return;
      state.domain = tab.dataset.domain;
      state.showAllRepos = false;
      renderArchiveTabs();
      renderArchiveList();
    });

    tabsContainer.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const tabs = $$(".filter-tab", tabsContainer);
      const currentIdx = tabs.indexOf(document.activeElement);
      if (currentIdx === -1) return;
      e.preventDefault();
      const isRtl = document.documentElement.dir === "rtl";
      const delta = (e.key === "ArrowRight" ? 1 : -1) * (isRtl ? -1 : 1);
      const nextIdx = (currentIdx + delta + tabs.length) % tabs.length;
      const nextTab = tabs[nextIdx];
      state.domain = nextTab.dataset.domain;
      state.showAllRepos = false;
      renderArchiveTabs();
      renderArchiveList();
      $(`#tab-${state.domain}`)?.focus();
    });
  }

  // Debounced Search
  const searchInput = $("#archive-search");
  const clearBtn = $("#archive-search-clear");
  let searchTimer = null;
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (clearBtn) clearBtn.hidden = searchInput.value.length === 0;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = searchInput.value;
        state.showAllRepos = false;
        renderArchiveList();
      }, 160);
    });
  }
  clearBtn?.addEventListener("click", () => {
    if (!searchInput) return;
    searchInput.value = "";
    clearBtn.hidden = true;
    state.query = "";
    renderArchiveList();
    searchInput.focus();
  });

  // Language & Sort Filters
  $("#archive-lang")?.addEventListener("change", (e) => {
    state.languageFilter = e.target.value;
    state.showAllRepos = false;
    renderArchiveList();
  });
  $("#archive-sort")?.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderArchiveList();
  });
  $("#archive-toggle-all")?.addEventListener("click", () => {
    state.showAllRepos = !state.showAllRepos;
    renderArchiveList();
  });
  $("#archive-sync-btn")?.addEventListener("click", syncLiveGithub);

  // Wordify Live Playground
  $("#wordify-input")?.addEventListener("input", updateWordifyPreview);
  $("#wordify-currency")?.addEventListener("change", updateWordifyPreview);
  $$(".preset-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const input = $("#wordify-input");
      const curr = $("#wordify-currency");
      if (input) input.value = chip.dataset.val;
      if (curr && chip.dataset.curr) curr.value = chip.dataset.curr;
      updateWordifyPreview();
    });
  });
  $("#wordify-copy")?.addEventListener("click", (e) => {
    const val = e.currentTarget.dataset.copyValue;
    if (val) copyText(val);
  });

  initContactForm();
  initScrollSpy();
}

/* ---- Bootstrap ---- */
function init() {
  let savedTheme = "dark";
  let savedLang = "ar";
  try {
    const storedTheme = localStorage.getItem("abo5_theme");
    if (storedTheme === "light" || storedTheme === "dark") {
      savedTheme = storedTheme;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      savedTheme = "dark"; // Cinematic Obsidian default unless user chooses Light
    }
    const storedLang = localStorage.getItem("abo5_lang");
    if (storedLang === "ar" || storedLang === "en") savedLang = storedLang;
  } catch { /* ignore */ }

  state.theme = savedTheme;
  applyLanguage(savedLang, false);
  initEvents();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
