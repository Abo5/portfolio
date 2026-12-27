/* ==========================================================================
   ABO5 NOCTURNE CINEMA (v9) — FULL-BLEED REVERSIBLE SCROLL ASSEMBLY ENGINE
   100vw x 100dvh full-screen film choreography:
     Act 0: Velvet Theater Curtains Part -> 4 Reel Pillars Glide & Lock -> Descend
     Act 1: 3 Full-Width Horizontal Strips Slide & Lock -> Compress & Descend
     Act 2: 4-Corner Mechanical Vault Quadrants Lock -> Compress & Descend
     Act 3: Sculptural Arched Portal Expands Full-Screen -> Compress & Descend
     Act 4: 5 Vertical Architectural Wave Panels Align -> Compress & Descend
     Act 5: 4 Index Pillars Descend Level Above Asymmetric Nocturne Contact
   Scroll UP at any point -> every mechanism reverses cleanly back to origin!
   ========================================================================== */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p, a, b) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

export function initNocturneCinema() {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.getElementById("scroll-progress");
  const topBar = document.getElementById("cinema-bar");
  const dots = Array.from(document.querySelectorAll("[data-scene-dot]"));
  const counter = document.getElementById("chapter-counter");

  const trackIds = ["track-0", "track-1", "track-2", "track-3", "track-4", "track-5"];
  const trackEls = trackIds.map((id) => document.getElementById(id));

  // Act 0 — Opening Theater
  const slate0 = document.getElementById("slate-0");
  const openBackdrop = document.getElementById("open-backdrop");
  const doorL = document.getElementById("curtain-left");
  const doorR = document.getElementById("curtain-right");
  const titleTop = document.getElementById("open-title-top");
  const titleBot = document.getElementById("open-title-bot");
  const openBottom = document.getElementById("open-bottom-bar");
  const reelWrap = document.getElementById("reel-assembly");
  const reelPillars = Array.from(document.querySelectorAll(".reel-pillar"));

  // Act 1 — Traceo 3 Full-Width Horizontal Strips
  const slate1 = document.getElementById("slate-1");
  const hStrips = Array.from(document.querySelectorAll(".h-strip"));
  const credits1 = document.getElementById("credits-1");

  // Act 2 — Hardware 4-Corner Vault
  const slate2 = document.getElementById("slate-2");
  const quads = Array.from(document.querySelectorAll(".quad-piece"));
  const credits2 = document.getElementById("credits-2");

  // Act 3 — Anaa Arched Portal & Shutters
  const slate3 = document.getElementById("slate-3");
  const portalFrame = document.getElementById("portal-frame");
  const shutterL = document.getElementById("portal-shutter-l");
  const shutterR = document.getElementById("portal-shutter-r");
  const credits3 = document.getElementById("credits-3");

  // Act 4 — Odysseus 5 Vertical Wave Panels
  const slate4 = document.getElementById("slate-4");
  const vPanels = Array.from(document.querySelectorAll(".v-panel"));
  const credits4 = document.getElementById("credits-4");

  // Act 5 — Finale 4 Descending Pillars
  const finalePillars = Array.from(document.querySelectorAll(".finale-pillar"));

  let targetY = window.scrollY;
  let smoothY = window.scrollY;
  let rafId = null;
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

  function progressOf(idx, y) {
    const m = metrics[idx];
    if (!m) return 0;
    return clamp01((y - m.top) / m.span);
  }

  function applyCoupledDescent(slateEl, d, vh) {
    if (!slateEl) return;
    const sc = 1 - d * 0.13;
    const dy = d * vh * 0.14;
    const rad = d * 28;
    slateEl.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
    slateEl.style.borderRadius = `${rad.toFixed(1)}px`;
  }

  function renderFrame(y) {
    const vw = Math.max(window.innerWidth, 320);
    const vh = Math.max(window.innerHeight, 1);
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const norm = clamp01(y / maxScroll);
    const isMobile = vw < 768;

    if (progressBar) progressBar.style.transform = `scaleX(${norm.toFixed(4)})`;
    if (topBar) topBar.classList.toggle("is-scrolled", y > 40);

    // Active chapter indicator
    let activeIdx = 0;
    for (let i = 0; i < metrics.length; i++) {
      const m = metrics[i];
      if (m && y >= m.top - vh * 0.35) activeIdx = i;
    }
    dots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === activeIdx));
    if (counter) counter.textContent = `0${activeIdx} / 05`;

    if (reduced) {
      if (reelWrap) reelWrap.classList.add("is-interactive");
      return;
    }

    /* ======================================================================
       ACT 0 — VELVET CURTAIN DOORS PART -> 4 REEL PILLARS LOCK -> DESCEND
       ====================================================================== */
    const p0 = progressOf(0, y);
    const openT = easeInOutQuart(seg(p0, 0.0, 0.34));
    const reelT = easeOutCubic(seg(p0, 0.16, 0.52));
    const desc0 = easeInOutQuart(seg(p0, 0.64, 1.0));

    // Doors start parted (±10%) revealing a dramatic architectural slit, then glide wide open (±104%)
    const doorShift = 10 + openT * 94;
    if (doorL) doorL.style.transform = `translate3d(${(-doorShift).toFixed(2)}%, 0, 0)`;
    if (doorR) doorR.style.transform = `translate3d(${doorShift.toFixed(2)}%, 0, 0)`;

    if (openBackdrop) {
      const bgScale = 1.12 - openT * 0.12;
      openBackdrop.style.transform = `scale(${bgScale.toFixed(4)})`;
    }

    // Monumental split typography parts cleanly above & below
    const titleLift = openT * vh * 0.42;
    const titleOp = clamp01(1 - seg(p0, 0.08, 0.30));
    if (titleTop) {
      titleTop.style.transform = `translate3d(0, ${(-titleLift).toFixed(1)}px, 0)`;
      titleTop.style.opacity = titleOp.toFixed(3);
    }
    if (titleBot) {
      titleBot.style.transform = `translate3d(0, ${titleLift.toFixed(1)}px, 0)`;
      titleBot.style.opacity = titleOp.toFixed(3);
    }
    if (openBottom) {
      openBottom.style.opacity = clamp01(1 - seg(p0, 0.02, 0.18)).toFixed(3);
    }

    // 4 Architectural Reel Pillars glide from alternating top & bottom to lock flush side-by-side
    const invReel = 1 - reelT;
    const pillarDirs = [-1, 1, -1, 1];
    reelPillars.forEach((pl, idx) => {
      const py = pillarDirs[idx] * invReel * vh * 1.12;
      pl.style.transform = `translate3d(0, ${py.toFixed(1)}px, 0) scale(${(0.92 + reelT * 0.08).toFixed(4)})`;
    });
    if (reelWrap) reelWrap.classList.toggle("is-interactive", reelT > 0.72 && desc0 < 0.25);

    applyCoupledDescent(slate0, desc0, vh);
    if (slate0) slate0.classList.toggle("is-locked", reelT > 0.94 && desc0 < 0.08);

    /* ======================================================================
       ACT 1 — TRACEO: 3 FULL-WIDTH HORIZONTAL FILM STRIPS LOCK INTO 100vw
       ====================================================================== */
    const p1 = progressOf(1, y);
    const a1 = easeOutCubic(seg(p1, 0.0, 0.44));
    const d1 = easeInOutQuart(seg(p1, 0.66, 1.0));
    const inv1 = 1 - a1;
    const hAmp = isMobile ? vw * 0.24 : vw * 0.34;
    const hDirs = [1, -1, 1];

    hStrips.forEach((st, idx) => {
      const tx = hDirs[idx] * hAmp * inv1;
      st.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;
    });
    if (credits1) {
      credits1.style.transform = `translate3d(0, ${(42 * inv1).toFixed(1)}px, 0)`;
    }
    applyCoupledDescent(slate1, d1, vh);
    if (slate1) slate1.classList.toggle("is-locked", a1 > 0.94 && d1 < 0.08);

    /* ======================================================================
       ACT 2 — HARDWARE: 4-CORNER MECHANICAL VAULT QUADRANTS LOCK SHUT
       ====================================================================== */
    const p2 = progressOf(2, y);
    const a2 = easeOutCubic(seg(p2, 0.0, 0.44));
    const d2 = easeInOutQuart(seg(p2, 0.66, 1.0));
    const inv2 = 1 - a2;
    const qX = (isMobile ? vw * 0.09 : vw * 0.13) * inv2;
    const qY = (isMobile ? vh * 0.07 : vh * 0.10) * inv2;
    const qDirs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];

    quads.forEach((q, idx) => {
      const [dx, dy] = qDirs[idx] || [0, 0];
      q.style.transform = `translate3d(${(dx * qX).toFixed(1)}px, ${(dy * qY).toFixed(1)}px, 0) scale(${(0.92 + a2 * 0.08).toFixed(4)})`;
    });
    if (credits2) {
      credits2.style.transform = `translate3d(0, ${(42 * inv2).toFixed(1)}px, 0)`;
    }
    applyCoupledDescent(slate2, d2, vh);
    if (slate2) slate2.classList.toggle("is-locked", a2 > 0.94 && d2 < 0.08);

    /* ======================================================================
       ACT 3 — ANAA: SCULPTURAL ARCHED PORTAL EXPANDS FULL-BLEED + SHUTTERS
       ====================================================================== */
    const p3 = progressOf(3, y);
    const a3 = easeOutCubic(seg(p3, 0.0, 0.46));
    const d3 = easeInOutQuart(seg(p3, 0.66, 1.0));
    const inv3 = 1 - a3;

    if (portalFrame) {
      const tb = (inv3 * (isMobile ? 10 : 13)).toFixed(2);
      const lr = (inv3 * (isMobile ? 15 : 29)).toFixed(2);
      const topR = (inv3 * (isMobile ? 150 : 280)).toFixed(1);
      const botR = (inv3 * 22).toFixed(1);
      portalFrame.style.clipPath = `inset(${tb}% ${lr}% ${tb}% ${lr}% round ${topR}px ${topR}px ${botR}px ${botR}px)`;
      portalFrame.style.transform = `scale(${(1.08 - a3 * 0.08).toFixed(4)})`;
    }
    if (shutterL) shutterL.style.transform = `translate3d(${(-a3 * 106).toFixed(2)}%, 0, 0)`;
    if (shutterR) shutterR.style.transform = `translate3d(${(a3 * 106).toFixed(2)}%, 0, 0)`;
    if (credits3) {
      credits3.style.transform = `translate3d(0, ${(42 * inv3).toFixed(1)}px, 0)`;
    }
    applyCoupledDescent(slate3, d3, vh);
    if (slate3) slate3.classList.toggle("is-locked", a3 > 0.94 && d3 < 0.08);

    /* ======================================================================
       ACT 4 — ODYSSEUS: 5 VERTICAL ARCHITECTURAL WAVE PANELS ALIGN & LOCK
       ====================================================================== */
    const p4 = progressOf(4, y);
    const a4 = easeOutCubic(seg(p4, 0.0, 0.44));
    const d4 = easeInOutQuart(seg(p4, 0.66, 1.0));
    const inv4 = 1 - a4;
    const vAmp = isMobile ? vh * 0.11 : vh * 0.17;
    const vWave = [-1.0, 0.72, -0.58, 0.72, -1.0];

    vPanels.forEach((vp, idx) => {
      const ty = vWave[idx] * vAmp * inv4;
      const sy = 0.78 + a4 * 0.22;
      vp.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scaleY(${sy.toFixed(4)})`;
    });
    if (credits4) {
      credits4.style.transform = `translate3d(0, ${(42 * inv4).toFixed(1)}px, 0)`;
    }
    applyCoupledDescent(slate4, d4, vh);
    if (slate4) slate4.classList.toggle("is-locked", a4 > 0.94 && d4 < 0.08);

    /* ======================================================================
       ACT 5 — FINALE: 4 INDEX PILLARS DESCEND TOGETHER INTO LEVEL ROW
       ====================================================================== */
    const mFin = metrics[5];
    if (mFin) {
      const finP = clamp01((y - (mFin.top - vh * 0.86)) / (vh * 0.88));
      const f = easeOutCubic(finP);
      const invF = 1 - f;
      const fY = isMobile ? [-48, -28, -28, -48] : [-96, -54, -54, -96];
      finalePillars.forEach((tile, idx) => {
        tile.style.transform = `translate3d(0, ${(fY[idx] * invF).toFixed(1)}px, 0) scale(${(0.92 + f * 0.08).toFixed(4)})`;
      });
    }
  }

  let lastTs = 0;
  function loop(now) {
    rafId = null;
    const dt = lastTs ? Math.min(0.064, Math.max(0.001, (now - lastTs) / 1000)) : 0.016;
    lastTs = now;
    const diff = targetY - smoothY;
    if (Math.abs(diff) > window.innerHeight * 2.8 || reduced) {
      smoothY = targetY;
    } else {
      const alpha = 1 - Math.exp(-15 * dt);
      smoothY += diff * alpha;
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
    let dest = m.top;
    if (actIdx === 0) dest = 0;
    else if (actIdx >= 1 && actIdx <= 4) dest = m.top + m.span * 0.50;
    else dest = m.top;
    window.scrollTo({ top: Math.round(dest), behavior: reduced ? "auto" : "smooth" });
  }

  const hashToAct = {
    "#top": 0,
    "#work-1": 1,
    "#work-2": 2,
    "#work-3": 3,
    "#work-4": 4,
    "#scene-closing": 5
  };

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
