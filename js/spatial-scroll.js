/* ==========================================================================
   ABO5 SPATIAL 3D (v10) — REVERSIBLE REAL-DEVICE ASSEMBLY SCROLL ENGINE
   100% deterministic bidirectional scroll physics with dt-independent damping:
     Act 0 (Hero): Live 3D Sculpture converges + Headline & 4-Device Dock rise & descend
     Act 1 (Traceo): MacBook Pro Lid + Floating UI Screen + Base Deck snap shut -> descend
     Act 2 (Hardware): iPhone 16 Pro + CNC Cube + Encrypted Signal Bridge unite -> descend
     Act 3 (Anaa): Primary iPhone + Secondary iPhone + Widget fan into Keynote lock -> descend
     Act 4 (Odysseus): 4 Modular Desktop App Panes fly in & lock inside Studio Frame -> descend
     Act 5 (Finale): 4 Interactive Device Cards glide into level alignment above Contact
   Scroll UP anywhere -> every device & layer smoothly unlocks & returns to exact origin!
   ========================================================================== */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p, a, b) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

export function initSpatialScroll({ onScrollNorm } = {}) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("studio-header");
  const dots = Array.from(document.querySelectorAll("[data-scene-dot]"));
  const counter = document.getElementById("chapter-counter");

  const trackIds = ["track-0", "track-1", "track-2", "track-3", "track-4", "track-5"];
  const trackEls = trackIds.map((id) => document.getElementById(id));

  // Act 0 — Hero
  const rig0 = document.getElementById("rig-0");
  const heroCopy = document.getElementById("hero-copy");
  const heroDock = document.getElementById("hero-dock");
  const heroCue = document.getElementById("hero-scroll-cue");

  // Act 1 — Traceo MacBook Pro Assembly
  const rig1 = document.getElementById("rig-1");
  const mbLid = document.getElementById("mb-lid");
  const mbScreenUi = document.getElementById("mb-screen-ui");
  const mbBase = document.getElementById("mb-base");
  const mbSheen = document.getElementById("mb-sheen");
  const mbPill1 = document.getElementById("mb-pill-1");
  const mbPill2 = document.getElementById("mb-pill-2");
  const copy1 = document.getElementById("copy-1");

  // Act 2 — Hardware iPhone + CNC Cube + Encrypted Signal Bridge
  const rig2 = document.getElementById("rig-2");
  const hwPhone = document.getElementById("hw-phone");
  const hwCube = document.getElementById("hw-cube");
  const hwBridge = document.getElementById("hw-bridge");
  const hwToastCard = document.getElementById("hw-toast-card");
  const copy2 = document.getElementById("copy-2");

  // Act 3 — Anaa Twin iPhones + Lock-Screen Widget
  const rig3 = document.getElementById("rig-3");
  const anaaMain = document.getElementById("anaa-phone-main");
  const anaaBack = document.getElementById("anaa-phone-back");
  const anaaWidget = document.getElementById("anaa-widget");
  const copy3 = document.getElementById("copy-3");

  // Act 4 — Odysseus 4-Module Studio Frame Assembly
  const rig4 = document.getElementById("rig-4");
  const odyChrome = document.getElementById("ody-chrome");
  const odySide = document.getElementById("ody-side");
  const odyMain = document.getElementById("ody-main");
  const odyAi = document.getElementById("ody-ai");
  const copy4 = document.getElementById("copy-4");

  // Act 5 — Finale 4-Work Strip
  const finaleCards = Array.from(document.querySelectorAll(".finale-work"));

  let targetY = window.scrollY;
  let smoothY = window.scrollY;
  let rafId = null;
  let lastTs = 0;
  let metrics = [];

  function measure() {
    const vh = Math.max(window.innerHeight, 1);
    metrics = trackEls.map((el) => {
      if (!el) return null;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const height = el.offsetHeight;
      return { el, top, height, span: Math.max(1, height - vh) };
    });
  }

  function prog(idx, y) {
    const m = metrics[idx];
    if (!m) return 0;
    return clamp01((y - m.top) / m.span);
  }

  function applySheen(el, a) {
    if (!el) return;
    const sp = seg(a, 0.72, 1.0);
    const x = -130 + sp * 260;
    const op = sp > 0 && sp < 1 ? Math.sin(sp * Math.PI) * 0.78 : 0;
    el.style.transform = `translate3d(${x.toFixed(1)}%, 0, 0) skewX(-20deg)`;
    el.style.opacity = op.toFixed(3);
  }

  function renderFrame(y) {
    const vw = Math.max(window.innerWidth, 320);
    const vh = Math.max(window.innerHeight, 1);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const norm = clamp01(y / maxScroll);
    const isMobile = vw < 768;
    const dir = document.documentElement.dir === "rtl" ? 1 : -1;

    if (progressBar) progressBar.style.transform = `scaleX(${norm.toFixed(4)})`;
    if (header) header.classList.toggle("is-scrolled", y > 40);
    onScrollNorm?.(norm);

    let activeIdx = 0;
    for (let i = 0; i < metrics.length; i++) {
      const m = metrics[i];
      if (m && y >= m.top - vh * 0.35) activeIdx = i;
    }
    dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === activeIdx));
    if (counter) counter.textContent = `0${activeIdx} / 05`;

    if (reduced) return;

    /* ======================================================================
       ACT 0 — LIVE 3D HERO: CONVERGE & DESCEND TOGETHER
       ====================================================================== */
    const p0 = prog(0, y);
    const a0 = easeOutCubic(seg(p0, 0.0, 0.46));
    const d0 = easeInOutQuart(seg(p0, 0.56, 1.0));
    const inv0 = 1 - a0;

    if (heroDock) {
      heroDock.style.transform = `translate3d(0, ${(14 * inv0).toFixed(1)}px, 0) scale(${(0.97 + a0 * 0.03).toFixed(4)})`;
    }
    if (heroCue) heroCue.style.opacity = clamp01(1 - p0 * 5.0).toFixed(3);
    if (heroCopy) {
      heroCopy.style.transform = `translate3d(0, ${(-14 * a0).toFixed(1)}px, 0)`;
    }
    if (rig0) {
      rig0.style.transform = `translate3d(0, ${(d0 * 135).toFixed(1)}px, 0) scale(${(1 - d0 * 0.12).toFixed(4)})`;
      rig0.style.opacity = (1 - d0 * 0.78).toFixed(3);
      rig0.classList.toggle("is-locked", a0 > 0.90 && d0 < 0.1);
    }

    /* ======================================================================
       ACT 1 — TRACEO: MACBOOK PRO LID + FLOATING UI SCREEN + BASE SNAP SHUT
       ====================================================================== */
    const p1 = prog(1, y);
    const a1 = easeOutCubic(seg(p1, 0.0, 0.44));
    const d1 = easeInOutQuart(seg(p1, 0.66, 1.0));
    const inv1 = 1 - a1;

    if (mbLid) {
      mbLid.style.transform = `translate3d(0, ${(-58 * inv1).toFixed(1)}px, 0) rotateX(${(-28 * inv1).toFixed(2)}deg) scale(${(0.90 + a1 * 0.10).toFixed(4)})`;
    }
    if (mbScreenUi) {
      mbScreenUi.style.transform = `translate3d(0, ${(-44 * inv1).toFixed(1)}px, ${(65 * inv1).toFixed(1)}px) scale(${(0.93 + a1 * 0.07).toFixed(4)})`;
    }
    if (mbBase) {
      mbBase.style.transform = `translate3d(0, ${(68 * inv1).toFixed(1)}px, 0) rotateX(${(46 * inv1).toFixed(2)}deg) scaleX(${(0.86 + a1 * 0.14).toFixed(4)})`;
    }
    if (mbPill1) {
      mbPill1.style.transform = `translate3d(${(-dir * (isMobile ? 28 : 68) * inv1).toFixed(1)}px, ${(-32 * inv1).toFixed(1)}px, 0)`;
    }
    if (mbPill2) {
      mbPill2.style.transform = `translate3d(${(dir * (isMobile ? 28 : 68) * inv1).toFixed(1)}px, ${(32 * inv1).toFixed(1)}px, 0)`;
    }
    applySheen(mbSheen, a1);
    if (copy1) copy1.style.transform = `translate3d(${(dir * 42 * inv1).toFixed(1)}px, ${(20 * inv1).toFixed(1)}px, 0)`;
    if (rig1) {
      rig1.style.transform = `translate3d(0, ${(d1 * 135).toFixed(1)}px, 0) scale(${(1 - d1 * 0.11).toFixed(4)})`;
      rig1.style.opacity = (1 - d1 * 0.76).toFixed(3);
      rig1.classList.toggle("is-locked", a1 > 0.92 && d1 < 0.08);
    }

    /* ======================================================================
       ACT 2 — HARDWARE: IPHONE 16 PRO + CNC CUBE + ENCRYPTED BRIDGE UNITE
       ====================================================================== */
    const p2 = prog(2, y);
    const a2 = easeOutCubic(seg(p2, 0.0, 0.44));
    const d2 = easeInOutQuart(seg(p2, 0.66, 1.0));
    const inv2 = 1 - a2;
    const pairX = (isMobile ? 36 : 92) * inv2 * dir;

    if (hwPhone) {
      hwPhone.style.transform = `translate3d(${pairX.toFixed(1)}px, ${(22 * inv2).toFixed(1)}px, 0) rotateY(${(-14 * dir * inv2).toFixed(2)}deg) rotateZ(${(4 * dir * inv2).toFixed(2)}deg)`;
    }
    if (hwCube) {
      hwCube.style.transform = `translate3d(${(-pairX).toFixed(1)}px, ${(-22 * inv2).toFixed(1)}px, 0) rotateY(${(14 * dir * inv2).toFixed(2)}deg) rotateZ(${(-4 * dir * inv2).toFixed(2)}deg)`;
    }
    if (hwBridge) {
      hwBridge.style.transform = `scaleX(${(0.08 + a2 * 0.92).toFixed(4)})`;
    }
    if (hwToastCard) {
      hwToastCard.style.transform = `translate3d(0, ${(-42 * inv2).toFixed(1)}px, 0) scale(${(0.90 + a2 * 0.10).toFixed(4)})`;
    }
    if (copy2) copy2.style.transform = `translate3d(${(-dir * 42 * inv2).toFixed(1)}px, ${(20 * inv2).toFixed(1)}px, 0)`;
    if (rig2) {
      rig2.style.transform = `translate3d(0, ${(d2 * 135).toFixed(1)}px, 0) scale(${(1 - d2 * 0.11).toFixed(4)})`;
      rig2.style.opacity = (1 - d2 * 0.76).toFixed(3);
      rig2.classList.toggle("is-locked", a2 > 0.92 && d2 < 0.08);
    }

    /* ======================================================================
       ACT 3 — ANAA: TWIN TITANIUM IPHONES + LOCK-SCREEN WIDGET KEYNOTE LOCK
       ====================================================================== */
    const p3 = prog(3, y);
    const a3 = easeOutCubic(seg(p3, 0.0, 0.44));
    const d3 = easeInOutQuart(seg(p3, 0.66, 1.0));
    const inv3 = 1 - a3;

    if (anaaMain) {
      anaaMain.style.transform = `translate3d(0, ${(74 * inv3).toFixed(1)}px, 0) scale(${(0.88 + a3 * 0.12).toFixed(4)})`;
    }
    if (anaaBack) {
      const bx = (isMobile ? -32 : -76) * inv3;
      anaaBack.style.transform = `translate3d(${bx.toFixed(1)}px, ${(-44 * inv3).toFixed(1)}px, 0) rotate(${(-14 * inv3 - 6).toFixed(2)}deg) scale(${(0.84 + a3 * 0.10).toFixed(4)})`;
    }
    if (anaaWidget) {
      const wx = (isMobile ? 28 : 74) * inv3;
      anaaWidget.style.transform = `translate3d(${wx.toFixed(1)}px, ${(-68 * inv3).toFixed(1)}px, 0) scale(${(0.88 + a3 * 0.12).toFixed(4)})`;
    }
    if (copy3) copy3.style.transform = `translate3d(${(dir * 42 * inv3).toFixed(1)}px, ${(20 * inv3).toFixed(1)}px, 0)`;
    if (rig3) {
      rig3.style.transform = `translate3d(0, ${(d3 * 135).toFixed(1)}px, 0) scale(${(1 - d3 * 0.11).toFixed(4)})`;
      rig3.style.opacity = (1 - d3 * 0.76).toFixed(3);
      rig3.classList.toggle("is-locked", a3 > 0.92 && d3 < 0.08);
    }

    /* ======================================================================
       ACT 4 — ODYSSEUS: 4 MODULAR WORKSPACE PANES FLY IN & LOCK INTO FRAME
       ====================================================================== */
    const p4 = prog(4, y);
    const a4 = easeOutCubic(seg(p4, 0.0, 0.44));
    const d4 = easeInOutQuart(seg(p4, 0.66, 1.0));
    const inv4 = 1 - a4;
    const modX = (isMobile ? 34 : 84) * inv4;

    if (odyChrome) odyChrome.style.transform = `translate3d(0, ${(-64 * inv4).toFixed(1)}px, 0)`;
    if (odySide) odySide.style.transform = `translate3d(${(dir * modX).toFixed(1)}px, ${(22 * inv4).toFixed(1)}px, 0)`;
    if (odyMain) odyMain.style.transform = `translate3d(0, ${(68 * inv4).toFixed(1)}px, 0) scale(${(0.92 + a4 * 0.08).toFixed(4)})`;
    if (odyAi) odyAi.style.transform = `translate3d(${(-dir * modX).toFixed(1)}px, ${(-26 * inv4).toFixed(1)}px, 0)`;
    if (copy4) copy4.style.transform = `translate3d(${(-dir * 42 * inv4).toFixed(1)}px, ${(20 * inv4).toFixed(1)}px, 0)`;
    if (rig4) {
      rig4.style.transform = `translate3d(0, ${(d4 * 135).toFixed(1)}px, 0) scale(${(1 - d4 * 0.11).toFixed(4)})`;
      rig4.style.opacity = (1 - d4 * 0.76).toFixed(3);
      rig4.classList.toggle("is-locked", a4 > 0.92 && d4 < 0.08);
    }

    /* ======================================================================
       ACT 5 — FINALE: 4 INTERACTIVE PROJECT CARDS DESCEND INTO LEVEL ROW
       ====================================================================== */
    const mFin = metrics[5];
    if (mFin) {
      const finP = clamp01((y - (mFin.top - vh * 0.85)) / (vh * 0.85));
      const f = easeOutCubic(finP);
      const invF = 1 - f;
      const fY = isMobile ? [-36, -20, -20, -36] : [-78, -44, -44, -78];
      finaleCards.forEach((card, idx) => {
        card.style.transform = `translate3d(0, ${(fY[idx] * invF).toFixed(1)}px, 0) scale(${(0.93 + f * 0.07).toFixed(4)})`;
      });
    }
  }

  function loop(now) {
    rafId = null;
    const dt = lastTs ? Math.min(0.064, Math.max(0.001, (now - lastTs) / 1000)) : 0.016;
    lastTs = now;
    const diff = targetY - smoothY;
    if (Math.abs(diff) > window.innerHeight * 2.8 || reduced) {
      smoothY = targetY;
    } else {
      smoothY += diff * (1 - Math.exp(-15 * dt));
    }
    renderFrame(smoothY);

    if (Math.abs(targetY - smoothY) > 0.15) {
      rafId = requestAnimationFrame(loop);
    } else {
      lastTs = 0;
      if (smoothY !== targetY) {
        smoothY = targetY;
        renderFrame(smoothY);
      }
    }
  }

  function onScroll() {
    targetY = window.scrollY;
    if (!rafId) {
      lastTs = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  function onResize() {
    measure();
    targetY = window.scrollY;
    smoothY = targetY;
    renderFrame(smoothY);
  }

  function scrollToAct(actIdx) {
    measure();
    const m = metrics[actIdx];
    if (!m) return;
    const dest = actIdx === 0 ? 0 : actIdx <= 4 ? m.top + m.span * 0.50 : m.top;
    window.scrollTo({ top: Math.round(dest), behavior: reduced ? "auto" : "smooth" });
  }

  const hashToAct = { "#top": 0, "#work-1": 1, "#work-2": 2, "#work-3": 3, "#work-4": 4, "#scene-closing": 5 };
  function onAnchorClick(e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    if (href && Object.prototype.hasOwnProperty.call(hashToAct, href)) {
      e.preventDefault();
      scrollToAct(hashToAct[href]);
      try { history.replaceState(null, "", href); } catch {}
    }
  }

  document.addEventListener("click", onAnchorClick);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize, { passive: true });

  measure();
  renderFrame(window.scrollY);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measure();
      renderFrame(window.scrollY);
    });
  }

  return {
    refresh: onResize,
    scrollToAct,
    destroy() {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    }
  };
}
