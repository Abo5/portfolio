/* ==========================================================================
   ABO5 APPLE PRO NOIR (v11) — REVERSIBLE HARDWARE ASSEMBLY & SPOTLIGHT ENGINE
   Every Act (Hero + Works 1–4) orchestrates 6 synchronized layers:
     1. Volumetric diagonal royal-purple spotlight beam (.stage-beam)
     2. Photorealistic Titanium hardware render (.stage-device)
     3. Glossy obsidian mirrored floor reflection (.stage-reflection)
     4. Luminous studio floor horizon (.stage-floor)
     5. Sweeping specular titanium glint (.stage-sheen)
     6. Editorial copy & minimalist spec line (.stage-copy, .stage-spec)
   Scroll DOWN -> hardware & reflection converge into Keynote lock, then the
   entire scene descends smoothly together.
   Scroll UP -> 100% deterministic smooth reverse back to exact starting pose!
   Mouse Move -> subtle 3D titanium tilt (±3.2deg) + live ambient spotlight.
   ========================================================================== */

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (p, a, b) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutQuart = (t) => {
  const x = clamp01(t);
  return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
};

export function initAppleNoirCinema() {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("capsule-header");
  const heroCounter = document.getElementById("hero-counter-cur");
  const ticks = Array.from(document.querySelectorAll("[data-act-tick]"));
  const navLinks = Array.from(document.querySelectorAll("[data-act-nav]"));
  const finaleCards = Array.from(document.querySelectorAll(".finale-work"));

  const trackIds = ["track-0", "track-1", "track-2", "track-3", "track-4", "track-5"];
  const trackEls = trackIds.map((id) => document.getElementById(id));

  // Gather per-act layered DOM nodes cleanly
  const acts = [0, 1, 2, 3, 4].map((i) => ({
    i,
    rig: document.getElementById(`rig-${i}`),
    dev: document.getElementById(`dev-${i}`),
    ref: document.getElementById(`ref-${i}`),
    beam: document.getElementById(`beam-${i}`),
    floor: document.getElementById(`floor-${i}`),
    sheen: document.getElementById(`sheen-${i}`),
    copy: document.getElementById(`copy-${i}`),
    specA: document.getElementById(`spec-${i}a`),
    specB: document.getElementById(`spec-${i}b`)
  }));

  let targetY = window.scrollY;
  let smoothY = window.scrollY;
  let rafId = null;
  let lastTs = 0;
  let metrics = [];

  // Subtle interactive pointer tilt & studio spotlight tracking
  let targetMx = 0, targetMy = 0, curMx = 0, curMy = 0;
  let tiltRaf = null;

  function onPointerMove(e) {
    if (reduced || window.innerWidth < 960) return;
    const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
    const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
    targetMx = nx;
    targetMy = ny;
    document.documentElement.style.setProperty("--spot-x", `${(e.clientX / Math.max(window.innerWidth, 1) * 100).toFixed(1)}%`);
    document.documentElement.style.setProperty("--spot-y", `${(e.clientY / Math.max(window.innerHeight, 1) * 100).toFixed(1)}%`);
    if (!rafId && !tiltRaf) {
      tiltRaf = requestAnimationFrame(stepTilt);
    }
  }

  function stepTilt() {
    tiltRaf = null;
    curMx += (targetMx - curMx) * 0.12;
    curMy += (targetMy - curMy) * 0.12;
    renderFrame(smoothY);
    if (Math.hypot(targetMx - curMx, targetMy - curMy) > 0.008) {
      tiltRaf = requestAnimationFrame(stepTilt);
    }
  }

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
    const sp = seg(a, 0.68, 1.0);
    const x = -130 + sp * 260;
    const op = sp > 0 && sp < 1 ? Math.sin(sp * Math.PI) * 0.72 : 0;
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
    if (header) header.classList.toggle("is-scrolled", y > 36);

    let activeIdx = 0;
    for (let i = 0; i < metrics.length; i++) {
      const m = metrics[i];
      if (m && y >= m.top - vh * 0.35) activeIdx = i;
    }

    const workTickIdx = Math.min(4, Math.max(1, activeIdx === 0 ? 1 : activeIdx));
    if (heroCounter) heroCounter.textContent = `0${workTickIdx}`;
    ticks.forEach((btn) => btn.classList.toggle("is-active", Number(btn.dataset.actTick) === workTickIdx));
    navLinks.forEach((a) => a.classList.toggle("is-active", Number(a.dataset.actNav) === activeIdx));

    if (reduced) return;

    const tiltY = isMobile ? 0 : curMx * 3.4;
    const tiltX = isMobile ? 0 : -curMy * 2.6;

    /* ---- ACT 0 (HERO) + ACTS 1–4 (REVERSIBLE ASSEMBLY + COUPLED DESCENT) ---- */
    acts.forEach((act) => {
      const i = act.i;
      const p = prog(i, y);

      // Hero opens already dramatic & sharp at y=0, subtly elevates into tight focus by 0.44, then descends cleanly (0.56->1.0)
      // Acts 1–4 arrive dynamically separated (p=0.00), snap & lock into Keynote precision (0.00->0.44), hold (0.44->0.66), descend together (0.66->1.0)
      const a = i === 0 ? easeOutCubic(seg(p, 0.0, 0.42)) : easeOutCubic(seg(p, 0.0, 0.44));
      const d = i === 0 ? easeInOutQuart(seg(p, 0.56, 1.0)) : easeInOutQuart(seg(p, 0.66, 1.0));
      const inv = 1 - a;

      // Distinct directional character per act
      const sideSign = i % 2 === 1 ? -dir : dir;
      const liftY = i === 0 ? -18 * inv : (isMobile ? -34 : -64) * inv;
      const rotX = i === 0 ? 3.5 * inv : 12 * inv;
      const rotY = i === 0 ? -4 * dir * inv : sideSign * 11 * inv;
      const sc = i === 0 ? 0.96 + a * 0.04 : 0.87 + a * 0.13;

      if (act.dev) {
        act.dev.style.transform =
          `translate3d(0, ${liftY.toFixed(1)}px, 0) ` +
          `rotateX(${(rotX + tiltX * a).toFixed(2)}deg) ` +
          `rotateY(${(rotY + tiltY * a).toFixed(2)}deg) ` +
          `scale(${sc.toFixed(4)})`;
      }

      // Glossy mirror reflection rises from below to meet the hardware base on lock!
      if (act.ref) {
        const refY = i === 0 ? 18 * inv : (isMobile ? 28 : 54) * inv;
        act.ref.style.transform = `translate3d(0, ${refY.toFixed(1)}px, 0) scale(${(0.88 + a * 0.12).toFixed(4)})`;
        act.ref.style.opacity = (0.35 + a * 0.65).toFixed(3);
      }

      // Diagonal royal-violet studio beam swings & intensifies onto Titanium rim
      if (act.beam) {
        act.beam.style.transform = `translate3d(${(sideSign * 36 * inv).toFixed(1)}px, ${(-28 * inv).toFixed(1)}px, 0) scale(${(0.86 + a * 0.18).toFixed(4)})`;
        act.beam.style.opacity = (0.42 + a * 0.58).toFixed(3);
      }

      // Luminous studio floor horizon expands as device lands
      if (act.floor) {
        act.floor.style.transform = `scaleX(${(0.32 + a * 0.68).toFixed(4)})`;
        act.floor.style.opacity = (0.28 + a * 0.72).toFixed(3);
      }

      applySheen(act.sheen, a);

      // Minimalist titanium spec callouts slide symmetrically into center alignment
      const specOffset = (isMobile ? 22 : 56) * inv;
      if (act.specA) act.specA.style.transform = `translate3d(${(dir * specOffset).toFixed(1)}px, ${(16 * inv).toFixed(1)}px, 0)`;
      if (act.specB) act.specB.style.transform = `translate3d(${(-dir * specOffset).toFixed(1)}px, ${(16 * inv).toFixed(1)}px, 0)`;

      // Copy glides cleanly at opacity: 1 (WCAG 2.2 AA contrast guaranteed)
      if (act.copy) {
        const cx = i === 0 ? 0 : (i === 2 ? 0 : -sideSign * (isMobile ? 0 : 38) * inv);
        const cy = i === 0 ? -10 * a : 26 * inv;
        act.copy.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      }

      // Coupled descent of the ENTIRE locked stage
      if (act.rig) {
        act.rig.style.transform = `translate3d(0, ${(d * 130).toFixed(1)}px, 0) scale(${(1 - d * 0.10).toFixed(4)})`;
        act.rig.style.opacity = (1 - d * 0.78).toFixed(3);
        act.rig.classList.toggle("is-locked", a > 0.90 && d < 0.08);
      }
    });

    /* ---- ACT 5 (FINALE): 4 PHOTOREALISTIC CARDS DESCEND INTO LEVEL ROW ---- */
    const mFin = metrics[5];
    if (mFin) {
      const finP = clamp01((y - (mFin.top - vh * 0.85)) / (vh * 0.85));
      const f = easeOutCubic(finP);
      const invF = 1 - f;
      const fY = isMobile ? [-32, -18, -18, -32] : [-72, -38, -38, -72];
      finaleCards.forEach((card, idx) => {
        card.style.transform = `translate3d(0, ${(fY[idx] * invF).toFixed(1)}px, 0) scale(${(0.94 + f * 0.06).toFixed(4)})`;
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
  window.addEventListener("pointermove", onPointerMove, { passive: true });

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
      if (tiltRaf) cancelAnimationFrame(tiltRaf);
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    }
  };
}
