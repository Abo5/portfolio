/* ==========================================================================
   ABO5 KINETIC CINEMA (v7) — REVERSIBLE SCROLL-SCRUBBED ASSEMBLY ENGINE
   Every single act obeys 100% bidirectional scroll physics:
     Phase A (0.00 -> 0.45): Separated pieces fly in & ASSEMBLE TOGETHER
     Phase B (0.45 -> 0.68): Locked cinema hero beat + specular lock glint
     Phase C (0.68 -> 1.00): Assembled rig DESCENDS TOGETHER into next act
     Scroll UP (1.00 -> 0.00): Every piece smoothly unlocks & RETURNS to origin
   ========================================================================== */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p, a, b) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

export function initKineticCinema({ onScrollNorm } = {}) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("cinema-header");
  const dots = Array.from(document.querySelectorAll("[data-scene-dot]"));
  const actCounter = document.getElementById("chapter-counter");

  // Track containers (sticky 100dvh stages inside tall scroll tracks)
  const trackHero = document.getElementById("track-hero");
  const track1 = document.getElementById("track-1");
  const track2 = document.getElementById("track-2");
  const track3 = document.getElementById("track-3");
  const track4 = document.getElementById("track-4");
  const trackFinale = document.getElementById("track-finale");

  // Act 0 — Hero Monolith & 4 Orbiting Satellites
  const heroRig = document.getElementById("hero-rig");
  const heroHalfL = document.getElementById("hero-half-left");
  const heroHalfR = document.getElementById("hero-half-right");
  const heroSeam = document.getElementById("hero-seam");
  const heroSheen = document.getElementById("hero-sheen");
  const heroLine1 = document.getElementById("hero-line-1");
  const heroLine2 = document.getElementById("hero-line-2");
  const heroCue = document.getElementById("hero-scroll-cue");
  const heroSats = Array.from(document.querySelectorAll(".hero-sat"));

  // Act 1 — Traceo 4-Slice Precision Shutter Assembly
  const rig1 = document.getElementById("rig-1");
  const tSlices = Array.from(document.querySelectorAll(".traceo-slice"));
  const tBrackets = Array.from(document.querySelectorAll("#track-1 .vf-bracket"));
  const tSheen = document.getElementById("traceo-sheen");
  const tCopy = document.getElementById("copy-1");

  // Act 2 — Hardware 3D Exploded Layer Stack Assembly
  const rig2 = document.getElementById("rig-2");
  const hwBase = document.getElementById("hw-layer-base");
  const hwMid = document.getElementById("hw-layer-mid");
  const hwTop = document.getElementById("hw-layer-top");
  const hwSheen = document.getElementById("hw-sheen");
  const hwCopy = document.getElementById("copy-2");

  // Act 3 — Anaa Twin Arch & Cinema Iris Assembly
  const rig3 = document.getElementById("rig-3");
  const anaaIris = document.getElementById("anaa-iris");
  const anaaWingL = document.getElementById("anaa-wing-l");
  const anaaWingR = document.getElementById("anaa-wing-r");
  const anaaRingOuter = document.getElementById("anaa-ring-outer");
  const anaaRingInner = document.getElementById("anaa-ring-inner");
  const anaaCopy = document.getElementById("copy-3");

  // Act 4 — Odysseus Split Crystal & Horizon Convergence
  const rig4 = document.getElementById("rig-4");
  const odyTop = document.getElementById("ody-top");
  const odyBottom = document.getElementById("ody-bottom");
  const odyBeamL = document.getElementById("ody-beam-l");
  const odyBeamR = document.getElementById("ody-beam-r");
  const odyStage = document.getElementById("ody-stage");
  const odyCopy = document.getElementById("copy-4");

  // Act 5 — Finale 4-Work Director's Filmstrip Convergence
  const finaleTiles = Array.from(document.querySelectorAll(".finale-tile"));
  const finaleCard = document.getElementById("finale-card");

  let targetY = window.scrollY;
  let smoothY = window.scrollY;
  let rafId = null;
  let metrics = [];

  function measureTracks() {
    const vh = Math.max(window.innerHeight, 1);
    const list = [trackHero, track1, track2, track3, track4, trackFinale];
    metrics = list.map((el) => {
      if (!el) return null;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const height = el.offsetHeight;
      return { el, top, height, span: Math.max(1, height - vh) };
    });
  }

  function trackProgress(idx, scrollY) {
    const m = metrics[idx];
    if (!m) return 0;
    return clamp01((scrollY - m.top) / m.span);
  }

  function applySheen(el, a) {
    if (!el) return;
    // Crisp specular light flash sweeping right as pieces lock together (a: 0.76 -> 1.0)
    const sp = seg(a, 0.72, 1.0);
    const x = -120 + sp * 240;
    const op = sp > 0 && sp < 1 ? Math.sin(sp * Math.PI) * 0.85 : 0;
    el.style.transform = `translate3d(${x.toFixed(1)}%, 0, 0) skewX(-22deg)`;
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

    // Determine active chapter index for side dots & optical film counter
    let activeIdx = 0;
    for (let i = 0; i < metrics.length; i++) {
      const m = metrics[i];
      if (m && y >= m.top - vh * 0.35) activeIdx = i;
    }
    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === activeIdx));
    if (actCounter) {
      const labels = ["00", "01", "02", "03", "04", "05"];
      actCounter.textContent = `${labels[activeIdx] || "00"} / 05`;
    }

    if (reduced) return;

    /* ======================================================================
       ACT 0 — OPENING HERO: SPLIT MONOLITH LOCKS SHUT + 4 SATELLITES CONVERGE
       ====================================================================== */
    const p0 = trackProgress(0, y);
    const a0 = easeInOutQuart(seg(p0, 0.0, 0.48));
    const d0 = easeInOutQuart(seg(p0, 0.56, 1.0));
    const inv0 = 1 - a0;

    const splitGap = (isMobile ? 22 : 42) * inv0;
    if (heroHalfL) {
      heroHalfL.style.transform = `translate3d(${(-splitGap).toFixed(1)}px, ${(-8 * inv0).toFixed(1)}px, 0) rotateY(${(11 * inv0).toFixed(2)}deg)`;
    }
    if (heroHalfR) {
      heroHalfR.style.transform = `translate3d(${splitGap.toFixed(1)}px, ${(8 * inv0).toFixed(1)}px, 0) rotateY(${(-11 * inv0).toFixed(2)}deg)`;
    }
    if (heroSeam) {
      heroSeam.style.opacity = (inv0 * 0.92).toFixed(3);
      heroSeam.style.transform = `scaleY(${(0.45 + inv0 * 0.55).toFixed(3)})`;
    }
    applySheen(heroSheen, a0);

    // Kinetic split headline glides into lockstep alignment
    const lineShift = (isMobile ? 16 : 38) * inv0;
    if (heroLine1) heroLine1.style.transform = `translate3d(${(dir * lineShift).toFixed(1)}px, 0, 0)`;
    if (heroLine2) heroLine2.style.transform = `translate3d(${(-dir * lineShift).toFixed(1)}px, 0, 0)`;
    if (heroCue) heroCue.style.opacity = clamp01(1 - p0 * 5.2).toFixed(3);

    // 4 Corner Satellite Mini-Plates converge diagonally into a locked monolith constellation
    const satOffsets = isMobile
      ? [[-18, -12, -5], [18, -12, 5], [-18, 12, 4], [18, 12, -4]]
      : [[-54, -34, -7], [54, -34, 7], [-54, 34, 6], [54, 34, -6]];
    heroSats.forEach((sat, idx) => {
      const [ox, oy, rot] = satOffsets[idx] || [0, 0, 0];
      const tx = ox * inv0;
      const ty = oy * inv0;
      const sc = 0.88 + a0 * 0.12;
      const rz = rot * inv0;
      sat.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(3)}) rotate(${rz.toFixed(2)}deg)`;
      sat.style.opacity = (0.90 + a0 * 0.10).toFixed(3);
      sat.classList.toggle("is-locked", a0 > 0.92);
    });

    // Coupled Descent of the ENTIRE assembled hero rig downward together
    if (heroRig) {
      heroRig.style.transform = `translate3d(0, ${(d0 * 145).toFixed(1)}px, 0) scale(${(1 - d0 * 0.13).toFixed(4)})`;
      heroRig.style.opacity = (1 - d0 * 0.78).toFixed(3);
    }

    /* ======================================================================
       ACT 1 — TRACEO: 4 VERTICAL CINEMA SLICES SNAP TOGETHER + CLAMP BRACKETS
       ====================================================================== */
    const p1 = trackProgress(1, y);
    const a1 = easeOutCubic(seg(p1, 0.0, 0.44));
    const d1 = easeInOutQuart(seg(p1, 0.66, 1.0));
    const inv1 = 1 - a1;

    const sliceY = isMobile ? [-68, 52, -56, 72] : [-140, 102, -112, 148];
    const sliceX = isMobile ? [-18, -6, 6, 18] : [-44, -14, 14, 44];
    const sliceRot = [-14, -5, 5, 14];
    tSlices.forEach((sl, idx) => {
      const tx = sliceX[idx] * inv1;
      const ty = sliceY[idx] * inv1;
      const ry = sliceRot[idx] * inv1;
      sl.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotateY(${ry.toFixed(2)}deg)`;
      sl.style.opacity = (0.35 + a1 * 0.65).toFixed(3);
    });

    const bOff = (isMobile ? 22 : 44) * inv1;
    const bDirs = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
    tBrackets.forEach((br, idx) => {
      const [bx, by] = bDirs[idx] || [0, 0];
      br.style.transform = `translate3d(${(bx * bOff).toFixed(1)}px, ${(by * bOff).toFixed(1)}px, 0)`;
      br.style.opacity = (0.20 + a1 * 0.80).toFixed(3);
    });
    applySheen(tSheen, a1);

    if (tCopy) {
      tCopy.style.transform = `translate3d(${(dir * 54 * inv1).toFixed(1)}px, ${(28 * inv1).toFixed(1)}px, 0) scale(${(0.95 + a1 * 0.05).toFixed(4)})`;
    }
    if (rig1) {
      rig1.style.transform = `translate3d(0, ${(d1 * 135).toFixed(1)}px, 0) scale(${(1 - d1 * 0.11).toFixed(4)}) rotateX(${(d1 * 5).toFixed(2)}deg)`;
      rig1.style.opacity = (1 - d1 * 0.74).toFixed(3);
      rig1.classList.toggle("is-locked", a1 > 0.92 && d1 < 0.1);
    }

    /* ======================================================================
       ACT 2 — HARDWARE: 3D EXPLODED 3-LAYER STACK COMPRESSES & LOCKS SHUT
       ====================================================================== */
    const p2 = trackProgress(2, y);
    const a2 = easeOutCubic(seg(p2, 0.0, 0.44));
    const d2 = easeInOutQuart(seg(p2, 0.66, 1.0));
    const inv2 = 1 - a2;
    const stackLift = isMobile ? 88 : 165;

    if (hwBase) {
      hwBase.style.transform = `translate3d(0, ${(stackLift * inv2).toFixed(1)}px, ${(-110 * inv2).toFixed(1)}px) rotateX(${(40 * inv2).toFixed(2)}deg) scale(${(0.86 + a2 * 0.14).toFixed(4)})`;
      hwBase.style.opacity = (0.30 + a2 * 0.70).toFixed(3);
    }
    if (hwMid) {
      hwMid.style.transform = `translate3d(0, ${(16 * inv2).toFixed(1)}px, 0) rotateX(${(26 * inv2).toFixed(2)}deg) scale(${(0.84 + a2 * 0.16).toFixed(4)})`;
    }
    if (hwTop) {
      hwTop.style.transform = `translate3d(0, ${(-stackLift * inv2).toFixed(1)}px, ${(110 * inv2).toFixed(1)}px) rotateX(${(-20 * inv2).toFixed(2)}deg) scale(${(0.92 + a2 * 0.08).toFixed(4)})`;
      hwTop.style.opacity = (0.35 + a2 * 0.65).toFixed(3);
    }
    applySheen(hwSheen, a2);

    if (hwCopy) {
      hwCopy.style.transform = `translate3d(${(-dir * 54 * inv2).toFixed(1)}px, ${(28 * inv2).toFixed(1)}px, 0) scale(${(0.95 + a2 * 0.05).toFixed(4)})`;
    }
    if (rig2) {
      rig2.style.transform = `translate3d(0, ${(d2 * 135).toFixed(1)}px, 0) scale(${(1 - d2 * 0.11).toFixed(4)}) rotateX(${(d2 * 5).toFixed(2)}deg)`;
      rig2.style.opacity = (1 - d2 * 0.74).toFixed(3);
      rig2.classList.toggle("is-locked", a2 > 0.92 && d2 < 0.1);
    }

    /* ======================================================================
       ACT 3 — ANAA: CINEMA IRIS APERTURE OPENS + TWIN ARCHES & RINGS INTERLOCK
       ====================================================================== */
    const p3 = trackProgress(3, y);
    const a3 = easeOutCubic(seg(p3, 0.0, 0.44));
    const d3 = easeInOutQuart(seg(p3, 0.66, 1.0));
    const inv3 = 1 - a3;

    if (anaaIris) {
      const topB = (inv3 * 19).toFixed(2);
      const side = (inv3 * 25).toFixed(2);
      const rad = (24 + inv3 * 190).toFixed(1);
      anaaIris.style.clipPath = `inset(${topB}% ${side}% ${topB}% ${side}% round ${rad}px)`;
      anaaIris.style.transform = `scale(${(0.88 + a3 * 0.12).toFixed(4)})`;
    }
    const wingX = (isMobile ? 48 : 115) * inv3;
    if (anaaWingL) {
      anaaWingL.style.transform = `translate3d(${(-wingX).toFixed(1)}px, 0, 0)`;
      anaaWingL.style.opacity = (0.25 + a3 * 0.75).toFixed(3);
    }
    if (anaaWingR) {
      anaaWingR.style.transform = `translate3d(${wingX.toFixed(1)}px, 0, 0)`;
      anaaWingR.style.opacity = (0.25 + a3 * 0.75).toFixed(3);
    }
    if (anaaRingOuter) {
      anaaRingOuter.style.transform = `rotate(${(-72 * inv3).toFixed(2)}deg) scale(${(1.22 - a3 * 0.22).toFixed(4)})`;
      anaaRingOuter.style.opacity = (0.30 + a3 * 0.70).toFixed(3);
    }
    if (anaaRingInner) {
      anaaRingInner.style.transform = `rotate(${(72 * inv3).toFixed(2)}deg) scale(${(0.76 + a3 * 0.24).toFixed(4)})`;
      anaaRingInner.style.opacity = (0.30 + a3 * 0.70).toFixed(3);
    }
    if (anaaCopy) {
      anaaCopy.style.transform = `translate3d(${(dir * 52 * inv3).toFixed(1)}px, ${(28 * inv3).toFixed(1)}px, 0) scale(${(0.95 + a3 * 0.05).toFixed(4)})`;
    }
    if (rig3) {
      rig3.style.transform = `translate3d(0, ${(d3 * 135).toFixed(1)}px, 0) scale(${(1 - d3 * 0.11).toFixed(4)}) rotateX(${(d3 * 5).toFixed(2)}deg)`;
      rig3.style.opacity = (1 - d3 * 0.74).toFixed(3);
      rig3.classList.toggle("is-locked", a3 > 0.92 && d3 < 0.1);
    }

    /* ======================================================================
       ACT 4 — ODYSSEUS: SPLIT CRYSTAL & HORIZON BEAMS CONVERGE BILATERALLY
       ====================================================================== */
    const p4 = trackProgress(4, y);
    const a4 = easeOutCubic(seg(p4, 0.0, 0.44));
    const d4 = easeInOutQuart(seg(p4, 0.66, 1.0));
    const inv4 = 1 - a4;

    const splitY = (isMobile ? 54 : 96) * inv4;
    if (odyTop) {
      odyTop.style.transform = `translate3d(0, ${(-splitY).toFixed(1)}px, 0) rotateY(${(-14 * inv4).toFixed(2)}deg)`;
      odyTop.style.opacity = (0.35 + a4 * 0.65).toFixed(3);
    }
    if (odyBottom) {
      odyBottom.style.transform = `translate3d(0, ${splitY.toFixed(1)}px, 0) rotateY(${(14 * inv4).toFixed(2)}deg)`;
      odyBottom.style.opacity = (0.35 + a4 * 0.65).toFixed(3);
    }
    if (odyStage) {
      odyStage.style.transform = `translate3d(${(-dir * (isMobile ? 36 : 92) * inv4).toFixed(1)}px, 0, 0) scale(${(0.88 + a4 * 0.12).toFixed(4)})`;
    }
    if (odyBeamL) odyBeamL.style.transform = `scaleX(${(0.08 + a4 * 0.92).toFixed(4)})`;
    if (odyBeamR) odyBeamR.style.transform = `scaleX(${(0.08 + a4 * 0.92).toFixed(4)})`;
    if (odyCopy) {
      odyCopy.style.transform = `translate3d(${(dir * (isMobile ? 36 : 92) * inv4).toFixed(1)}px, 0, 0) scale(${(0.95 + a4 * 0.05).toFixed(4)})`;
    }
    if (rig4) {
      rig4.style.transform = `translate3d(0, ${(d4 * 135).toFixed(1)}px, 0) scale(${(1 - d4 * 0.11).toFixed(4)}) rotateX(${(d4 * 5).toFixed(2)}deg)`;
      rig4.style.opacity = (1 - d4 * 0.74).toFixed(3);
      rig4.classList.toggle("is-locked", a4 > 0.92 && d4 < 0.1);
    }

    /* ======================================================================
       ACT 5 — GRAND FINALE: ALL 4 ASSEMBLED WORKS DESCEND INTO FILMSTRIP
       ====================================================================== */
    const mFin = metrics[5];
    if (mFin) {
      // Progress starts smoothly as finale enters from bottom of viewport
      const finP = clamp01((y - (mFin.top - vh * 0.88)) / (vh * 0.92));
      const f = easeOutCubic(finP);
      const invF = 1 - f;
      const fY = isMobile ? [-52, -34, -34, -52] : [-108, -68, -68, -108];
      const fX = isMobile ? [-26, -8, 8, 26] : [-72, -24, 24, 72];

      finaleTiles.forEach((tile, idx) => {
        const tx = fX[idx] * invF;
        const ty = fY[idx] * invF;
        const sc = 0.84 + f * 0.16;
        tile.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
        tile.style.opacity = (0.85 + f * 0.15).toFixed(3);
      });
      if (finaleCard) {
        finaleCard.style.transform = `translate3d(0, ${(42 * invF).toFixed(1)}px, 0)`;
      }
    }
  }

  function loop() {
    rafId = null;
    const diff = targetY - smoothY;
    if (Math.abs(diff) > window.innerHeight * 2.8 || reduced) {
      smoothY = targetY;
    } else {
      smoothY += diff * 0.16;
    }

    renderFrame(smoothY);

    if (Math.abs(targetY - smoothY) > 0.15) {
      rafId = requestAnimationFrame(loop);
    } else if (smoothY !== targetY) {
      smoothY = targetY;
      renderFrame(smoothY);
    }
  }

  function onScroll() {
    targetY = window.scrollY;
    if (!rafId) rafId = requestAnimationFrame(loop);
  }

  function onResize() {
    measureTracks();
    targetY = window.scrollY;
    smoothY = targetY;
    renderFrame(smoothY);
  }

  // Smooth jump helper: lands right on the ASSEMBLED sweet spot of each Act!
  function scrollToAct(actIdx) {
    measureTracks();
    const m = metrics[actIdx];
    if (!m) return;
    let dest = m.top;
    if (actIdx === 0) dest = 0;
    else if (actIdx >= 1 && actIdx <= 4) dest = m.top + m.span * 0.50;
    else dest = m.top;
    window.scrollTo({ top: Math.round(dest), behavior: reduced ? "auto" : "smooth" });
  }

  // Wire anchor clicks cleanly so clicking #work-1..4 lands on assembled sweet spot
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

  measureTracks();
  renderFrame(window.scrollY);
  // Re-measure after fonts settle
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureTracks();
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
