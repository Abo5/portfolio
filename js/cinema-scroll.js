/* ==========================================================================
   ABO5 CINEMA STACK (v6) — SCROLL-OVERLAPPING DEPTH & PARALLAX ENGINE
   Drives silky GPU-composited sticky card recession (scale + depth veil),
   overlapping layer parallax between numerals, headlines, and 3D visuals.
   ========================================================================== */

export function initCinemaStack({ onScrollNorm } = {}) {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const progressBar = document.getElementById("scroll-progress");
  const header = document.getElementById("cinema-header");
  const hero = document.getElementById("scene-hero");
  const heroVisual = document.getElementById("hero-parallax-art");
  const heroCopy = document.getElementById("hero-parallax-copy");
  const cards = Array.from(document.querySelectorAll(".stack-scene"));
  const dots = Array.from(document.querySelectorAll("[data-scene-dot]"));

  let rafPending = false;

  function update() {
    rafPending = false;
    const vh = Math.max(window.innerHeight, 1);
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const norm = Math.min(1, Math.max(0, scrollY / maxScroll));

    if (progressBar) progressBar.style.transform = `scaleX(${norm})`;
    if (header) header.classList.toggle("is-scrolled", scrollY > 48);
    onScrollNorm?.(norm);

    if (reduced) return;

    // 1. Hero Opening Curtain — gently recedes & interlocks as Scene 01 rises over it
    if (hero) {
      const heroP = Math.min(1, Math.max(0, scrollY / (vh * 0.95)));
      const scale = 1 - heroP * 0.08;
      const dim = heroP * 0.62;
      hero.style.setProperty("--recede-scale", scale.toFixed(4));
      hero.style.setProperty("--recede-dim", dim.toFixed(3));
      if (heroVisual) {
        heroVisual.style.transform = `translate3d(0, ${(heroP * -44).toFixed(1)}px, 0) scale(${(1 + heroP * 0.06).toFixed(4)})`;
      }
      if (heroCopy) {
        heroCopy.style.transform = `translate3d(0, ${(heroP * 32).toFixed(1)}px, 0)`;
        heroCopy.style.opacity = String(Math.max(0.18, 1 - heroP * 1.1).toFixed(3));
      }
    }

    // 2. Sticky Overlapping Cinema Scenes — each card recedes smoothly as the next rises over it
    let activeIdx = scrollY < vh * 0.45 ? 0 : 1;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      const next = cards[i + 1];
      const rect = card.getBoundingClientRect();

      // Determine active scene for minimal side chapter dots
      if (rect.top <= vh * 0.42) {
        activeIdx = i + 1;
      }

      // Depth recession driven by how much the NEXT scene has overlapped this one
      let overlap = 0;
      if (next) {
        const nextTop = next.getBoundingClientRect().top;
        overlap = Math.min(1, Math.max(0, (vh - nextTop) / (vh * 0.88)));
      }

      const scale = 1 - overlap * 0.068;
      const shiftY = -overlap * 18;
      const veil = overlap * 0.56;
      const inner = card.querySelector(".stack-card");
      if (inner) {
        inner.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        inner.style.setProperty("--veil-opacity", veil.toFixed(3));
      }

      // Internal overlapping parallax between floating 3D visual, giant numeral & foreground copy
      const enterP = Math.min(1, Math.max(-1, (vh * 0.5 - rect.top) / vh));
      const art = card.querySelector(".scene-art-img");
      const num = card.querySelector(".scene-giant-num");
      if (art) {
        art.style.transform = `translate3d(0, ${(enterP * -26).toFixed(1)}px, 0) scale(${(1.06 - Math.abs(enterP) * 0.04).toFixed(4)})`;
      }
      if (num) {
        num.style.transform = `translate3d(0, ${(enterP * 44).toFixed(1)}px, 0)`;
      }
    }

    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === activeIdx));
  }

  function schedule() {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  update();

  return {
    refresh: update,
    destroy: () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    }
  };
}
